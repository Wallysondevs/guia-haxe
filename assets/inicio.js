// O currículo e a disponibilidade são independentes. Não inferir disponibilidade
// pelo título, pela presença de um arquivo interino ou pelo número de commits.
(function () {
  const mapa=document.getElementById('mapa-disponivel'),progresso=document.getElementById('progresso-guia');
  if(!mapa||!progresso||typeof NIVEIS==='undefined'||typeof PAGINAS_DISPONIVEIS==='undefined')return;
  const disponiveis=new Set(PAGINAS_DISPONIVEIS);
  const itens=NIVEIS.flatMap(n=>n.grupos.flatMap(g=>g.itens)),total=itens.length;
  const liberadas=itens.filter(([arquivo])=>disponiveis.has(arquivo)).length;
  const tag=(nome,texto)=>{const e=document.createElement(nome);if(texto!=null)e.textContent=texto;return e;};
  progresso.replaceChildren(tag('strong',liberadas+' de '+total+' entradas já podem ser abertas.'),document.createTextNode(liberadas===total?' A contagem inclui esta abertura. Todos os links do currículo já estão disponíveis.':' A contagem inclui esta abertura; as demais entradas continuam no planejamento.'));
  for(const nivel of NIVEIS){
    const previstas=nivel.grupos.flatMap(g=>g.itens),prontas=previstas.filter(([a])=>disponiveis.has(a));
    const d=tag('details'),t=tag('summary',nivel.nome+' ('+prontas.length+'/'+previstas.length+')');
    d.append(t,tag('p',nivel.desc+'.'));
    if(prontas.length){
      const lista=tag('ul');
      for(const [arquivo,titulo] of prontas){
        const li=tag('li');if(arquivo==='index.html'){li.textContent=titulo+' (esta página)';}
        else {const a=tag('a',titulo);a.href=arquivo;li.append(a);}lista.append(li);
      }d.append(lista);
    }else{d.append(tag('p','Esta etapa está planejada; ainda não há páginas disponíveis nela.'));}
    mapa.append(d);
  }
})();
