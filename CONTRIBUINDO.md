# Como escrever uma aula de Haxe

Pense em quem ainda não sabe o que é um compilador. Uma aula responde a **uma pergunta**. Por exemplo, em vez de apresentar todos os tipos de uma vez, a aula de `Int` pode perguntar: “Como guardar quantas peças há em uma caixa?”. Comece pela situação, introduza o termo e só então mostre a linha do programa. Se duas soluções forem válidas, dê um critério concreto para escolher entre elas.

## Da proposta ao arquivo

1. Encontre o título e o nome do arquivo em [CURRICULO.md](CURRICULO.md). A fonte para nível, grupo, navegação e ordem é `NIVEIS` em `assets/site.js`. **Não crie HTML vazio para ativar um link.**
2. No HTML, use `lang="pt-BR"`, largura de viewport, um título próprio e um único `h1`. Carregue `assets/style.css`, depois `assets/publicadas.js` e `assets/site.js`. Mantenha `#sidebar`, `.content` e `nav.pager`.
3. Inclua, nesta ordem lógica: situação e objetivos; exemplo de arquivo; execução real; anatomia das partes; prática com meta; erro real e correção; exercícios; resumo e próximo passo. Para tabela larga use `div.table-wrap > table.ref`; não dependa de cor para indicar acerto.
4. Escreva exemplos em um diretório próprio do laboratório. Registre código, argumentos, alvo, versão, entrada, saída padrão, saída de erro e código de saída. A transcrição de um alvo não prova a saída de outro. Separe **medido** de **ilustrativo**; neste último caso indique fonte e limitação.
5. Verifique a aula no motor e no laboratório. Só então inclua o arquivo em `PAGINAS_DISPONIVEIS` e confira no navegador, inclusive a 375 px. Um commit local por aula; não publique.

## Exemplo de evidência

Com `Main.hx` contendo precisamente estas linhas:

```haxe
class Main {
  static function main() {
    var idade:Int = "sete";
    Sys.println(idade);
  }
}
```

O laboratório Haxe 4.3.7 produziu:

```text
ana@notebook:~$ haxe -main Main --interp
Main.hx:3: characters 5-28 : String should be Int
```

O processo saiu com código **1**. A linha 3 promete um inteiro, mas atribui texto entre aspas; se a intenção for guardar um número, use `7` sem aspas. Os números da linha e das colunas pertencem a **esse** arquivo: confirme novamente se editar o exemplo. O comando carrega a classe `Main` (`-main Main`); `--interp` executa pelo compilador, sem criar um executável no disco.

## Componentes da aula

- `pre.file[data-file="Main.hx"]`: fonte que se pode copiar. Use entidades HTML para caracteres como `<`.
- `dl.anatomy`: cada `dt` é um trecho do código ou comando; o `dd` explica seu papel e o que muda se o trecho mudar.
- `pre.term`: use `$ comando` ou `ana@notebook:~$ comando` seguido das linhas reais de saída. A interface mostra a identidade fictícia. Se o comando não imprimir nada, explique isso em prosa e diga como comprovar o resultado.
- `div.tryhaxe[data-goal]`: a meta é a saída literal, não uma expressão regular. `pre.script` contém a situação inicial e `pre.solucao` a solução. Em cada uma pode haver arquivos nomeados com `data-file`; a entrada principal é `Main.hx`. Para entrada de teclado, `data-stdin` aceita quebras representadas por `\n`. O inicial **não** atinge a meta; a solução deve terminar com código zero e atingi-la. Não use hora, sorte sem semente, endereço de objetos nem ordem implícita de chaves. Nunca mude uma aula correta para acomodar o editor.
- `div.exercise` e `div.mc`: exercícios curtos com retorno textual. No resumo, peça à pessoa que explique o conceito com as próprias palavras.

## Revisão e privacidade

Use só identidades fictícias nos exemplos, como `ana@notebook`, `/home/ana`, `loja.test`, `192.0.2.10` e `America/Sao_Paulo`. Nunca cole ambiente completo, histórico de terminal ou dados de acesso. Teste localmente; verifique tanto os arquivos quanto os patches do histórico. A identidade pública de autoria nos cabeçalhos de commit não se escreve nas páginas. Limitações do editor vão a `simulador.html` e ao registro de pendências, não se disseminam pelas aulas.
