import {isolado} from './ambiente.js';
const MAX=100000, MAX_SAIDA=128*1024;
let carga;
const falha=(erros,exit=2)=>({exit,saida:'',erros:String(erros)});
async function carregarMotor() {
  const opcoes={credentials:'omit',referrerPolicy:'no-referrer'};
  // Um servidor estático bem simples não comprime .js. O gzip opcional vem
  // junto, sem bibliotecas adicionais. Preserva a rota em texto para navegadores antigos.
  if (typeof DecompressionStream==='function') {
    try {
      const r=await fetch(new URL('./compilador.js.gz',import.meta.url),opcoes);
      if(r.ok){
        const bytes=new Uint8Array(await r.arrayBuffer());
        if(bytes[0]===31 && bytes[1]===139)
          return await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
        // Um servidor configurado com Content-Encoding já abriu o gzip.
        if(bytes[0]===115 && bytes[1]===101) return new TextDecoder().decode(bytes);
      }
    } catch (_) { /* Tentar o JS idêntico, também local. */ }
  }
  const r=await fetch(new URL('./compilador.js',import.meta.url),opcoes);
  if(!r.ok)throw Error('O compilador local não está disponível.');
  return r.text();
}
async function fonteCompilador() {
  carga??=carregarMotor().catch(e=>{carga=undefined;throw e;});
  return carga;
}
export function validar(a) {
  if(!a || typeof a.arquivos!=='object'||!a.arquivos||Array.isArray(a.arquivos)||!Object.hasOwn(a.arquivos,'Main.hx'))throw Error('Inclua Main.hx.');
  const itens=Object.entries(a.arquivos);
  if(itens.length>16 || itens.some(([nome,s])=>! /^(?:[a-z][a-zA-Z0-9_]*\/)*[A-Z][a-zA-Z0-9_]*\.hx$/.test(nome)|| typeof s!=='string'||s.length>MAX))throw Error('Arquivo da missão inválido ou muito grande.');
  if(typeof (a.stdin??'')!=='string'||(a.stdin??'').length>MAX)throw Error('Entrada muito grande.');
  return {arquivos:Object.fromEntries(itens),stdin:a.stdin??''};
}
// Este corpo é o único hospedeiro do programa. O JS de Haxe é importado como
// script separado: não entra no escopo léxico do canal privado de resultado.
function executarJavaScript(fonte,limite) {
  self.onmessage=e=>{
    const porta=e.ports[0]; if(!porta) return;
    const entrada=e.data.stdin||'',sair=Object.create(null);
    let saida='',erros='',codigo=0;
    function escrever(valor,erro=false){
      const s=String(valor);if(saida.length+erros.length+s.length>limite)throw Error('Saída muito grande.');
      if(erro)erros+=s;else saida+=s;
    }
    self.__guiaEntrada=entrada;
    self.__guiaEscreve=s=>escrever(s);
    self.__guiaErro=s=>escrever(s,true);
    self.__guiaSair=c=>{codigo=c|0;throw sair;};
    console.log=(...v)=>escrever(v.join(' ')+'\n');
    console.error=console.warn=(...v)=>escrever(v.join(' ')+'\n',true);
    const url=URL.createObjectURL(new Blob([fonte],{type:'text/javascript'}));
    try {importScripts(url);}
    catch(erro){if(erro!==sair){codigo=1;escrever((erros?'\n':'')+String(erro?.message||erro).slice(0,1200),true);}}
    finally {URL.revokeObjectURL(url);porta.postMessage({exit:codigo,saida,erros});porta.close();}
  };
}
export async function rodar(amostra) {
  const t=performance.now(),tempos={carregamentoMs:0,compilacaoMs:0,execucaoMs:0};
  const fim=r=>({...r,tempos:{...tempos,totalMs:Math.round(performance.now()-t)}});
  try {
    const entrada=validar(amostra),motor=await fonteCompilador();
    const a=performance.now();tempos.carregamentoMs=Math.round(a-t);
    const c=await isolado(motor,entrada,30000);
    const b=performance.now();tempos.compilacaoMs=Math.round(b-a);
    if(!c||typeof c.exit!=='number')return fim(falha('Resposta inválida do compilador.'));
    if(c.exit!==0)return fim(falha(c.erros||'Falha de compilação.',c.exit));
    if(typeof c.js!=='string')return fim(falha('O compilador não retornou um programa.'));
    const fonte='('+executarJavaScript.toString()+')('+JSON.stringify(c.js)+','+MAX_SAIDA+');';
    const e=await isolado(fonte,{stdin:entrada.stdin},3500,true);
    tempos.execucaoMs=Math.round(performance.now()-b);
    return fim(e&&typeof e.exit==='number'?{exit:e.exit,saida:String(e.saida||'').slice(0,MAX_SAIDA),erros:String(e.erros||c.erros||'').slice(0,MAX_SAIDA)}:falha('Resposta inválida da execução.'));
  }catch(e){return fim(falha(e.message||e));}
}
