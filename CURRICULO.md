# Currículo do Guia Haxe

Percurso aprovado: 132 entradas (a abertura está incluída). Os nomes a seguir são os arquivos previstos, não uma lista de aulas já escritas. A fonte da navegação é `NIVEIS`, em `assets/site.js`.

## Nível 1 · Primeiros passos (46)

### Seu primeiro programa

1. Início: como estudar com o guia — `index.html`
2. O que é Haxe? — `introducao.html`
3. Instalar e verificar o Haxe — `instalar.html`
4. O primeiro programa: Main.hx — `primeiro-programa.html`
5. Executar com --interp — `interpretador.html`
6. Guardar opções em um arquivo .hxml — `hxml.html`
7. Mostrar valores com trace — `trace.html`
8. Escrever no terminal com Sys.println — `sys-println.html`
9. Comentar o código — `comentarios.html`

### Valores e tipos

10. Declarar variáveis com var — `var.html`
11. Fixar uma referência com final — `final.html`
12. Números inteiros: Int — `int.html`
13. Números decimais: Float — `float.html`
14. Verdadeiro e falso: Bool — `bool.html`
15. Texto: String — `string.html`
16. Como o compilador infere tipos — `inferencia.html`
17. Combinar texto e valores com interpolação — `interpolacao.html`

### Operações

18. Operadores aritméticos — `aritmetica.html`
19. Comparar valores — `comparacao.html`
20. Combinar condições lógicas — `logica.html`
21. Operadores de atribuição — `atribuicao.html`
22. Incremento e decremento — `incremento.html`
23. Precedência e parênteses — `precedencia.html`

### Escolhas e repetições

24. Escolher caminhos com if e else — `if-else.html`
25. O operador condicional ternário — `ternario.html`
26. Selecionar um caso com switch — `switch.html`
27. Repetir com while — `while.html`
28. Executar antes de testar com do-while — `do-while.html`
29. Construir intervalos com ... — `intervalos.html`
30. Percorrer elementos com for — `for.html`
31. Sair de um laço com break — `break.html`
32. Pular uma iteração com continue — `continue.html`

### Funções e coleções

33. Declarar e chamar funções — `funcoes.html`
34. Passar argumentos a parâmetros — `parametros.html`
35. Parâmetros opcionais — `parametros-opcionais.html`
36. Valores padrão dos parâmetros — `valores-padrao.html`
37. Devolver um resultado com return — `retorno.html`
38. Escopo de variáveis — `escopo.html`
39. Guardar uma sequência em Array — `array.html`
40. Adicionar, remover e procurar itens em Array — `array-metodos.html`
41. Associar chaves a valores com Map — `map.html`
42. Procurar e recortar texto com métodos de String — `metodos-string.html`
43. Tratar espaços e prefixos com StringTools — `stringtools.html`
44. Converter valores com Std — `conversoes.html`
45. Representar ausência com null — `null.html`
46. Quando usar Null<T> — `null-t.html`

## Nível 2 · Organizar programas (35)

### Objetos

47. Modelar objetos com classes — `classes.html`
48. Inicializar objetos no construtor new — `construtores.html`
49. Definir métodos de instância — `metodos.html`
50. A instância atual: this — `this.html`
51. Membros de classe com static — `static.html`
52. Controlar o acesso com public e private — `visibilidade.html`
53. Estender uma classe com extends — `heranca.html`
54. Redefinir um método com override — `override.html`
55. Declarar e implementar interfaces — `interfaces.html`
56. Propriedades e acesso get/set — `propriedades.html`
57. Identidade e igualdade de objetos — `identidade.html`

### Tipos compostos

58. Modelar alternativas com enum — `enum.html`
59. Extrair dados com casamento de padrões — `padroes.html`
60. Restringir um padrão com uma guarda — `guardas.html`
61. Criar estruturas anônimas — `estruturas.html`
62. Dar um nome a um tipo com typedef — `typedef.html`
63. Escrever tipos genéricos — `generics.html`
64. Limitar parâmetros de tipo — `restricoes.html`
65. Entender a unificação de tipos — `unificacao.html`

### Funções como dados

66. Criar funções anônimas — `funcoes-anonimas.html`
67. Usar a sintaxe de seta — `setas.html`
68. Capturar variáveis com closures — `closures.html`
69. Construir um iterador — `iteradores.html`
70. Produzir arrays por compreensão — `compreensoes.html`
71. Trabalhar com a classe Lambda — `lambda.html`
72. Ordenar com uma função de comparação — `ordenacao.html`

### Organização e tratamento de erros

73. Lançar e tratar exceções — `excecoes.html`
74. Quando usar Dynamic — `dynamic.html`
75. Transportar valores com Any — `any.html`
76. Converter tipos com cast — `cast.html`
77. Separar arquivos em pacotes — `pacotes.html`
78. Organizar tipos em módulos — `modulos.html`
79. Trazer nomes com import — `import.html`
80. Adicionar extensões estáticas com using — `using.html`
81. Gerenciar bibliotecas com haxelib — `haxelib.html`

## Nível 3 · Aprofundamento (34)

### Modelagem e compilação

82. Construir um tipo abstract — `abstracts.html`
83. Conversões em abstracts — `conversoes-abstract.html`
84. Declarar um enum abstract — `enum-abstract.html`
85. Anotar código com metadados @: — `metadados.html`
86. Compilação condicional com #if — `condicional.html`
87. Expandir expressões com inline — `inline.html`
88. Primeira macro de expressão — `macros.html`
89. Construir expressões por reificação — `reificacao.html`
90. Verificar null safety — `null-safety.html`
91. Eliminação de código não utilizado — `eliminacao.html`

### Alvos e interoperabilidade

92. Gerar JavaScript e executar no Node — `alvo-js.html`
93. Gerar um programa Python — `alvo-python.html`
94. Gerar bytecode para HashLink — `alvo-hashlink.html`
95. Gerar C++ com hxcpp — `alvo-cpp.html`
96. Gerar bytecode para Neko — `alvo-neko.html`
97. Descrever bibliotecas externas com extern — `externs.html`
98. Manipular o DOM com js.html — `dom.html`

### Biblioteca padrão

99. Ler e escrever com sys.io.File — `arquivos.html`
100. Consultar caminhos com sys.FileSystem — `sistema-arquivos.html`
101. Receber argumentos com Sys.args — `args.html`
102. Ler a entrada padrão — `entrada.html`
103. Trabalhar com Date — `date.html`
104. Calcular com Math — `math.html`
105. Encontrar padrões com EReg — `ereg.html`
106. Ler e gerar dados com haxe.Json — `json.html`
107. Inspecionar campos e tipos com Reflect e Type — `reflect-type.html`
108. Serializar com haxe.Serializer — `serializer.html`
109. Restaurar dados com haxe.Unserializer — `desserializacao.html`
110. Escolher coleções de haxe.ds — `colecoes-ds.html`
111. Montar texto com StringBuf — `stringbuf.html`
112. Manipular bytes com haxe.io.Bytes — `bytes.html`
113. Testar com utest — `testes-utest.html`
114. Usar operadores de bits — `bits.html`
115. Haxe 5: o que vem aí — `haxe5.html`

## Projetos · Do esboço ao programa (6)

### Oficinas

116. Conversor de medidas: de uma regra a várias unidades — `projeto-conversor.html`
117. Jogo de adivinhação: da tentativa ao placar — `projeto-adivinhacao.html`
118. Lista de tarefas: da memória ao arquivo — `projeto-tarefas.html`
119. Caixa de loja: de um item ao recibo — `projeto-caixa.html`
120. Jogo de coleta: do desenho ao laço de animação — `projeto-canvas.html`
121. Ferramenta de terminal: do argumento a vários alvos — `projeto-cli.html`

## Referência · Consulta rápida (11)

### Consultar

122. Palavras-chave — `ref-palavras.html`
123. Operadores e precedência — `ref-operadores.html`
124. Tipos e compatibilidade — `ref-tipos.html`
125. Opções usadas em arquivos .hxml — `ref-hxml.html`
126. Opções da linha de comando — `ref-cli.html`
127. Mensagens frequentes do compilador — `ref-erros.html`
128. Metadados frequentes — `ref-metadados.html`
129. Matriz de alvos testados — `ref-alvos.html`
130. Índice da biblioteca padrão — `ref-stdlib.html`
131. Glossário — `glossario.html`
132. O editor: capacidades e diferenças — `simulador.html`
