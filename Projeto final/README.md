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
- `script.js`: interação do botão de tema.
- `prototipo.svg`: wireframe da página.
- `APRESENTACAO.md`: roteiro e estudo para a arguição.
