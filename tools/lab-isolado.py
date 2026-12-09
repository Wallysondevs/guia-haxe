"""Executa uma amostra confiável do guia num laboratório local sem rede."""
from pathlib import Path
import argparse, os, subprocess, sys

ap = argparse.ArgumentParser()
ap.add_argument("origem", help="diretório de fontes dentro de guia-haxe-lab")
ap.add_argument("comando", nargs=argparse.REMAINDER)
a = ap.parse_args()
L = Path(os.environ.get("HAXE_LAB", Path.home() / "guia-haxe-lab")).resolve(strict=True)
src = Path(a.origem).resolve(strict=True)
if not src.is_dir() or not src.is_relative_to(L) or not a.comando:
    ap.error("informe uma pasta de fontes do laboratório e um comando")
if not (L / 'opt-node-location').is_file():
    ap.error("falta o marcador opt-node-location do laboratório")
node = Path((L / 'opt-node-location').read_text().strip()).resolve(strict=True)
if not (node / 'bin' / 'node').is_file():
    ap.error("pasta do Node inválida")
args = ["bwrap", "--die-with-parent", "--new-session", "--unshare-all", "--hostname", "notebook",
        "--cap-drop", "ALL", "--clearenv",
        "--ro-bind", "/usr", "/usr", "--symlink", "usr/bin", "/bin",
        "--symlink", "usr/lib", "/lib", "--symlink", "usr/lib64", "/lib64",
        "--dev", "/dev", "--proc", "/proc", "--tmpfs", "/tmp", "--dir", "/etc",
        "--ro-bind", str(L / "etc/passwd"), "/etc/passwd",
        "--ro-bind", str(L / "etc/group"), "/etc/group",
        "--ro-bind", "/usr/share/zoneinfo/America/Sao_Paulo", "/etc/localtime",
        "--dir", "/home", "--tmpfs", "/home/ana", "--dir", "/opt",
        "--dir", "/opt/lab", "--ro-bind", str(L / "bin"), "/opt/lab/bin",
        "--ro-bind", str(L / "prefix"), "/opt/lab/prefix",
        "--ro-bind", str(L / "haxelib"), "/opt/lab/haxelib",
        "--ro-bind", str(node), "/opt/node", "--ro-bind", str(src), "/entrada",
        "--setenv", "HOME", "/home/ana", "--setenv", "USER", "ana",
        "--setenv", "LOGNAME", "ana", "--setenv", "TZ", "America/Sao_Paulo",
        "--setenv", "LANG", "C.UTF-8", "--setenv", "GUIA_AULA", "1",
        "--setenv", "PATH", "/opt/lab/bin:/opt/node/bin:/usr/bin:/bin",
        "--setenv", "TMPDIR", "/tmp", "--setenv", "HXCPP_COMPILE_THREADS", "2",
        "--chdir", "/home/ana", "--", "/bin/sh", "-c",
        'umask 077; ulimit -c 0; cp -R --no-preserve=ownership /entrada/. . && exec "$@"',
        "aula", *a.comando]
try:
    sys.exit(subprocess.run(args, timeout=90, check=False).returncode)
except subprocess.TimeoutExpired:
    print("Limite de tempo do laboratório excedido.", file=sys.stderr)
    sys.exit(124)
