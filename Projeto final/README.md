# Portfólio de Rafael Lafene

Projeto para a disciplina de Desenvolvimento de Interfaces. Apresenta formação, experiências, projetos, competências e contato em uma página navegável.

## Como abrir

Mantenha os arquivos juntos e abra `index.html` no navegador. O botão no menu alterna entre temas claro e escuro; não depende de internet. Links externos precisam de conexão.

## Etapas e decisões

O projeto parte do portfólio existente de Rafael. O arquivo `prototipo.svg` é um **wireframe reconstruído para esta versão**, feito para planejar e documentar a organização; não é evidência de um protótipo feito antes do site original. A interface foi desenvolvida com HTML semântico, CSS e JavaScript separados.

O menu e os links internos facilitam a navegação; cartões agrupam projetos e formação. O verde destaca ações, enquanto títulos e espaçamento organizam a leitura. Grid distribui os cartões; uma media query os empilha em telas menores. O botão de tema usa um evento de clique e altera uma classe no DOM, atualizando também seu texto e estado acessível.

Para acessibilidade, há idioma declarado, hierarquia de títulos, navegação semântica, link para pular ao conteúdo, foco visível e respeito à preferência de movimento reduzido. É recomendável testar com teclado, leitor de tela e diferentes tamanhos de tela; esses recursos não garantem acessibilidade completa.

## Arquivos

- `index.html`: conteúdo e estrutura.
- `style.css`: aparência, temas e responsividade.
- `script.js`: botão de tema e busca de projetos.
- `prototipo.svg`: wireframe da página.

## Busca e responsividade

A busca filtra os cartões pelo texto do projeto, sem diferenciar maiúsculas ou acentos. O evento `input` chama uma função que altera `hidden` e atualiza a contagem com `textContent`. A grade mostra uma coluna até 760 px, duas entre 761 e 991 px e três a partir de 992 px; a formação mantém duas colunas em telas maiores.

## Testes realizados

| Ação | Resultado esperado | Resultado observado |
| --- | --- | --- |
| Abrir a página | 3 projetos | Conforme esperado |
| Buscar Python | 1 projeto | Conforme esperado |
| Buscar dados | 2 projetos | Conforme esperado |
| Buscar termo inexistente | 0 projetos | Conforme esperado |
| Limpar a busca | 3 projetos | Conforme esperado |
| Alternar tema | Cores e texto do botão mudam | Conforme esperado |
| Ver em 360, 800 e 1024 px | 1, 2 e 3 colunas de projetos, respectivamente | Conforme esperado |

Resultados confirmados por Rafael após testar o site. Uma captura em tela estreita pode ser acrescentada para ilustrar a responsividade.
