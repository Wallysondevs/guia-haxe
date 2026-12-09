// Prova manual/CI do compilador real no Chromium isolado. Sem comparação com respostas pré-gravadas.
import assert from 'node:assert/strict';
import {rodar,fechar} from './motor-node.mjs';
const prog=body=>({'Main.hx':'class Main { static function main() { '+body+' } }'});
const casos=[
 ['soma (primeira, desktop)',prog('Sys.println((5 + 8) * 2);'),'',false,r=>{assert.equal(r.exit,0);assert.equal(r.saida,'26\n');}],
 ['valor editado (seguinte, desktop)',prog('Sys.println((5 + 9) * 2);'),'',false,r=>{assert.equal(r.exit,0);assert.equal(r.saida,'28\n');}],
 ['lista (celular)',prog('var nomes = ["Lua", "Sol"]; Sys.println(nomes.join(" e "));'),'',true,r=>{assert.equal(r.exit,0);assert.equal(r.saida,'Lua e Sol\n');}],
 ['erro de tipo',prog('var n:Int = "um"; Sys.println(n);'),'',false,r=>{assert.notEqual(r.exit,0);assert.match(r.erros,/String should be Int/);}],
 ['dois módulos',{'Main.hx':'import loja.Total; class Main { static function main() Sys.println(Total.dobrar(8)); }','loja/Total.hx':'package loja; class Total { public static function dobrar(x:Int):Int return x*2; }'},'',false,r=>{assert.equal(r.exit,0);assert.equal(r.saida,'16\n');}],
 ['stdin, stdout, stderr e status',prog('var s=Sys.stdin().readLine(); Sys.stdout().writeString(s+"!"); Sys.stderr().writeString("aviso"); Sys.exit(3);'),'olá\n',false,r=>{assert.equal(r.exit,3);assert.equal(r.saida,'olá!');assert.equal(r.erros,'aviso');}],
 ['alvo real',prog('#if js Sys.println("JavaScript"); #else Sys.println("outro"); #end'),'',true,r=>{assert.equal(r.exit,0);assert.equal(r.saida,'JavaScript\n');}],
 ['arquivo nativo indisponível',prog('Sys.println(sys.io.File.getContent("amostra.txt"));'),'',false,r=>{assert.notEqual(r.exit,0);assert.match(r.erros,/sys package|sys\.io\.File|system platform/i);}],
 ['tempo da execução limitado',prog('while (true) {}'),'',false,r=>{assert.equal(r.exit,124);assert.match(r.erros,/limite/i);}],
];
let falhas=0;
try{
 for(const [nome,arquivos,stdin,celular,verificar] of casos){
  const r=await rodar({arquivos,stdin},celular);let ok=true;try{verificar(r);}catch(e){ok=false;falhas++;}
  console.log(JSON.stringify({nome,ok,exit:r.exit,saida:r.saida,erros:r.erros,tempos:r.tempos}));
 }
}finally{await fechar();}
console.log(casos.length+' casos; '+falhas+' falha(s).');process.exitCode=falhas?1:0;
