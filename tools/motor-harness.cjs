"use strict";
// Executado pelo lançador em namespace sem a rede do hospedeiro. Uma aba
// persistente carrega os assets privados UMA vez; cada execução cria workers novos.
const fs=require("node:fs"),http=require("node:http"),os=require("node:os"),path=require("node:path"),readline=require("node:readline");
const root=path.resolve(__dirname,".."),lab=process.env.HAXE_LAB;
if(root!=="/guia"||lab!=="/opt/lab"||os.hostname()!=="notebook")throw Error("Execute pelo lançador isolado.");
const send=r=>process.stdout.write(JSON.stringify(r)+"\n");
const server=http.createServer((req,res)=>{
  const name=new URL(req.url,"http://localhost").pathname;
  if(name==="/"){res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"}).end("<!doctype html><meta charset=utf-8><title>Ensaio privado do editor</title>");return;}
  if(!/^\/assets\/motor\/[a-z][a-z-]*\.js(?:\.gz)?$/.test(name)){res.writeHead(404).end();return;}
  const f=path.join(root,name);if(!fs.existsSync(f)){res.writeHead(404).end();return;}
  res.writeHead(200,{"Content-Type":name.endsWith(".gz")?"application/gzip":"text/javascript; charset=utf-8"});fs.createReadStream(f).pipe(res);
});
(async()=>{
 let nav;
 const rl=readline.createInterface({input:process.stdin,crlfDelay:Infinity});
 try{
  await new Promise((r,j)=>{server.once("error",j);server.listen(0,"127.0.0.1",r);});
  const prefix="http://127.0.0.1:"+server.address().port,pp=require(path.join(lab,"browser/node_modules/puppeteer-core"));
  const ver=pp.PUPPETEER_REVISIONS["chrome-headless-shell"],bin=path.join(lab,"browser/bin/chrome-headless-shell","linux-"+ver,"chrome-headless-shell-linux64/chrome-headless-shell");
  nav=await pp.launch({executablePath:bin,headless:"shell",userDataDir:fs.mkdtempSync("/tmp/perfil-"),args:["--disable-background-networking","--disable-dev-shm-usage","--no-sandbox"],env:{...process.env,HOME:"/opt/lab/home",TMPDIR:"/tmp",XDG_CACHE_HOME:"/opt/lab/cache"}});
  const pg=await nav.newPage();
  await pg.setRequestInterception(true);pg.on("request",r=>r.url().startsWith(prefix+"/")||r.url().startsWith("about:")||r.url().startsWith("blob:")||r.url().startsWith("data:")?r.continue():r.abort());
  await pg.goto(prefix+"/");await pg.evaluate(async()=>{window.ensaio=(await import("/assets/motor/api.js")).rodar;});
  send({pronto:true});
  for await(const line of rl){if(!line.trim())continue;try{
   const {amostra,celular}=JSON.parse(line);
   await pg.setViewport(celular?{width:375,height:800,isMobile:true,hasTouch:true}:{width:1280,height:900});
   const result=await pg.evaluate(async x=>{const fn=(await import('/assets/motor/api.js')).rodar,t=performance.now(),r=await fn(x);return {...r,ms:Math.round(performance.now()-t)};},amostra);send(result);
  }catch(e){send({exit:2,saida:"",erros:e.message});}}
 }finally{if(nav)await nav.close();await new Promise(r=>server.close(r));rl.close();}
})().catch(e=>{process.stderr.write(String(e.message)+"\n");process.exitCode=2;});
