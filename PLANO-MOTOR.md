# Plano do editor “Experimente”

**Proposta da Fundação. Não há motor entregue nesta fase.** A fonte de verdade das aulas continua sendo o Haxe 4.3.7 real. O site final deve funcionar como arquivos estáticos, sem serviço de compilação, sem CDN e sem enviar o código do aluno a terceiros.

**Resultado posterior à Fundação:** a prova do compilador oficial passou no navegador, sem hscript. Veja [o relatório do motor](MOTOR.md), com cronologia, comandos, limites e medições. O plano aprovado abaixo fica preservado como registro.

## Primeira opção: compilador oficial no navegador

Após a aprovação, iniciar um relógio de **três horas** para a prova, registrando início, revisões e resultado. Não contar a Fundação nesse prazo.

1. **0–45 min: inventário e escolha.** Fixar as fontes do Haxe 4.3.7 e as versões das ferramentas OCaml. Identificar dependências nativas e acesso a arquivos da biblioteca padrão. Tentar obter o bytecode OCaml apropriado: a distribuição Linux, por si só, não é entrada suficiente para o compilador web. Comparar `wasm_of_ocaml` e `js_of_ocaml`; escolher a rota executável com base nas dependências encontradas.
2. **45–120 min: compilação mínima.** Em um Web Worker, carregar localmente o compilador e o mínimo da biblioteca padrão em um sistema de arquivos virtual. Receber arquivos de uma missão e compilar para **JavaScript**. Sem chamadas a processos ou à rede. Registrar o ponto exato se alguma ligação nativa impedir o avanço.
3. **120–180 min: prova ponta a ponta.** Em um browser novo e sem acesso externo, compilar duas entradas diferentes (sem respostas pré-gravadas), rejeitar uma inválida com diagnóstico do Haxe e executar o JS produzido em contexto descartável isolado da página do guia. O código do aluno não ganha acesso ao DOM do guia, ao armazenamento da página nem à rede. Um limite de tempo interrompe execuções demoradas. Medir tamanho transferido, tempo da primeira compilação e das seguintes; conferir desktop e celular simulado. Anotar o que não atende, inclusive diferenças da saída JS diante de `--interp`.

O critério de sucesso é a **demonstração em navegador**, não apenas um build no laboratório. Usar uma mensagem estruturada por execução (arquivos, entrada padrão, saída, diagnóstico, status e tempo), sem compartilhar estado entre alunos ou missões.

## Alternativa no fim da janela

Se a prova principal não funcionar no prazo, registrar o último erro, dependência, tentativa e tempo. Usar o **hscript oficial** compilado pelo Haxe para JS, também em um worker isolado. Ele interpreta **um subconjunto de expressões Haxe**: não substitui o verificador de tipos, todos os alvos, macros nem toda a biblioteca padrão. Não prometer suporte por suposição; testar cada construção. Não criar tradutor artesanal e não anunciar que a alternativa equivale ao compilador oficial.

## Aceite da etapa seguinte

- No laboratório, executar exemplos em `--interp`. Para páginas de outros alvos, verificar também no runtime correspondente.
- Para cada missão no editor e no laboratório, o inicial não atinge a meta e a solução atinge. Um teste sem motor disponível **não** pode contar como aprovado no editor.
- Registrar lacunas em `PEDIDOS.md`, com caso mínimo, resultado do lab, resultado do editor e decisão. Publicar a matriz legível ao estudante apenas em `simulador.html` quando essa página for escrita. Exemplo ilustrativo sempre traz aviso e documentação oficial.
- Manter os assets locais e incluir versão, origem, licenças e mensurações. Publicação, execução da Fase 2 e alterações de escopo exigem a decisão prevista.
