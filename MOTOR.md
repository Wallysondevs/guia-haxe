# Motor do “Experimente”: resultado e contrato

## Decisão

**Haxe oficial 4.3.7 → JavaScript, via js_of_ocaml 5.9.1.** Não foi acionada a alternativa hscript. O laboratório de referência mantém o Haxe nativo sem modificações. Esta adaptação do compilador é específica do navegador. A [fonte correspondente, o patch e a receita de reconstrução](tools/fontes-motor/README.md) estão no próprio repositório.

A janela real começou às **16:43:49 UTC de 9/12/2026**, com limite às **19:43:49 UTC**. Antes de 16:57 já havia bytecode OCaml do compilador. A primeira ligação monolítica produziu JavaScript no laboratório, mas esgotou a pilha de um Worker real. Dividimos a ligação por unidades OCaml, mantivemos os dados da std separados das expressões de controle e revalidamos. Às **17:11 UTC**, dentro da janela, o Chromium já tinha compilado e executado, offline de redes externas, duas entradas diferentes nos dois formatos e rejeitado uma terceira por tipo. O critério de aceite não foi o simples aparecimento de um arquivo gerado.

## Execução e isolamento

1. A página carrega o editor somente onde há uma caixa. No primeiro clique obtém o compilador **dos assets locais**. Se o navegador entende gzip, a carga estática compacta tem **3.180.813 bytes**; o JS aberto de **14.061.685 bytes** continua disponível como fallback. Não há serviço de compilação, CDN ou envio do fonte digitado.
2. Uma moldura com origem opaca (`sandbox="allow-scripts"`, sem same-origin) cria um Worker descartável de compilação. O compilador recebe somente as fontes validadas da caixa. Não recebe argumentos HXML do aluno: o alvo é JS, a entrada é Main, e os arquivos estão em um sistema virtual descartável.
3. O JS que saiu do compilador vai para **outro** Worker descartável, também em moldura opaca. A política de conteúdo bloqueia rede, frames externos, mídia e imagens. O canal de retorno não é um canal aberto para a guia do site e a execução não usa eval. Para o programa não existe DOM do guia; não há acesso ao armazenamento da página. Depois do resultado ou timeout, a moldura e os recursos da execução são descartados.
4. Resultado estruturado: `{exit, saida, erros, tempos:{carregamentoMs,compilacaoMs,execucaoMs,totalMs}}`. Há limites independentes: 30 s para compilar e 3,5 s para executar, 16 arquivos Haxe por missão, 100.000 unidades UTF-16 por arquivo/entrada e 131.072 unidades na soma de stdout e stderr. Uma saída parcial ou um erro não viram aprovação.
5. O teste automatizado usa o mesmo editor real em Chromium. O navegador e seu servidor estático privado ficam num namespace isolado do host, sem acesso à rede externa e sem o diretório pessoal real. A rota de linha de comando não tenta executar o programa do aluno no Node do repositório: o Node apenas conversa com a página verificada.

O complemento local `Sys.hx` oferece impressão, entrada de texto predefinida, saída normal, saída de erro, argumentos vazios, relógios do host web e status de término. Não fornece portas de rede, arquivos da máquina, terminal interativo ou shell. As primitivas nativas que não existem no worker falham. Macros que dependam delas, bibliotecas haxelib não incluídas e alvos diferentes de JS requerem o laboratório. Não se deduz compatibilidade integral de uma API a partir de um teste de sua assinatura.

## Prova ponta a ponta

`node tools/provar-motor.mjs`: **9 casos, zero falhas**, também depois de habilitar o transporte gzip. As entradas nunca dependem de hora, ordem de mapa ou sorteio.

| Caso | Resultado real |
| --- | --- |
| Soma na primeira execução a 1280 px | 26; 10,730 s totais: 60 ms de leitura/descompressão, 10.641 ms de compilação e 29 ms de execução |
| Mesmo arquivo editado, mesma aba | 28, sem outro download do motor; 10,390 s totais |
| Lista a 375 px com toque emulado | `Lua e Sol`; 10,878 s totais |
| Atribuição de texto a inteiro | Status 1, `String should be Int` no arquivo da missão; não executa JS |
| Pacote e dois arquivos | 16 |
| Texto UTF-8 de stdin, stdout, stderr e saída explícita | Entrada `olá`; saída `olá!`; diagnóstico `aviso`; status 3 |
| `#if js` | `JavaScript` |
| Acesso a `sys.io.File` | Status 1; o tipador recusa o pacote de sistema para JS |
| Laço que não termina | Status 124; o limite encerra o Worker. O guia não espera seu término natural |

As medições são de uma execução com headless Chromium e servidor estático local, não de um telefone físico ou da internet pública. Reutiliza-se o **asset** na mesma aba; cada unidade de execução continua nova. A documentação da rota de construção registra também a comparação bit a bit de dois builds em árvores distintas.

## Como escrever uma missão sem falsear a cobertura

- A caixa normal usa `div.tryhaxe[data-goal]`, uma tarefa e fontes completas em `pre.script[data-file]` e `pre.solucao[data-file]`. `data-stdin` fornece a entrada. Nomeie módulos pelo caminho de pacote. A UI permite editar mais de um arquivo, adicionar módulos e restaurar o estado inicial. `Ctrl+Enter` ou `Cmd+Enter` executa.
- Se a tarefa promete a **mesma saída** no navegador e em `--interp`, o inicial precisa **compilar e rodar**, mas sem atingir a meta; a solução precisa rodar e atingi-la. Stdout é comparado literalmente, normalizando CRLF e só a quebra final. O programa que falha ao compilar não é considerado um bom “inicial errado”.
- Um exemplo que intrinsecamente usa `sys.FileSystem`, um binário C++, DOM de uma página real, um arquivo de disco ou outro alvo permanece **inteiro**. Identifique-o com **“Somente no laboratório (alvo X)”**, mostre a fonte em `pre.file`, o comando de geração e execução, a saída real em `pre.term` e como foi observada. Um trecho não executado recebe rótulo de ilustração, nunca resultado inventado. A explicação das diferenças do editor para o estudante fica concentrada em [simulador.html](simulador.html).
- Uma tarefa portátil adicional pode testar, por exemplo, o cálculo do estoque antes de sua gravação. Ela **não** comprova leitura nem gravação no disco. Se a **própria missão exigida** depende do alvo, registre-a como pendente do editor, com código mínimo, teste nativo e diagnóstico. Não mude a meta para obter zero falhas, não a retire da contagem sem registro e não troque a linguagem por um tradutor manual.

## Verificação no laboratório

```sh
node tools/testar-missoes.js --nativo var.html
node tools/testar-missoes.js var.html
node tools/testar-navegador.js var.html
node tools/testar-navegador.js --celular var.html
node tools/provar-motor.mjs
```

O modelo-ouro `var.html` passou com três missões nos dois motores e nas duas larguras. A página de referência tem exemplos conferidos de forma independente no compilador nativo e no navegador. Estes verificadores locais exigem o laboratório privado documentado em [LABORATORIO.md](LABORATORIO.md); o estudante não precisa dele para usar uma caixa.
