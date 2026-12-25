# Guia Haxe

Guia em português do Brasil para quem nunca programou, ensinando **Haxe 4.3.7**. São **132 entradas**: 46 no Nível 1 (contando a abertura), 35 no Nível 2, 34 no Nível 3, 6 projetos e 11 páginas de referência.

## O que tem em cada aula

- Explicação passo a passo, com a anatomia de cada parte do código.
- Saídas de terminal e mensagens de erro reais, tiradas do Haxe 4.3.7 no laboratório (eval, JavaScript, Python, Neko, HashLink e C++).
- Caixas "Experimente" com missões: o editor roda o **compilador oficial do Haxe 4.3.7 compilado para JavaScript**, dentro do próprio navegador. Não há servidor de compilação e o código digitado não sai da página. As diferenças em relação ao Haxe instalado no computador estão em [simulador.html](simulador.html).
- Erros comuns, exercícios e resumo.

## Abrir na sua máquina

Entre na pasta que contém `index.html` e rode:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Depois abra `http://127.0.0.1:8000/`. Não é preciso construir o site nem instalar pacotes.

## Documentos do projeto

- [Currículo completo](CURRICULO.md)
- [Como escrever uma aula](CONTRIBUINDO.md) e [fontes e versões](RECURSOS.md)
- [Laboratório e verificação](LABORATORIO.md)
- [Motor do editor](MOTOR.md): como o compilador roda no navegador, com [fonte, patch e receita de reconstrução](tools/fontes-motor/README.md)

O menu, a pesquisa, os exercícios e o estilo foram adaptados do Guia Kotlin, do mesmo autor.
