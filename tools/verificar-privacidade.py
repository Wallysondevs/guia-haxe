"""Verificação sem exibir identificadores. As regras privadas vêm de fora do Git."""
import os, re, subprocess, sys
from pathlib import Path

def git(*argv):
    return subprocess.check_output(['git', *argv])
def fail(message):
    print(message,file=sys.stderr);sys.exit(2)

if not os.getenv('GUIA_PRIV_TERMOS'):
    fail('Forneça GUIA_PRIV_TERMOS (uma lista privada de literais separados por vírgula).')
terms=[t.casefold() for t in os.environ['GUIA_PRIV_TERMOS'].split(',') if t]
if not terms: fail('A lista privada está vazia.')
patterns=[
    re.compile(r'-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----',re.I),
    re.compile(r'\bgh[pousr]_[A-Za-z0-9]{25,}\b'),
    re.compile(r'\bAKIA[0-9A-Z]{16}\b'),
    re.compile(r'\b(?:[0-9a-fA-F]{2}:){5}[0-9a-fA-F]{2}\b'),
    re.compile(r'(?i)(?:password|senha|token|secret)\s*[:=]\s*["\x27][A-Za-z0-9_+/.=-]{12,}["\x27]'),
]
def hits(t):
    folded=t.casefold()
    return sum(folded.count(s) for s in terms)+sum(len(p.findall(t)) for p in patterns)
names=[os.fsdecode(b) for b in git('ls-files','--cached','--others','--exclude-standard','-z').split(b'\0') if b]
tree=0
for n in names:
    p=Path(n)
    if p.name in {'.env','id_rsa','id_ed25519'} or p.suffix in {'.pem','.p12','.key'} or p.is_symlink():
        tree+=1;continue  # recusar sem abrir arquivos de credencial
    if not p.is_file(): tree+=1;continue
    tree+=hits(n)+hits(p.read_text(encoding='utf-8',errors='replace'))
hist=0
head=subprocess.run(['git','rev-parse','--verify','HEAD'],capture_output=True).returncode==0
if head:
    chunks=git('log','--all','--no-ext-diff','--no-color','--format=%B','-p','--binary').decode('utf-8','replace')
    hist=hits(chunks)
    # A identidade pública configurada é permitida somente nos cabeçalhos de autoria.
    name=git('config','--local','user.name').decode().strip()
    email=git('config','--local','user.email').decode().strip()
    authors=git('log','--all','--format=%an|%ae%n%cn|%ce').decode().splitlines()
    hist+=sum(1 for x in authors if x != name+'|'+email and hits(x))
print(f"{len(names)} arquivos; árvore: {tree} ocorrência(s); histórico: {hist} ocorrência(s)")
sys.exit(1 if tree or hist else 0)
