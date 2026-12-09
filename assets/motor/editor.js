import {rodar,validar} from './api.js';
const normal=s=>String(s).replace(/\r\n/g,'\n').replace(/\n$/,'');
const caixas=[];
const el=(tag,txt)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;return n;};
const mapa=(b,s)=>Object.fromEntries([...b.querySelectorAll(s)].map(p=>[p.dataset.file||'Main.hx',p.textContent]));
function botao(t,cl,fn){const b=el('button',t);b.type='button';b.className=cl;b.addEventListener('click',fn);return b;}
function montar(box) {
  const script=mapa(box,'pre.script'),solucao=mapa(box,'pre.solucao'),stdin=(box.dataset.stdin||'').replace(/\\n/g,'\n'),goal=box.getAttribute('data-goal');
  if(!Object.keys(script).length)return;
  const fontes=new Map(),ed=el('div'),campos=el('div');ed.className='hx-editor';ed.append(campos);
  const acoes=el('div'),out=el('pre','A saída aparece aqui quando você executar.');out.className='hx-saida';out.setAttribute('aria-live','polite');
  const situacao=el('p');situacao.className='hx-estado';situacao.setAttribute('role','status');
  function adicionar(nome,valor){
    const bloco=el('div'),label=el('label',nome),tx=el('textarea');
    tx.setAttribute('aria-label','Código de '+nome);tx.spellcheck=false;tx.autocapitalize='off';tx.rows=Math.min(22,Math.max(6,valor.split('\n').length+1));tx.value=valor;
    label.append(tx);bloco.append(label);
    if(!Object.hasOwn(script,nome))bloco.append(botao('Remover este arquivo da caixa','secondary',()=>{fontes.delete(nome);bloco.remove();}));
    campos.append(bloco);fontes.set(nome,tx);
  }
  const obter=()=>Object.fromEntries([...fontes].map(([n,tx])=>[n,tx.value]));
  function carregar(arquivos){
    campos.replaceChildren();fontes.clear();
    for(const[n,v]of Object.entries(arquivos))adicionar(n,v);
  }
  carregar(script);
  const mais=el('details'),soma=el('summary','Adicionar um arquivo à caixa'),nome=el('input');
  nome.type='text';nome.setAttribute('aria-label','Nome e pacote do novo arquivo Haxe');nome.placeholder='loja/Produto.hx';
  const msg=el('span');msg.setAttribute('role','status');
  mais.append(soma,nome,botao('Adicionar','secondary',()=>{
    const n=nome.value.trim();
    try {
      if(fontes.has(n))throw Error('Esse arquivo já está na caixa.');
      validar({arquivos:{...obter(),[n]:''},stdin});adicionar(n,'');nome.value='';msg.textContent='Arquivo adicionado.';fontes.get(n).focus();
    }catch(e){msg.textContent=e.message;}
  }),msg);ed.append(mais);
  let ultima=null;
  const btn=botao('Executar','try-run',()=>{ultima=executar();});
  async function executar(){
    btn.disabled=true;situacao.textContent='Compilando e executando…';out.textContent='';
    try{
      const r=await rodar({arquivos:obter(),stdin});
      out.textContent=[r.saida,r.erros?((r.exit===0?'Saída de erro:':'Diagnóstico:')+'\n'+r.erros):''].filter(Boolean).join('\n')||'(sem saída)';
      situacao.textContent=r.exit!==0?'O programa não terminou com sucesso.':goal===null?'Execução concluída.':normal(r.saida)===normal(goal)?'Meta alcançada!':'O programa rodou. Compare a saída com a meta.';
      return r;
    }finally{btn.disabled=false;}
  }
  const restaurar=botao('Restaurar','secondary',()=>{carregar(script);out.textContent='Código inicial restaurado.';situacao.textContent='';});
  acoes.className='hx-acoes';acoes.append(btn,restaurar);
  if(Object.keys(solucao).length){
    const d=el('details'),s=el('summary','Consultar uma solução');d.append(s);
    for(const [n,v]of Object.entries(solucao)){d.append(el('strong',n),el('pre',v));}ed.append(d);
  }
  for(const pre of box.querySelectorAll('pre.script,pre.solucao'))pre.hidden=true;
  ed.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();btn.click();}});
  ed.append(acoes,situacao,out);box.append(ed);
  caixas.push({script,solucao,goal,obter,carregar,restaurar,async peloBotao(arquivos){carregar(arquivos);btn.click();return await ultima;}});
}
export async function testarPagina() {
  let falhas=0,execucoes=0;
  for(const c of caixas){
    const anterior=c.obter(),go=async x=>{execucoes++;return c.peloBotao(x);};
    try{
      const antes=await go(c.script);
      if(c.goal===null){if(antes.exit!==0)falhas++;continue;}
      const depois=await go(c.solucao),atinge=r=>r.exit===0&&normal(r.saida)===normal(c.goal);
      if(antes.exit!==0||atinge(antes)||!atinge(depois))falhas++;
    }finally{
      c.restaurar.click();
      if(JSON.stringify(c.obter())!==JSON.stringify(c.script))falhas++;
      c.carregar(anterior);
    }
  }
  return {caixas:caixas.length,execucoes,falhas};
}
document.querySelectorAll('.tryhaxe').forEach(montar);
export {rodar};
