# Currículo do Guia Haxe

Mapa da Fundação: 130 entradas (a abertura está incluída). Os nomes a seguir são os arquivos previstos, não uma lista de aulas já escritas. A fonte da navegação é `NIVEIS`, em `assets/site.js`.

## Nível 1 · Primeiros passos (45)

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
43. Converter valores com Std — `conversoes.html`
44. Representar ausência com null — `null.html`
45. Quando usar Null<T> — `null-t.html`

## Nível 2 · Organizar programas (35)

### Objetos

46. Modelar objetos com classes — `classes.html`
47. Inicializar objetos no construtor new — `construtores.html`
48. Definir métodos de instância — `metodos.html`
49. A instância atual: this — `this.html`
50. Membros de classe com static — `static.html`
51. Controlar o acesso com public e private — `visibilidade.html`
52. Estender uma classe com extends — `heranca.html`
53. Redefinir um método com override — `override.html`
54. Declarar e implementar interfaces — `interfaces.html`
55. Propriedades e acesso get/set — `propriedades.html`
56. Identidade e igualdade de objetos — `identidade.html`

### Tipos compostos

57. Modelar alternativas com enum — `enum.html`
58. Extrair dados com casamento de padrões — `padroes.html`
59. Restringir um padrão com uma guarda — `guardas.html`
60. Criar estruturas anônimas — `estruturas.html`
61. Dar um nome a um tipo com typedef — `typedef.html`
62. Escrever tipos genéricos — `generics.html`
63. Limitar parâmetros de tipo — `restricoes.html`
64. Entender a unificação de tipos — `unificacao.html`

### Funções como dados

65. Criar funções anônimas — `funcoes-anonimas.html`
66. Usar a sintaxe de seta — `setas.html`
67. Capturar variáveis com closures — `closures.html`
68. Construir um iterador — `iteradores.html`
69. Produzir arrays por compreensão — `compreensoes.html`
70. Trabalhar com a classe Lambda — `lambda.html`
71. Ordenar com uma função de comparação — `ordenacao.html`

### Organização e tratamento de erros

72. Lançar e tratar exceções — `excecoes.html`
73. Quando usar Dynamic — `dynamic.html`
74. Transportar valores com Any — `any.html`
75. Converter tipos com cast — `cast.html`
76. Separar arquivos em pacotes — `pacotes.html`
77. Organizar tipos em módulos — `modulos.html`
78. Trazer nomes com import — `import.html`
79. Adicionar extensões estáticas com using — `using.html`
80. Gerenciar bibliotecas com haxelib — `haxelib.html`

## Nível 3 · Aprofundamento (33)

### Modelagem e compilação

81. Construir um tipo abstract — `abstracts.html`
82. Conversões em abstracts — `conversoes-abstract.html`
83. Declarar um enum abstract — `enum-abstract.html`
84. Anotar código com metadados @: — `metadados.html`
85. Compilação condicional com #if — `condicional.html`
86. Expandir expressões com inline — `inline.html`
87. Primeira macro de expressão — `macros.html`
88. Construir expressões por reificação — `reificacao.html`
89. Verificar null safety — `null-safety.html`
90. Eliminação de código não utilizado — `eliminacao.html`

### Alvos e interoperabilidade

91. Gerar JavaScript e executar no Node — `alvo-js.html`
92. Gerar um programa Python — `alvo-python.html`
93. Gerar bytecode para HashLink — `alvo-hashlink.html`
94. Gerar C++ com hxcpp — `alvo-cpp.html`
95. Gerar bytecode para Neko — `alvo-neko.html`
96. Descrever bibliotecas externas com extern — `externs.html`
97. Manipular o DOM com js.html — `dom.html`

### Biblioteca padrão

98. Ler e escrever com sys.io.File — `arquivos.html`
99. Consultar caminhos com sys.FileSystem — `sistema-arquivos.html`
100. Receber argumentos com Sys.args — `args.html`
101. Ler a entrada padrão — `entrada.html`
102. Trabalhar com Date — `date.html`
103. Calcular com Math — `math.html`
104. Encontrar padrões com EReg — `ereg.html`
105. Ler e gerar dados com haxe.Json — `json.html`
106. Serializar com haxe.Serializer — `serializer.html`
107. Restaurar dados com haxe.Unserializer — `desserializacao.html`
108. Escolher coleções de haxe.ds — `colecoes-ds.html`
109. Montar texto com StringBuf — `stringbuf.html`
110. Manipular bytes com haxe.io.Bytes — `bytes.html`
111. Testar com utest — `testes-utest.html`
112. Usar operadores de bits — `bits.html`
113. Haxe 5: o que vem aí — `haxe5.html`

## Projetos · Do esboço ao programa (6)

### Oficinas

114. Conversor de medidas: de uma regra a várias unidades — `projeto-conversor.html`
115. Jogo de adivinhação: da tentativa ao placar — `projeto-adivinhacao.html`
116. Lista de tarefas: da memória ao arquivo — `projeto-tarefas.html`
117. Caixa de loja: de um item ao recibo — `projeto-caixa.html`
118. Jogo de coleta: do desenho ao laço de animação — `projeto-canvas.html`
119. Ferramenta de terminal: do argumento a vários alvos — `projeto-cli.html`

## Referência · Consulta rápida (11)

### Consultar

120. Palavras-chave — `ref-palavras.html`
121. Operadores e precedência — `ref-operadores.html`
122. Tipos e compatibilidade — `ref-tipos.html`
123. Opções usadas em arquivos .hxml — `ref-hxml.html`
124. Opções da linha de comando — `ref-cli.html`
125. Mensagens frequentes do compilador — `ref-erros.html`
126. Metadados frequentes — `ref-metadados.html`
127. Matriz de alvos testados — `ref-alvos.html`
128. Índice da biblioteca padrão — `ref-stdlib.html`
129. Glossário — `glossario.html`
130. O editor: capacidades e diferenças — `simulador.html`
