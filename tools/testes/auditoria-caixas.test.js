"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const {auditarCaixas}=require("../auditoria-caixas.js");
test("uma demonstração e duas metas: verifica cinco execuções numa única passagem",async()=>{
 let n=0;
 const r=await auditarCaixas({boxes:3,execucoesPrevistas:5},async()=>{n++;return {caixas:3,execucoes:5,falhas:0};});
 assert.equal(n,1);assert.deepEqual(r,{caixas:3,execucoes:5});
});
test("abertura sem caixas produz recibo zero e não solicita motor",async()=>{
 let n=0;assert.deepEqual(await auditarCaixas({boxes:0,execucoesPrevistas:0},()=>{n++;}),{caixas:0,execucoes:0});assert.equal(n,0);
});
test("falhas zero não disfarça caixa não montada",async()=>{
 await assert.rejects(auditarCaixas({boxes:2,execucoesPrevistas:4},()=>({caixas:1,execucoes:2,falhas:0})),/DOM previu 2/);
});
test("rejeita uma solução a menos e também execução duplicada",async()=>{
 for(const execucoes of [3,5])await assert.rejects(auditarCaixas({boxes:2,execucoesPrevistas:4},()=>({caixas:2,execucoes,falhas:0})),/execução/);
});
test("contagem certa não substitui a meta alcançada",async()=>{
 await assert.rejects(auditarCaixas({boxes:1,execucoesPrevistas:2},()=>({caixas:1,execucoes:2,falhas:1})),/1 falha/);
});
test("não aceita motor ausente, recibos incompletos ou contagens impossíveis",async()=>{
 for(const r of [null,{}, {caixas:1,execucoes:"2",falhas:0},{caixas:1,execucoes:2,falhas:-1}])await assert.rejects(auditarCaixas({boxes:1,execucoesPrevistas:2},()=>r),/recibo/);
 let n=0;await assert.rejects(auditarCaixas({boxes:0,execucoesPrevistas:2},()=>{n++;}),/inventário/);assert.equal(n,0);
});
