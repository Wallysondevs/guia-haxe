# Fontes e ferramentas

O curso ensina **Haxe 4.3.7**, lançado em 09/05/2025. A [página da versão](https://haxe.org/download/version/4.3.7/) identifica o pacote e suas notas; a [lista oficial](https://haxe.org/download/list/) distingue lançamentos estáveis e prévias. Haxe 5 fica restrito à página de perspectiva. A edição do curso não muda automaticamente se uma versão posterior sair.

| Pergunta | Fonte primária | Como usar |
|---|---|---|
| O que significa uma construção? | [Manual do Haxe](https://haxe.org/manual/introduction.html) | Localize a regra; compare com um exemplo mínimo no laboratório. |
| Que argumentos uma API recebe? | [API da versão 4.3.7](https://api.haxe.org/v/4.3.7/) | Confira alvo e assinatura; não suponha que toda API existe no navegador. |
| Como registrar um projeto ou instalar uma biblioteca? | [Documentação do haxelib](https://lib.haxe.org/documentation/) | No laboratório, mantenha o repositório de bibliotecas isolado. |
| Como funcionam os alvos? | [Detalhes por plataforma](https://haxe.org/manual/target-details.html), [Neko](https://nekovm.org/), [HashLink](https://hashlink.haxe.org/), [hxcpp](https://github.com/HaxeFoundation/hxcpp) | Verifique geração **e** execução no runtime do alvo. |
| Como se escreve um teste? | [utest](https://github.com/haxe-utest/utest) | Faça uma asserção observável e confira o relatório real. |
| O que sabemos sobre o motor? | [Fontes do compilador](https://github.com/HaxeFoundation/haxe/tree/4.3.7), [js_of_ocaml e wasm_of_ocaml](https://github.com/ocsigen/js_of_ocaml), [hscript](https://github.com/HaxeFoundation/hscript) | São insumos do plano. Nenhum é prova de que o compilador completo já roda neste site. |

A adaptação visual e editorial parte do Guia Kotlin, revisão `cc61fd2`: níveis e grupos, busca, tema, exercícios, tabelas responsivas, anatomia e modelo de teste em navegador. Não importamos aulas, terminais ou diagnósticos de outra linguagem. Para as versões **efetivamente executadas**, consulte [LABORATORIO.md](LABORATORIO.md).
