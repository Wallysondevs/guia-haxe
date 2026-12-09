# Laboratório de referência

Verificado em 09/12/2026. As ferramentas de Haxe ficam numa instalação de usuário dentro de `~/guia-haxe-lab`. Node, Python, g++ e bubblewrap já estavam disponíveis e não foram alterados. Nenhuma execução de exemplo é feita no notebook. Para reproduzir um exemplo didático, use o lançador isolado: ele enxerga a fonte da amostra, a biblioteca padrão e as ferramentas; não enxerga o diretório pessoal da máquina. O programa trabalha em `/home/ana`, sem rede externa, com hostname `notebook` e fuso `America/Sao_Paulo`.

| Componente | Versão observada | Evidência |
|---|---|---|
| Haxe | 4.3.7 | `haxe --version`; pacote Linux x86-64 oficial |
| haxelib | 4.1.1 | `haxelib version` |
| Neko | 2.4.1 | `neko -version` e execução de bytecode |
| HashLink (VM) | 1.16.0 | `hl --version`; fontes tag `1.16`, revisão `c3f2a1563cf7aa9f4076b0808a7eaf40e18e8f14` |
| hxcpp | 4.3.2 | `haxelib list` e executável de exemplo |
| g++ | 15.2.0 | `g++ -dumpfullversion` |
| Node | 24.21.0 | `node --version` |
| Python | 3.14.4 | `python3 --version` |
| bubblewrap | 0.13.2 | `bwrap --version` |
| utest | 1.13.2 | Uma asserção real: um sucesso, zero falhas. O compilador também emitiu um aviso de sintaxe obsoleta dentro da dependência. |
| Chrome for Testing headless | 143.0.7499.192 | Binário separado no laboratório, sem instalação no sistema |
| puppeteer-core | 24.35.0 | Controla os testes de navegação |

## Verificação dos alvos

A amostra real tinha `trace("Ola, Haxe!");` na terceira linha de `Main.hx`. Estes testes foram feitos a partir do mesmo arquivo e na mesma identidade fictícia. Cada compilação e execução terminou com código zero.

| Alvo | Comando no ambiente da aula | Saída observada |
|---|---|---|
| eval | `haxe -main Main --interp` | `Main.hx:3: Ola, Haxe!` |
| JavaScript | `haxe -main Main --js out.js`, depois `node out.js` | `Main.hx:3: Ola, Haxe!` |
| Python | `haxe -main Main --python out.py`, depois `python3 out.py` | `Ola, Haxe!` |
| Neko | `haxe -main Main --neko out.n`, depois `neko out.n` | `Main.hx:3: Ola, Haxe!` |
| HashLink | `haxe -main Main --hl out.hl`, depois `hl out.hl` | `Main.hx:3: Ola, Haxe!` |
| C++ | `haxe -main Main --cpp out`, depois `out/Main` | `Main.hx:3: Ola, Haxe!` |

A marca do arquivo e da linha vem de `trace`; aqui o alvo Python não a imprimiu. Não copie uma transcrição de uma coluna para outra. A VM HashLink foi compilada com o alvo `hl` e dois trabalhos de baixa prioridade. O ensaio não inclui os módulos multimídia opcionais.

## Repetir os testes

Na pasta do guia, com o laboratório acima pronto:

```sh
node --test tools/testes/fundacao.test.js
node tools/testar-missoes.js --nativo index.html
node tools/testar-navegador.js index.html
node tools/testar-navegador.js --celular index.html
```

O primeiro comando inclui casos sintéticos de missão, comparação de saídas, entrada padrão e erro real do compilador. O segundo verifica a página inicial construída; **ela não tem missões**. Não é o teste da campanha completa. `--todas` conta páginas ainda ausentes como pendência. Os dois últimos abrem um servidor estático em porta efêmera de loopback; navegador, servidor e perfil descartável ficam em um namespace externo isolado de rede e do diretório pessoal. A distribuição não permitiu iniciar o sandbox interno do Chromium baixado pelo usuário: o teste do guia só permite a alternativa dentro do isolamento externo, nunca um navegador desprotegido no host. O monitor de rede rejeita recursos externos.

Para rodar outro exemplo, grave `Main.hx` numa subpasta do laboratório, por exemplo `~/guia-haxe-lab/minha-amostra`. Execute `python3 tools/lab-isolado.py ~/guia-haxe-lab/minha-amostra haxe -main Main --interp`. O diretório original é montado somente para leitura e copiado para uma área efêmera da aula. O comando roda a partir dessa cópia, mantendo a fonte original intacta.

## Proveniência

Os pacotes de [Haxe 4.3.7](https://github.com/HaxeFoundation/haxe/releases/tag/4.3.7) e [Neko 2.4.1](https://github.com/HaxeFoundation/neko/releases/tag/v2-4-1) vieram dos lançamentos oficiais por HTTPS. SHA-256 medido nos arquivos baixados: Haxe `a156b3d039daa572f1f9329870ee753e3c39b7514fe8c818069323579659acca`; Neko `109fa2f68065b79148cff80aabdf22957b48011b8fa9ad404c2196e20d6ac32f`. São impressões locais, não assinaturas. [HashLink 1.16](https://github.com/HaxeFoundation/hashlink/tree/1.16) foi compilado sem instalação global.
