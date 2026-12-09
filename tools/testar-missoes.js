"use strict";
// Contrato da base: extrair a caixa, executar inicial/solução e comparar saída exata.
const fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const {spawnSync}=require("node:child_process");
const raiz=path.resolve(__dirname,"..");
function catalogo(){
 const s=fs.readFileSync(path.join(raiz,"assets/site.js"),"utf8").split("(function () {")[0];
 const ctx={}; vm.runInNewContext(s,ctx,{timeout:500}); return ctx.NIVEIS.flatMap(n=>n.grupos.flatMap(g=>g.itens.map(x=>x[0])));
}
function caixas(html){
 const r=spawnSync("python3",[path.join(__dirname,"extrair-caixas.py")],{encoding:"utf8",input:html});
 if(r.status!==0)throw Error("HTML de missão inválido"); return JSON.parse(r.stdout);
}
const normal=s=>String(s).replace(/\r\n/g,"\n").replace(/\n$/,"");
async function testar(lista,backend) {
 let nCaixas=0, falhas=0;
 for(const c of lista){
  nCaixas++;
  if(!Object.keys(c.script).length) { falhas++;continue; }
  const ini=await backend.rodar({arquivos:c.script,stdin:c.stdin});
  if(c.goal==null){if(ini.exit!==0)falhas++;continue;}
  if(!Object.keys(c.solucao).length){falhas++;continue;}
  const sol=await backend.rodar({arquivos:c.solucao,stdin:c.stdin});
  const atinge=r=>r.exit===0 && normal(r.saida)===normal(c.goal);
  if(ini.exit!==0||atinge(ini)||!atinge(sol)) falhas++;
 }
 return {nCaixas,falhas};
}
module.exports={testar,caixas,catalogo};
if(require.main===module)(async()=>{
 const args=process.argv.slice(2), nativo=args.includes("--nativo"), todas=args.includes("--todas");
 for(const s of args.filter(s=>s.startsWith("--"))) if(!["--nativo","--todas"].includes(s)) throw Error("opção desconhecida: "+s);
 const lista=todas?catalogo():args.filter(s=>!s.startsWith("--")); if(!lista.length)throw Error("uso: node tools/testar-missoes.js [--nativo] pagina.html | --todas");
 let total=0, erros=0, paginas=0;
 let backend=nativo?require("./lab-nativo.js"):null;
 try { for(const file of lista) {
  if(!/^[a-z][a-z0-9-]*\.html$/.test(file)||!fs.existsSync(path.join(raiz,file))){console.error("PENDENTE:",file);erros++;continue;}
  const html=fs.readFileSync(path.join(raiz,file),"utf8");
  require("./profundidade").avisar(file,html);
  const boxes=caixas(html); paginas++;
  if(!boxes.length)continue;
  if(!backend){const mod=path.join(__dirname,"motor-node.mjs");if(!fs.existsSync(mod))throw Error("adaptador do editor ainda não está disponível; use --nativo para o laboratório");backend=await import(mod);}
  const result=await testar(boxes,backend);total+=result.nCaixas;erros+=result.falhas;if(result.falhas)console.error(file+":",result.falhas,"FALHA");
 }
 } finally { if(backend?.fechar) await backend.fechar(); }
 console.log(paginas,"página(s);",total,"caixa(s);",erros,"FALHA/PENDENTE");process.exitCode=erros?1:0;
})().catch(e=>{console.error(e.message);process.exitCode=2;});
