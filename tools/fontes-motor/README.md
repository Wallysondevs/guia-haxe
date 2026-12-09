# Fontes correspondentes do compilador do editor

O arquivo executado pela interface é um **port do compilador Haxe 4.3.7 para um Worker JavaScript**, feito com js_of_ocaml. Não é o binário Linux rodando no navegador. A entrada, o sistema de arquivos, as bibliotecas que dependem do sistema e a saída precisaram de adaptadores. A sintaxe, a tipagem e o gerador JavaScript são os do [compilador oficial, tag 4.3.7](https://github.com/HaxeFoundation/haxe/tree/4.3.7), revisão `e0b355c6be312c1b17382603f018cf52522ec651`.

## O que há nesta pasta

- `haxe-4.3.7-fontes.tar.gz`: fontes **originais, sem as adaptações**, do compilador, das bibliotecas dele e da std usadas para construir esta versão. Inclui os arquivos Dune, o pré-gerador, JSONs de configuração e a licença original. Não contém repositório Git, instaladores de distribuição nem material de implantação.
- `navegador.patch`: toda a diferença no compilador OCaml e nas bibliotecas da tag. Bloqueia recursos nativos indisponíveis; o arquivo principal chama o fluxo oficial de compilação com argumentos fixos e arquivos em memória. Não substitui parser, tipador ou gerador.
- `Sys.hx`: complemento explícito da std para **o alvo JS deste editor**. Entrada/saída de texto só na caixa atual, argumentos vazios e nenhuma chamada a processo, disco do aluno ou ambiente do sistema.
- `primitivas.js`: ligações do host para caminhos virtuais, tempo de compilação, SHA-1 de arquivos do compilador e valores básicos usados para inicializar bibliotecas. Primitivas nativas não fornecidas falham; não simulamos uma biblioteca PCRE2 nem TLS no navegador.
- `entrada.js`, `saida.js`: envelope de uma compilação. `reconstruir.py`: aplicação do patch, build OCaml, compilação separada, ligação, inclusão da std, remoção de caminhos da máquina e geração de JS.
- `ferramentas.json`: versões exatas, URLs dos pacotes oficiais e checksums do ambiente opam utilizado. Inclui as dependências de compilação que não são carregadas pelo estudante. As licenças das bibliotecas incorporadas estão em `licencas/`; o compilador Haxe é GPL-2.0-ou-posterior; sua std, MIT; demais componentes conservam os termos de origem.

## Reconstrução verificável

Para **usar** o editor basta servir o guia como site estático. Estes passos são só para quem vai reconstruir a ferramenta. Prepare um ambiente **local e isolado**, com Git, Python 3, GNU make, OCaml 4.14.2 e os pacotes nas versões de `ferramentas.json`. O build confirmado usou opam 2.5.2, Dune 3.25.0, js_of_ocaml-compiler 5.9.1, Camlp5 8.03.04, sedlex 3.4, extlib, xml-light, ptmap, sha e integers. Os módulos de C ligados a rede, TLS e compactação do **host compilador** não são exigidos na execução do port. Nunca instale nada para simplesmente abrir uma aula.

Na raiz de uma cópia do guia, crie duas pastas de trabalho novas, sem reutilizar uma árvore que esteja sendo editada:

```sh
mkdir ensaio-motor
tar -xzf tools/fontes-motor/haxe-4.3.7-fontes.tar.gz -C ensaio-motor
python3 tools/fontes-motor/reconstruir.py ensaio-motor/haxe-4.3.7 ensaio-motor/artefatos
sha256sum ensaio-motor/artefatos/compilador.js assets/motor/compilador.js
```

Para também conferir a versão de transporte estático (mesmo JS, bytes comprimidos), use:

```sh
gzip -nc -6 ensaio-motor/artefatos/compilador.js > ensaio-motor/artefatos/compilador.js.gz
cmp ensaio-motor/artefatos/compilador.js.gz assets/motor/compilador.js.gz
```

O script **não** baixa pacotes, não altera a instalação nativa do Haxe e recusa uma pasta de saída já ocupada. A instalação opam escolhida deve estar no PATH. A reconstrução a partir do arquivo de fontes, em outra árvore limpa, produziu o mesmo SHA-256 do pacote usado nos testes: `e9a0457618d143e849315aa19a28827bbadda2988a8e2571e3e0760debbdbfd4`. A std inclui 2.626 arquivos Haxe no sistema virtual, inclusive o complemento do guia.

Para investigar a cadeia consulte a [compilação separada do js_of_ocaml 5.9.1](https://ocsigen.org/js_of_ocaml/5.9.1/manual/separate-compilation). Mantivemos unidades OCaml separadas e reduzimos o aninhamento do JavaScript gerado; a primeira variante monolítica compilava no laboratório mas não carregava nos Workers do Chromium padrão. O site usa a versão que passou no navegador, não a que apenas gerou um arquivo.
