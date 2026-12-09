"""Isola o navegador E o servidor juntos: somente loopback e arquivos públicos."""
import os, sys
from pathlib import Path
L=Path(os.environ.get('HAXE_LAB',Path.home()/'guia-haxe-lab')).resolve()
R=Path(__file__).resolve().parents[1]
N=Path((L/'opt-node-location').read_text().strip()).resolve(strict=True)
cmd=['bwrap','--unshare-all','--die-with-parent','--new-session','--hostname','notebook','--cap-drop','ALL','--clearenv',
     '--ro-bind','/usr','/usr','--symlink','usr/bin','/bin','--symlink','usr/lib','/lib','--symlink','usr/lib64','/lib64',
     '--dev','/dev','--proc','/proc','--tmpfs','/tmp','--dir','/home','--tmpfs','/home/ana','--dir','/etc',
     '--ro-bind',str(L/'etc/passwd'),'/etc/passwd','--ro-bind',str(L/'etc/group'),'/etc/group',
     '--ro-bind-try','/etc/fonts','/etc/fonts','--ro-bind-try','/etc/ld.so.cache','/etc/ld.so.cache',
     '--dir','/opt','--dir','/opt/lab','--ro-bind',str(L/'browser'),'/opt/lab/browser',
     '--tmpfs','/opt/lab/tmp','--tmpfs','/opt/lab/home','--tmpfs','/opt/lab/cache',
     '--ro-bind',str(N),'/opt/node','--dir','/guia','--ro-bind',str(R/'assets'),'/guia/assets',
     '--ro-bind',str(R/'tools'),'/guia/tools']
for p in sorted(R.glob('*.html')):
    if not p.is_symlink():
        cmd+=['--ro-bind',str(p),'/guia/'+p.name]
harness=len(sys.argv)>1 and sys.argv[1]=='--motor-stdio'
programa='motor-harness.cjs' if harness else 'testar-navegador.js'
argumentos=[] if harness else ['--isolado',*sys.argv[1:]]
cmd+=['--setenv','HOME','/home/ana','--setenv','HAXE_LAB','/opt/lab','--setenv','TMPDIR','/tmp',
      '--setenv','XDG_CACHE_HOME','/tmp','--setenv','PATH','/opt/node/bin:/usr/bin:/bin','--setenv','LANG','C.UTF-8',
      '--chdir','/guia','--','/opt/node/bin/node','/guia/tools/'+programa,*argumentos]
os.execvp('bwrap',cmd)
