"use strict";
// Confronta o que o DOM prometeu com a única chamada real aos controles da página.
const inteiro=n=>Number.isSafeInteger(n)&&n>=0;
async function auditarCaixas({boxes,execucoesPrevistas},executar){
 if(!inteiro(boxes)||!inteiro(execucoesPrevistas)||execucoesPrevistas<boxes||execucoesPrevistas>2*boxes)throw Error("inventário de caixas no DOM inválido");
 if(boxes===0)return {caixas:0,execucoes:0}; // Não carrega o motor para uma abertura sem missão.
 const r=await executar(); // Uma chamada, não uma nova passagem de teste.
 if(!r||!inteiro(r.falhas)||!inteiro(r.caixas)||!inteiro(r.execucoes))throw Error("motor indisponível ou recibo de execução inválido");
 if(r.falhas!==0)throw Error("editor: "+r.falhas+" falha(s) nas missões");
 if(r.caixas!==boxes||r.execucoes!==execucoesPrevistas)throw Error("editor: DOM previu "+boxes+" caixa(s) e "+execucoesPrevistas+" execução(ões); motor informou "+r.caixas+" e "+r.execucoes);
 return {caixas:r.caixas,execucoes:r.execucoes};
}
module.exports={auditarCaixas};
