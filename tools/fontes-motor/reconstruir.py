#!/usr/bin/env python3
"""Reconstrói o compilador em uma cópia limpa dos fontes; não baixa nem instala nada."""
import argparse, json, os, re, shutil, subprocess
from pathlib import Path
TAG="4.3.7"
def run(args,cwd,*,output=False):
    return subprocess.check_output(list(map(str,args)),cwd=cwd) if output else subprocess.run(list(map(str,args)),cwd=cwd,check=True)
def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('fonte',type=Path,help='cópia limpa e gravável de haxe-4.3.7')
    ap.add_argument('trabalho',type=Path,help='pasta nova e vazia para construir o JS')
    args=ap.parse_args(); src=args.fonte.resolve(); out=args.trabalho.resolve(); aqui=Path(__file__).resolve().parent
    if not (src/'src/compiler/haxe.ml').is_file(): ap.error('O primeiro argumento não é a árvore dos fontes.')
    if out.exists() and any(out.iterdir()): ap.error('Escolha uma pasta nova e vazia para a saída.')
    out.mkdir(parents=True,exist_ok=True)
    for n in ['ocamlc','dune','js_of_ocaml','git']:
        if not shutil.which(n): ap.error('Falta no ambiente de compilação: '+n)
    print('Aplicando apenas as adaptações do hospedeiro...',flush=True)
    run(['git','apply','--check',aqui/'navegador.patch'],src)
    run(['git','apply',aqui/'navegador.patch'],src); shutil.copyfile(aqui/'Sys.hx',src/'std/js/_std/Sys.hx')
    run(['dune','build','-j2','--profile','release','src-prebuild/prebuild.exe'],src)
    version=run([src/'_build/default/src-prebuild/prebuild.exe','version','','',''],src,output=True)
    (src/'src/compiler/version.ml').write_bytes(version)
    run(['dune','build','-j2','--profile','release','src/haxe.bc'],src)
    rules=run(['dune','rules','src/haxe.bc'],src,output=True).decode().split('(action')[-1]
    order=re.findall(r'^\s+(\S+?\.cm[ao])\s*$',rules,re.M)
    libs=[Path(i) if Path(i).is_absolute() else src/'_build/default'/i for i in order]
    if len(libs)<22 or libs[-1].suffix!='.cmo': raise RuntimeError('A ordem de ligação OCaml não corresponde ao formato testado.')
    ocamllib=Path(run(['ocamlc','-where'],src,output=True).decode().strip())
    libs=[ocamllib/'stdlib.cma']+libs+[ocamllib/'std_exit.cmo']
    run(['js_of_ocaml','build-runtime','--target-env','browser',aqui/'primitivas.js','-o',out/'runtime.js'],src)
    js=[]
    for i,path in enumerate(libs):
        target=out/(str(i)+'-'+path.stem+'.js')
        flags=['--disable','compact','--set','tc_depth=8'] if path.name=='haxe.cma' else []
        run(['js_of_ocaml','compile','--target-env','browser','--opt','1',*flags,'-o',target,path],src)
        js.append(target)
    run(['js_of_ocaml','link',out/'runtime.js',*js,'-o',out/'ligado.js'],src)
    # As anotações opcionais do ligador apontam para a árvore de compilação.
    # Não as distribuímos. O caminho de busca da std OCaml nativa não faz
    # sentido no FS virtual; substituir também estes dois padrões de Config.
    code=(out/'ligado.js').read_bytes()
    code=re.sub(rb'(?m)^//\# [0-9]+ ".*?"[\t ]*$',b'',code)
    code=code.replace(str(ocamllib).encode(),b'/opt/ocaml/lib/ocaml')
    code=code.replace(str(ocamllib.parents[1]/'bin').encode(),b'/opt/ocaml/bin')
    std=src/'std'
    itens=[{'name':'/static/std/'+f.relative_to(std).as_posix(),'content':f.read_bytes().decode('latin1')} for f in sorted(std.rglob('*.hx'))]
    meta=json.dumps(itens,ensure_ascii=True,separators=(',',':'))
    fs=('globalThis.jsoo_fs_tmp=JSON.parse('+json.dumps(meta,ensure_ascii=True)+');\n').encode()
    pacote=b'\n'.join([(aqui/'entrada.js').read_bytes(),fs,code,(aqui/'saida.js').read_bytes()])
    for local in [str(src),str(out),str(ocamllib)]:
        if len(local)>4 and local.encode() in pacote: raise RuntimeError('Caminho de compilação encontrado no pacote.')
    (out/'compilador.js').write_bytes(pacote)
    print(f'{len(itens)} fontes de std; {len(pacote)} bytes. Artefato: compilador.js')
if __name__=='__main__': main()
