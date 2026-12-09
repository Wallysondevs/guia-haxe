"use strict";
const {test} = require("node:test");
const assert = require("node:assert/strict");
const {spawnSync} = require("node:child_process");
const path = require("node:path");
const {regular, medir, aviso, avisar} = require("../profundidade");
const R = path.resolve(__dirname, "../..");
test("prosa Unicode: acento, apóstrofo e hífen; ignora números e preserva palavras entre marcas", () => {
  assert.deepEqual(medir("<main><p>Água d’água bem-estar! 123 re<strong>ler</strong> e "+
    "cafe\u0301 &amp; pão.</p><p>Um<br>outro</p></main>"), {palavras:9,terminais:0});
});
test("ignora código, prompt, solução, navegação e chrome repetido; term é token de classe exato", () => {
  const h = "<nav>menu</nav><main><header><p class='eyebrow'>selo edição</p><h1>Aula</h1></header>"+
   "<aside id='sidebar'>índice</aside><p>um <code>nomes varios</code> exemplo</p>"+
   "<pre class='escura term'>saída do terminal</pre><pre class='term-extra'>nada</pre>"+
   "<pre class='script'>código</pre><pre class='solucao'>mais código</pre>"+
   "<section hidden><pre class='term'>oculto</pre>oculto</section><footer>rodapé</footer>"+
   "<nav><pre class='term'>menu</pre></nav><script>nada</script></main>fora";
  assert.deepEqual(medir(h),{palavras:3,terminais:1});
});
test("aceita .content na ausência de main e conta explicação ao lado de código", () => {
  assert.deepEqual(medir("<div>fora</div><div class='content'><p>antes<code>x</code>depois</p>"+
    "<section class='note'>uma dica</section></div>"),{palavras:4,terminais:0});
});
test("categoria vem do currículo, não do prefixo do arquivo", () => {
  const n=(id,nomes)=>({id,grupos:[{itens:nomes.map(x=>[x,"título"])}]});
  const m=[n("n1",["index.html","ref-teste.html"]),n("n3",["avancada.html"]),
    n("proj",["oficina.html"]),n("ref",["tabela.html"])];
  for(const x of ["ref-teste.html","avancada.html"]) assert.equal(regular(x,m),true);
  for(const x of ["index.html","oficina.html","tabela.html","ausente.html"])assert.equal(regular(x,m),false);
  assert.ok(regular("var.html"));assert.ok(!regular("glossario.html"));assert.ok(!regular("projeto-cli.html"));
});
test("limiares estritos: qualquer dimensão abaixo avisa, igualdade não avisa", () => {
  const f=(p,t)=>aviso("var.html",{palavras:p,terminais:t});
  for(const [p,t] of [[2199,8],[2200,7],[2199,7]])assert.match(f(p,t),/AVISO editorial/);
  for(const [p,t] of [[2200,8],[3200,12]])assert.equal(f(p,t),"");
});
test("as duas dimensões no HTML real; aviso não acrescenta falha e exceções ficam de fora", () => {
  const msgs=[];const warn=x=>msgs.push(x);
  const h=(n,t)=>"<main><p>"+"aula ".repeat(n)+"</p>"+"<pre class='term'>texto ignorado</pre>".repeat(t)+"</main>";
  avisar("var.html",h(2200,8),warn);avisar("index.html","",warn);avisar("simulador.html","",warn);
  avisar("projeto-cli.html","",warn);assert.deepEqual(msgs,[]);
  avisar("var.html",h(2199,8),warn);avisar("var.html",h(2200,7),warn);
  assert.equal(msgs.length,2);assert.match(msgs[0],/2199 palavras/);assert.match(msgs[1],/7 pre\.term/);
});
test("o comando nativo ainda devolve zero para uma aula curta cujas missões passam", () => {
  const p=spawnSync(process.execPath,["tools/testar-missoes.js","--nativo","comparacao.html"],
    {cwd:R,encoding:"utf8",timeout:60000});
  assert.equal(p.status,0,p.stderr);assert.match(p.stdout,/0 FALHA\/PENDENTE/);
  // Se a aula crescer, ela pode legitimamente não produzir aviso.
  const short=aviso("comparacao.html",medir(require("node:fs").readFileSync(path.join(R,"comparacao.html"),"utf8")));
  assert.equal(/AVISO editorial/.test(p.stderr),Boolean(short));
});
