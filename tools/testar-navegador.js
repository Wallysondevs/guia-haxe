"use strict";
// Verificação local da navegação, inspirada no testador do guia-base.
const fs=require("node:fs"),path=require("node:path"),os=require("node:os"),http=require("node:http");
const {catalogo}=require("./testar-missoes");
const {auditarCaixas}=require("./auditoria-caixas");
const root=path.resolve(__dirname,".."),lab=process.env.HAXE_LAB||path.join(os.homedir(),"guia-haxe-lab");
const argv=process.argv.slice(2),mobile=argv.includes("--celular"),all=argv.includes("--todas");
if (argv[0] !== "--isolado") {
 const a=require("node:child_process").spawnSync("python3",[path.join(__dirname,"navegador-isolado.py"),...argv],{stdio:"inherit"});process.exit(a.status??2);
}
argv.shift();
if(root!=="/guia" || lab!=="/opt/lab" || os.hostname()!=="notebook")throw Error("Execute pelo lançador isolado.");
const pages=all?catalogo():argv.filter(x=>!x.startsWith("--"));
const mime={".gz":"application/gzip",".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".wasm":"application/wasm",".svg":"image/svg+xml"};
function server(){
 return http.createServer((req,res)=>{
   try{
     let rel=decodeURIComponent(new URL(req.url,"http://localhost").pathname).slice(1)||"index.html";
     if(!/^(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.(html|js|js\.gz|css|wasm|svg)$/.test(rel)) {res.writeHead(404).end();return;}
     const p=fs.realpathSync(path.join(root,rel));if(!p.startsWith(root+path.sep))throw Error();
     res.writeHead(200,{"Content-Type":mime[path.extname(p)]});fs.createReadStream(p).pipe(res);
   }catch(_){res.writeHead(404).end();}
 });
}
(async()=>{
 if(!pages.length || argv.some(x=>x.startsWith("--")&&!["--todas","--celular","--sem-caixas"].includes(x)))throw Error("uso: node tools/testar-navegador.js [--celular] [--sem-caixas] pagina.html | --todas");
 for(const f of pages)if(!catalogo().includes(f)||!fs.existsSync(path.join(root,f)))throw Error("Página ausente: "+f);
 const pp=require(process.env.PUPPETEER_DIR||path.join(lab,"browser/node_modules/puppeteer-core"));
 const bin=path.join(lab,"browser/bin/chrome-headless-shell");
 const version=pp.PUPPETEER_REVISIONS["chrome-headless-shell"];
 const executablePath=process.env.CHROMIUM||path.join(bin,"linux-"+version,"chrome-headless-shell-linux64/chrome-headless-shell");
 const srv=server();await new Promise((yes,no)=>{srv.once("error",no);srv.listen(0,"127.0.0.1",yes)});
 const base="http://127.0.0.1:"+srv.address().port;let nav;
 try{
  const profile=fs.mkdtempSync(path.join(lab,"tmp","navegador-"));
  nav=await pp.launch({executablePath,headless:"shell",userDataDir:profile,args:["--no-sandbox","--disable-background-networking","--disable-dev-shm-usage"],env:{...process.env,HOME:path.join(lab,"home"),TMPDIR:path.join(lab,"tmp"),XDG_CACHE_HOME:path.join(lab,"cache"),XDG_CONFIG_HOME:path.join(lab,"home/config")}});
  for(const f of pages) {
   require("./profundidade").avisar(f,fs.readFileSync(path.join(root,f),"utf8"));
   const pg=await nav.newPage();const problems=[];
   try{
    pg.on("pageerror",e=>problems.push(e.message));
    pg.on("response",r=>{if(r.status()>=400)problems.push("HTTP "+r.status()+": "+new URL(r.url()).pathname);});
    await pg.setRequestInterception(true);
    pg.on("request",r=>{if(r.url().startsWith(base+"/")||r.url().startsWith("data:")||r.url().startsWith("blob:"))r.continue();else {problems.push("recurso externo");r.abort();}});
    await pg.setViewport({width:mobile?375:1280,height:mobile?800:900,isMobile:mobile,hasTouch:mobile});
    const resp=await pg.goto(base+"/"+f,{waitUntil:"networkidle0"});if(!resp||resp.status()!==200)throw Error("página não abriu");
    const info=await pg.evaluate(()=>{
     const q=s=>document.querySelector(s);const errs=[];
     if(!q("h1")||!q("header.topbar")||!q("#sidebar"))errs.push("estrutura");
     if(q("#mapa-disponivel")){
       const plano=NIVEIS.flatMap(n=>n.grupos.flatMap(g=>g.itens.map(i=>i[0])));
       const prontas=plano.filter(p=>PAGINAS_DISPONIVEIS.includes(p)), rotulo=prontas.length+" de "+plano.length;
       if(!q("#progresso-guia").textContent.startsWith(rotulo+" entradas"))errs.push("contagem da abertura");
       if(q("#mapa-disponivel").querySelectorAll("details").length!==NIVEIS.length)errs.push("etapas da abertura");
       const links=new Set([...q("#mapa-disponivel").querySelectorAll("a[href]")].map(a=>a.getAttribute("href")));
       if(links.size!==prontas.filter(p=>p!=="index.html").length||[...links].some(p=>!prontas.includes(p)))errs.push("manifesto não coincide com os links da abertura");
     }
     if(document.querySelectorAll(".nivel-tabs button").length!==5)errs.push("abas");
     if(document.documentElement.scrollWidth>document.documentElement.clientWidth+1)errs.push("rolagem horizontal");
     const old=document.documentElement.dataset.theme;q("#theme-btn").click();if(old===document.documentElement.dataset.theme)errs.push("tema");
     q(".nivel-tabs button:last-child").click();if(q(".nivel-lista[data-nivel=ref]").hidden)errs.push("aba Referência");
     const input=q(".sidebar-filter input");input.value="HashLink";input.dispatchEvent(new Event("input",{bubbles:true}));
     if(![...document.querySelectorAll(".sidebar li")].some(el=>el.textContent.includes("HashLink")&&el.style.display!=="none"))errs.push("busca");
     const blocos=[...document.querySelectorAll(".tryhaxe")];
     return {errs,boxes:blocos.length,execucoesPrevistas:blocos.reduce((n,b)=>n+(b.hasAttribute("data-goal")?2:1),0),links:[...document.querySelectorAll("a[href]")].map(a=>a.getAttribute("href"))};
    });
    problems.push(...info.errs);
    for(const href of info.links.filter(x=>x&&!/^(https?:|#|mailto:)/i.test(x))){const url=new URL(href,base+"/"+f);const p=path.resolve(root,"."+url.pathname);if(!p.startsWith(root+path.sep)||!fs.existsSync(p))problems.push("link: "+href);}
    if(!argv.includes("--sem-caixas")){
      try{
       const r=await auditarCaixas(info,()=>pg.evaluate(async()=>window.HaxeGuia?.testarPagina?await window.HaxeGuia.testarPagina():null));
       console.log("CAIXAS",mobile?"celular":"desktop",f,r.caixas,r.execucoes);
      }catch(e){problems.push(e.message);}
    }
    if(problems.length)throw Error(f+": "+problems.join("; "));
    console.log("OK",mobile?"celular":"desktop",f);
   }finally{await pg.close();}
  }
 }finally{try{if(nav)await nav.close();}finally{await new Promise(r=>srv.close(r));}}
})().catch(e=>{console.error(e.message);process.exitCode=1;});
