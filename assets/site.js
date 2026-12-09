/* Guia Haxe: catálogo editorial e navegação comum. */
var NIVEIS = [
  {
    "id": "n1",
    "nome": "Nível 1 · Primeiros passos",
    "curto": "Iniciante",
    "desc": "Do primeiro programa às primeiras coleções",
    "grupos": [
      {
        "grupo": "Seu primeiro programa",
        "itens": [
          [
            "index.html",
            "Início: como estudar com o guia"
          ],
          [
            "introducao.html",
            "O que é Haxe?"
          ],
          [
            "instalar.html",
            "Instalar e verificar o Haxe"
          ],
          [
            "primeiro-programa.html",
            "O primeiro programa: Main.hx"
          ],
          [
            "interpretador.html",
            "Executar com --interp"
          ],
          [
            "hxml.html",
            "Guardar opções em um arquivo .hxml"
          ],
          [
            "trace.html",
            "Mostrar valores com trace"
          ],
          [
            "sys-println.html",
            "Escrever no terminal com Sys.println"
          ],
          [
            "comentarios.html",
            "Comentar o código"
          ]
        ]
      },
      {
        "grupo": "Valores e tipos",
        "itens": [
          [
            "var.html",
            "Declarar variáveis com var"
          ],
          [
            "final.html",
            "Fixar uma referência com final"
          ],
          [
            "int.html",
            "Números inteiros: Int"
          ],
          [
            "float.html",
            "Números decimais: Float"
          ],
          [
            "bool.html",
            "Verdadeiro e falso: Bool"
          ],
          [
            "string.html",
            "Texto: String"
          ],
          [
            "inferencia.html",
            "Como o compilador infere tipos"
          ],
          [
            "interpolacao.html",
            "Combinar texto e valores com interpolação"
          ]
        ]
      },
      {
        "grupo": "Operações",
        "itens": [
          [
            "aritmetica.html",
            "Operadores aritméticos"
          ],
          [
            "comparacao.html",
            "Comparar valores"
          ],
          [
            "logica.html",
            "Combinar condições lógicas"
          ],
          [
            "atribuicao.html",
            "Operadores de atribuição"
          ],
          [
            "incremento.html",
            "Incremento e decremento"
          ],
          [
            "precedencia.html",
            "Precedência e parênteses"
          ]
        ]
      },
      {
        "grupo": "Escolhas e repetições",
        "itens": [
          [
            "if-else.html",
            "Escolher caminhos com if e else"
          ],
          [
            "ternario.html",
            "O operador condicional ternário"
          ],
          [
            "switch.html",
            "Selecionar um caso com switch"
          ],
          [
            "while.html",
            "Repetir com while"
          ],
          [
            "do-while.html",
            "Executar antes de testar com do-while"
          ],
          [
            "intervalos.html",
            "Construir intervalos com ..."
          ],
          [
            "for.html",
            "Percorrer elementos com for"
          ],
          [
            "break.html",
            "Sair de um laço com break"
          ],
          [
            "continue.html",
            "Pular uma iteração com continue"
          ]
        ]
      },
      {
        "grupo": "Funções e coleções",
        "itens": [
          [
            "funcoes.html",
            "Declarar e chamar funções"
          ],
          [
            "parametros.html",
            "Passar argumentos a parâmetros"
          ],
          [
            "parametros-opcionais.html",
            "Parâmetros opcionais"
          ],
          [
            "valores-padrao.html",
            "Valores padrão dos parâmetros"
          ],
          [
            "retorno.html",
            "Devolver um resultado com return"
          ],
          [
            "escopo.html",
            "Escopo de variáveis"
          ],
          [
            "array.html",
            "Guardar uma sequência em Array"
          ],
          [
            "array-metodos.html",
            "Adicionar, remover e procurar itens em Array"
          ],
          [
            "map.html",
            "Associar chaves a valores com Map"
          ],
          [
            "metodos-string.html",
            "Procurar e recortar texto com métodos de String"
          ],
          [
            "stringtools.html",
            "Tratar espaços e prefixos com StringTools"
          ],
          [
            "conversoes.html",
            "Converter valores com Std"
          ],
          [
            "null.html",
            "Representar ausência com null"
          ],
          [
            "null-t.html",
            "Quando usar Null<T>"
          ]
        ]
      }
    ]
  },
  {
    "id": "n2",
    "nome": "Nível 2 · Organizar programas",
    "curto": "Intermediário",
    "desc": "Tipos compostos, funções como valores e organização de código",
    "grupos": [
      {
        "grupo": "Objetos",
        "itens": [
          [
            "classes.html",
            "Modelar objetos com classes"
          ],
          [
            "construtores.html",
            "Inicializar objetos no construtor new"
          ],
          [
            "metodos.html",
            "Definir métodos de instância"
          ],
          [
            "this.html",
            "A instância atual: this"
          ],
          [
            "static.html",
            "Membros de classe com static"
          ],
          [
            "visibilidade.html",
            "Controlar o acesso com public e private"
          ],
          [
            "heranca.html",
            "Estender uma classe com extends"
          ],
          [
            "override.html",
            "Redefinir um método com override"
          ],
          [
            "interfaces.html",
            "Declarar e implementar interfaces"
          ],
          [
            "propriedades.html",
            "Propriedades e acesso get/set"
          ],
          [
            "identidade.html",
            "Identidade e igualdade de objetos"
          ]
        ]
      },
      {
        "grupo": "Tipos compostos",
        "itens": [
          [
            "enum.html",
            "Modelar alternativas com enum"
          ],
          [
            "padroes.html",
            "Extrair dados com casamento de padrões"
          ],
          [
            "guardas.html",
            "Restringir um padrão com uma guarda"
          ],
          [
            "estruturas.html",
            "Criar estruturas anônimas"
          ],
          [
            "typedef.html",
            "Dar um nome a um tipo com typedef"
          ],
          [
            "generics.html",
            "Escrever tipos genéricos"
          ],
          [
            "restricoes.html",
            "Limitar parâmetros de tipo"
          ],
          [
            "unificacao.html",
            "Entender a unificação de tipos"
          ]
        ]
      },
      {
        "grupo": "Funções como dados",
        "itens": [
          [
            "funcoes-anonimas.html",
            "Criar funções anônimas"
          ],
          [
            "setas.html",
            "Usar a sintaxe de seta"
          ],
          [
            "closures.html",
            "Capturar variáveis com closures"
          ],
          [
            "iteradores.html",
            "Construir um iterador"
          ],
          [
            "compreensoes.html",
            "Produzir arrays por compreensão"
          ],
          [
            "lambda.html",
            "Trabalhar com a classe Lambda"
          ],
          [
            "ordenacao.html",
            "Ordenar com uma função de comparação"
          ]
        ]
      },
      {
        "grupo": "Organização e tratamento de erros",
        "itens": [
          [
            "excecoes.html",
            "Lançar e tratar exceções"
          ],
          [
            "dynamic.html",
            "Quando usar Dynamic"
          ],
          [
            "any.html",
            "Transportar valores com Any"
          ],
          [
            "cast.html",
            "Converter tipos com cast"
          ],
          [
            "pacotes.html",
            "Separar arquivos em pacotes"
          ],
          [
            "modulos.html",
            "Organizar tipos em módulos"
          ],
          [
            "import.html",
            "Trazer nomes com import"
          ],
          [
            "using.html",
            "Adicionar extensões estáticas com using"
          ],
          [
            "haxelib.html",
            "Gerenciar bibliotecas com haxelib"
          ]
        ]
      }
    ]
  },
  {
    "id": "n3",
    "nome": "Nível 3 · Aprofundamento",
    "curto": "Avançado",
    "desc": "Metaprogramação, alvos e biblioteca padrão",
    "grupos": [
      {
        "grupo": "Modelagem e compilação",
        "itens": [
          [
            "abstracts.html",
            "Construir um tipo abstract"
          ],
          [
            "conversoes-abstract.html",
            "Conversões em abstracts"
          ],
          [
            "enum-abstract.html",
            "Declarar um enum abstract"
          ],
          [
            "metadados.html",
            "Anotar código com metadados @:"
          ],
          [
            "condicional.html",
            "Compilação condicional com #if"
          ],
          [
            "inline.html",
            "Expandir expressões com inline"
          ],
          [
            "macros.html",
            "Primeira macro de expressão"
          ],
          [
            "reificacao.html",
            "Construir expressões por reificação"
          ],
          [
            "null-safety.html",
            "Verificar null safety"
          ],
          [
            "eliminacao.html",
            "Eliminação de código não utilizado"
          ]
        ]
      },
      {
        "grupo": "Alvos e interoperabilidade",
        "itens": [
          [
            "alvo-js.html",
            "Gerar JavaScript e executar no Node"
          ],
          [
            "alvo-python.html",
            "Gerar um programa Python"
          ],
          [
            "alvo-hashlink.html",
            "Gerar bytecode para HashLink"
          ],
          [
            "alvo-cpp.html",
            "Gerar C++ com hxcpp"
          ],
          [
            "alvo-neko.html",
            "Gerar bytecode para Neko"
          ],
          [
            "externs.html",
            "Descrever bibliotecas externas com extern"
          ],
          [
            "dom.html",
            "Manipular o DOM com js.html"
          ]
        ]
      },
      {
        "grupo": "Biblioteca padrão",
        "itens": [
          [
            "arquivos.html",
            "Ler e escrever com sys.io.File"
          ],
          [
            "sistema-arquivos.html",
            "Consultar caminhos com sys.FileSystem"
          ],
          [
            "args.html",
            "Receber argumentos com Sys.args"
          ],
          [
            "entrada.html",
            "Ler a entrada padrão"
          ],
          [
            "date.html",
            "Trabalhar com Date"
          ],
          [
            "math.html",
            "Calcular com Math"
          ],
          [
            "ereg.html",
            "Encontrar padrões com EReg"
          ],
          [
            "json.html",
            "Ler e gerar dados com haxe.Json"
          ],
          [
            "reflect-type.html",
            "Inspecionar campos e tipos com Reflect e Type"
          ],
          [
            "serializer.html",
            "Serializar com haxe.Serializer"
          ],
          [
            "desserializacao.html",
            "Restaurar dados com haxe.Unserializer"
          ],
          [
            "colecoes-ds.html",
            "Escolher coleções de haxe.ds"
          ],
          [
            "stringbuf.html",
            "Montar texto com StringBuf"
          ],
          [
            "bytes.html",
            "Manipular bytes com haxe.io.Bytes"
          ],
          [
            "testes-utest.html",
            "Testar com utest"
          ],
          [
            "bits.html",
            "Usar operadores de bits"
          ],
          [
            "haxe5.html",
            "Haxe 5: o que vem aí"
          ]
        ]
      }
    ]
  },
  {
    "id": "proj",
    "nome": "Projetos · Do esboço ao programa",
    "curto": "Projetos",
    "desc": "Seis projetos com entregas incrementais",
    "grupos": [
      {
        "grupo": "Oficinas",
        "itens": [
          [
            "projeto-conversor.html",
            "Conversor de medidas: de uma regra a várias unidades"
          ],
          [
            "projeto-adivinhacao.html",
            "Jogo de adivinhação: da tentativa ao placar"
          ],
          [
            "projeto-tarefas.html",
            "Lista de tarefas: da memória ao arquivo"
          ],
          [
            "projeto-caixa.html",
            "Caixa de loja: de um item ao recibo"
          ],
          [
            "projeto-canvas.html",
            "Jogo de coleta: do desenho ao laço de animação"
          ],
          [
            "projeto-cli.html",
            "Ferramenta de terminal: do argumento a vários alvos"
          ]
        ]
      }
    ]
  },
  {
    "id": "ref",
    "nome": "Referência · Consulta rápida",
    "curto": "Referência",
    "desc": "Tabelas, mensagens do laboratório e glossário",
    "grupos": [
      {
        "grupo": "Consultar",
        "itens": [
          [
            "ref-palavras.html",
            "Palavras-chave"
          ],
          [
            "ref-operadores.html",
            "Operadores e precedência"
          ],
          [
            "ref-tipos.html",
            "Tipos e compatibilidade"
          ],
          [
            "ref-hxml.html",
            "Opções usadas em arquivos .hxml"
          ],
          [
            "ref-cli.html",
            "Opções da linha de comando"
          ],
          [
            "ref-erros.html",
            "Mensagens frequentes do compilador"
          ],
          [
            "ref-metadados.html",
            "Metadados frequentes"
          ],
          [
            "ref-alvos.html",
            "Matriz de alvos testados"
          ],
          [
            "ref-stdlib.html",
            "Índice da biblioteca padrão"
          ],
          [
            "glossario.html",
            "Glossário"
          ],
          [
            "simulador.html",
            "O editor: capacidades e diferenças"
          ]
        ]
      }
    ]
  }
];
(function () {
  "use strict";

  var root = document.documentElement;
  var body = document.body;
  var prontas = new Set(typeof PAGINAS_DISPONIVEIS !== 'undefined' ? PAGINAS_DISPONIVEIS : ['index.html']);
  try { var tema = localStorage.getItem('guia-haxe-tema'); if (tema === 'light' || tema === 'dark') root.dataset.theme = tema; } catch (_) {}
  function destino(n) { return n.grupos.flatMap(function(g){return g.itens;}).find(function(i){ return prontas.has(i[0]); })?.[0] || 'index.html#' + n.id; }

  var atual = location.pathname.split("/").pop() || "index.html";

  // Lista linear de páginas (para Anterior/Próximo) e localização da atual
  var plano = [], aqui = null;
  NIVEIS.forEach(function (n) {
    n.grupos.forEach(function (g) {
      g.itens.forEach(function (i) {
        var item = { href: i[0], titulo: i[1], nivel: n, grupo: g.grupo };
        plano.push(item);
        if (i[0] === atual) aqui = item;
      });
    });
  });
  plano = plano.filter(function(p){ return prontas.has(p.href); });
  var pos = aqui ? plano.indexOf(aqui) : -1;

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function semAcento(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }

  /* ---------- Barra superior ---------- */
  var links = NIVEIS.map(function (n) {
    return '<a class="top-link' + (aqui && aqui.nivel === n ? " ativo" : "") + '" href="' + destino(n) + '">' + n.curto + "</a>";
  }).join("");
  var header = el("header", { "class": "topbar" },
    '<button class="icon-btn" id="menu-btn" aria-label="Abrir menu" aria-expanded="false">&#9776;</button>' +
    '<a class="brand" href="index.html"><span class="brand-mark">&lt;/&gt;</span>Guia Haxe</a>' +
    '<nav class="top-links" aria-label="Níveis">' + links + "</nav>" +
    '<span class="spacer"></span>' +
    '<button class="icon-btn" id="theme-btn" aria-label="Alternar tema claro/escuro" title="Alternar tema"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg></button>');
  body.insertBefore(header, body.firstChild);

  /* ---------- Menu lateral com abas de nível ---------- */
  var sidebar = document.getElementById("sidebar");
  if (sidebar) {
    var nivelAtivo = aqui ? aqui.nivel.id : "n1";
    var html = '<div class="sidebar-filter"><input type="search" placeholder="Buscar em todos os níveis…" aria-label="Buscar tópicos"></div>';
    html += '<div class="nivel-tabs" role="tablist">' + NIVEIS.map(function (n) {
      return '<button type="button" role="tab" data-nivel="' + n.id + '" class="tab-' + n.id + '">' + n.curto + "</button>";
    }).join("") + "</div>";
    NIVEIS.forEach(function (n) {
      html += '<div class="nivel-lista" data-nivel="' + n.id + '"><p class="nivel-desc">' + n.desc + "</p>";
      n.grupos.forEach(function (g) {
        html += '<div class="grupo"><h2>' + g.grupo + "</h2><ul>";
        g.itens.forEach(function (i) {
          if (!prontas.has(i[0])) { html += '<li><span class="planejada" aria-disabled="true">' + esc(i[1]) + '</span></li>'; return; }
          html += '<li><a href="' + i[0] + '"' + (i[0] === atual ? ' class="active" aria-current="page"' : "") + ">" + esc(i[1]) + "</a></li>";
        });
        html += "</ul></div>";
      });
      html += "</div>";
    });
    sidebar.innerHTML = html;

    var mostrar = function (id) {
      sidebar.querySelectorAll(".nivel-lista").forEach(function (l) { l.hidden = l.getAttribute("data-nivel") !== id; });
      sidebar.querySelectorAll(".nivel-tabs button").forEach(function (b) {
        var on = b.getAttribute("data-nivel") === id;
        b.classList.toggle("on", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
    };
    mostrar(nivelAtivo);
    sidebar.querySelectorAll(".nivel-tabs button").forEach(function (b) {
      b.addEventListener("click", function () { mostrar(b.getAttribute("data-nivel")); sidebar.scrollTop = 0; });
    });

    var ativo = sidebar.querySelector("a.active");
    if (ativo) sidebar.scrollTop = ativo.offsetTop - sidebar.clientHeight / 2;

    sidebar.querySelector(".sidebar-filter input").addEventListener("input", function () {
      var q = semAcento(this.value.trim());
      if (!q) { mostrar(nivelAtivo); sidebar.querySelectorAll(".grupo, li").forEach(function (x) { x.style.display = ""; }); sidebar.classList.remove("buscando"); return; }
      sidebar.classList.add("buscando");
      sidebar.querySelectorAll(".nivel-lista").forEach(function (l) {
        var algumNivel = false;
        l.querySelectorAll(".grupo").forEach(function (g) {
          var algum = false;
          g.querySelectorAll("li").forEach(function (li) {
            var ok = semAcento(li.textContent + " " + g.querySelector("h2").textContent).indexOf(q) !== -1;
            li.style.display = ok ? "" : "none";
            if (ok) algum = true;
          });
          g.style.display = algum ? "" : "none";
          if (algum) algumNivel = true;
        });
        l.hidden = !algumNivel;
      });
    });
  }

  /* ---------- Selo de nível abaixo do título ---------- */
  var h1 = document.querySelector(".content h1");
  if (h1 && aqui && atual !== "index.html") {
    var selo = el("p", { "class": "selo selo-" + aqui.nivel.id }, '<span class="selo-nivel">' + aqui.nivel.nome + '</span><span class="selo-grupo">' + aqui.grupo + "</span>");
    h1.parentNode.insertBefore(selo, h1.nextSibling);
  }

  /* ---------- Anterior / Próximo ---------- */
  document.querySelectorAll(".pager").forEach(function (p) {
    var h = "";
    if (pos > 0) h += '<a class="prev" href="' + plano[pos - 1].href + '">&#10094; Anterior</a>';
    if (pos >= 0 && pos < plano.length - 1) h += '<a class="next" href="' + plano[pos + 1].href + '">Próximo &#10095;</a>';
    p.innerHTML = h;
  });

  /* ---------- Rodapé ---------- */
  var content = document.querySelector(".content");
  if (content) {
    content.appendChild(el("footer", { "class": "site-footer" },
      "Guia Haxe · Edição 4.3.7 · Do primeiro programa aos projetos."));
  }

  /* ---------- Tema ---------- */
  document.getElementById("theme-btn").addEventListener("click", function () {
    var t = root.getAttribute("data-theme") ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var novo = t === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", novo);
    try { localStorage.setItem("guia-haxe-tema", novo); } catch (e) {}
  });

  /* ---------- Menu no celular ---------- */
  var menuBtn = document.getElementById("menu-btn");
  menuBtn.addEventListener("click", function () {
    var aberto = body.classList.toggle("menu-open");
    menuBtn.setAttribute("aria-expanded", aberto ? "true" : "false");
  });

  /* ---------- Copiar ---------- */
  function botaoCopiar(bloco, texto) {
    var b = el("button", { "class": "copy-btn", "type": "button" }, "copiar");
    b.addEventListener("click", function () {
      var feito = function () { b.textContent = "copiado!"; setTimeout(function () { b.textContent = "copiar"; }, 1500); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(texto).then(feito);
      } else {
        var t = el("textarea"); t.value = texto; body.appendChild(t); t.select();
        try { document.execCommand("copy"); feito(); } catch (e) {}
        body.removeChild(t);
      }
    });
    bloco.appendChild(b);
  }

  /* O prompt mostrado ao aluno nunca vem da máquina de hospedagem. */
  document.querySelectorAll('pre.term').forEach(function(pre){
    var linhas=pre.textContent.trimEnd().split('\n');
    var comandos=[];
    var caixa=el('div',{class:'term-win'});
    pre.parentNode.insertBefore(caixa,pre);
    caixa.appendChild(el('div',{class:'term-bar'},'<span class="term-title">ana@notebook: ~</span>'));
    caixa.appendChild(pre);
    pre.innerHTML=linhas.map(function(l){
      var m=/^(?:\$ |ana@notebook:~\$ )(.*)$/.exec(l);
      if (!m) return '<span class="t-o">'+esc(l)+'</span>';
      comandos.push(m[1]);
      return '<span class="t-p">ana@notebook:~$ </span><span class="t-c">'+esc(m[1])+'</span>';
    }).join('\n');
    if(comandos.length) botaoCopiar(caixa,comandos.join('\n'));
  });

  /* ---------- Anatomia do comando ----------
     <dl class="anatomy">
       <dt>pgrep</dt><dd>o programa que procura processos</dd>
       <dt>-a</dt><dd>mostra a linha de comando completa</dd>
     </dl> */
  document.querySelectorAll("dl.anatomy").forEach(function (dl) {
    var dts = dl.querySelectorAll("dt"), linha = el("div", { "class": "anat-cmd" });
    dts.forEach(function (dt, i) {
      var n = i + 1;
      dt.setAttribute("data-n", n);
      dt.classList.add("anat-" + (i % 6));
      var parte = el("span", { "class": "anat-parte anat-" + (i % 6), "data-n": n }, esc(dt.textContent));
      linha.appendChild(parte);
      if (i < dts.length - 1) linha.appendChild(document.createTextNode(" "));
    });
    dl.parentNode.insertBefore(linha, dl);
    var caixa = el("div", { "class": "anat-box" });
    dl.parentNode.insertBefore(caixa, linha);
    caixa.appendChild(el("p", { "class": "anat-label" }, "Anatomia"));
    caixa.appendChild(linha);
    caixa.appendChild(dl);
  });

  /* ---------- Blocos antigos pre.cmd (ainda suportados) ---------- */
  document.querySelectorAll("pre.cmd").forEach(function (pre) {
    var linhas = pre.textContent.replace(/^\n+|\s+$/g, "").split("\n"), continua = false, copiaveis = [];
    pre.innerHTML = linhas.map(function (l) {
      var out;
      if (/^\s*#/.test(l)) out = '<span class="cmt">' + esc(l) + "</span>";
      else if (continua || l.trim() === "") { out = esc(l); copiaveis.push(l); }
      else { out = '<span class="prompt">$ </span>' + esc(l); copiaveis.push(l); }
      continua = /\\\s*$/.test(l);
      return out;
    }).join("\n");
    botaoCopiar(pre, copiaveis.join("\n"));
  });
  document.querySelectorAll("pre.file").forEach(function (pre) {
    botaoCopiar(pre, pre.textContent.replace(/^\n+|\s+$/g, ""));
  });

  document.querySelectorAll('.tryhaxe').forEach(function(box){
    if (!box.querySelector('.try-head')) box.prepend(el('p',{class:'try-head'},'Experimente'));
  });
  if (document.querySelector('.tryhaxe')) {
    const css = document.createElement('link'); css.rel='stylesheet';css.href='assets/motor/editor.css';document.head.append(css);
    const editor = import('./motor/editor.js');
    window.HaxeGuia = { rodar: async (...args) => (await editor).rodar(...args), testarPagina: async () => (await editor).testarPagina() };
  }
  /* ---------- Exercícios de completar ----------
     <div class="exercise"><div class="ex-code">ls <input data-answer="-a|-A"> ~</div></div> */
  /* "|" separa respostas alternativas; "\|" é uma barra vertical dentro da resposta (ex.: int\|string). */
  function respostas(i) {
    return i.getAttribute("data-answer").split(/(?<!\\)\|/).map(function (r) { return r.replace(/\\\|/g, "|"); });
  }
  document.querySelectorAll(".exercise").forEach(function (ex) {
    var inputs = ex.querySelectorAll(".ex-code input");
    if (!inputs.length) return;
    inputs.forEach(function (i) {
      i.setAttribute("autocomplete", "off");
      i.setAttribute("spellcheck", "false");
      i.setAttribute("autocapitalize", "off");
      var maior = 0;
      respostas(i).forEach(function (r) { maior = Math.max(maior, r.length); });
      i.style.width = Math.max(4, maior + 2) + "ch";
    });
    var acoes = el("div", { "class": "ex-actions" },
      '<button type="button" class="ex-check">Verificar</button>' +
      '<button type="button" class="secondary ex-show">Mostrar resposta</button>' +
      '<span class="ex-result" aria-live="polite"></span>');
    ex.appendChild(acoes);
    var res = acoes.querySelector(".ex-result");
    function norm(s) { return s.trim().replace(/\s+/g, " "); }
    acoes.querySelector(".ex-check").addEventListener("click", function () {
      var tudo = true;
      inputs.forEach(function (i) {
        var certas = respostas(i).map(norm);
        // em Haxe maiúsculas importam (true ≠ True): a comparação é exata
        var ok = certas.indexOf(norm(i.value)) !== -1;
        i.classList.toggle("ok", ok);
        i.classList.toggle("bad", !ok);
        if (!ok) tudo = false;
      });
      res.textContent = tudo ? "Correto!" : "Ainda não. Tente de novo.";
      res.className = "ex-result " + (tudo ? "ok" : "bad");
    });
    acoes.querySelector(".ex-show").addEventListener("click", function () {
      inputs.forEach(function (i) {
        i.value = respostas(i)[0];
        i.classList.remove("bad"); i.classList.add("ok");
      });
      res.textContent = "";
    });
    inputs.forEach(function (i) {
      i.addEventListener("keydown", function (e) { if (e.key === "Enter") acoes.querySelector(".ex-check").click(); });
    });
  });

  /* ---------- Múltipla escolha ----------
     <div class="mc" data-answer="2"><p class="mc-q">…</p><label><input type="radio" name="q1"> …</label>…</div> */
  document.querySelectorAll(".mc").forEach(function (mc) {
    var certa = parseInt(mc.getAttribute("data-answer"), 10) - 1;
    var labels = mc.querySelectorAll("label");
    var fb = el("p", { "class": "mc-feedback", "aria-live": "polite" });
    mc.appendChild(fb);
    labels.forEach(function (lb, n) {
      lb.querySelector("input").addEventListener("change", function () {
        labels.forEach(function (x) { x.classList.remove("ok", "bad"); });
        if (n === certa) { lb.classList.add("ok"); fb.textContent = "Correto!"; fb.style.color = "var(--ok)"; }
        else { lb.classList.add("bad"); fb.textContent = "Não é essa. Tente outra opção."; fb.style.color = "var(--bad)"; }
        var placar = document.getElementById("placar");
        if (placar) placar.textContent = document.querySelectorAll(".mc label.ok").length + " de " + document.querySelectorAll(".mc").length;
      });
    });
  });
})();
