# Portfólio de Rafael Lafene

Projeto para Desenvolvimento de Interfaces: portfólio com formação, experiências, projetos e contato.

## Como executar

Mantenha os arquivos juntos e abra `index.html` no navegador com acesso à internet. Bootstrap e Vue são carregados por CDN; sem eles a grade e a busca não funcionarão como esperado. Os links externos também exigem conexão.

## Desenvolvimento e decisões

O site parte do portfólio anterior. `prototipo.svg` é um wireframe reconstruído para documentar esta versão, não um protótipo original anterior ao primeiro site. A página usa HTML semântico, CSS próprio, Bootstrap, JavaScript e Vue.

Na seção de projetos, a grade do Bootstrap usa `row`, `row-cols-1`, `row-cols-md-2`, `row-cols-lg-3` e `g-3`, com uma coluna abaixo de 768 px, duas a partir de 768 px e três a partir de 992 px. O CSS próprio mantém a identidade visual e adapta outras partes da página.

O Vue associa o campo de busca ao estado com `v-model`; uma propriedade computada filtra os objetos de projetos por título, tecnologia e descrição, sem diferenciar maiúsculas ou acentos. `v-for` cria os cartões e a contagem usa o tamanho da lista filtrada. O botão de tema continua usando JavaScript puro, evento de clique e alteração direta do DOM.

Há idioma declarado, navegação semântica, link para pular ao conteúdo, foco visível e respeito à preferência de movimento reduzido. São recomendados testes com teclado, leitor de tela e contraste.

## Testes desta versão

| Teste | Resultado esperado | Situação |
| --- | --- | --- |
| Abrir com internet | 3 projetos | Pendente de confirmação visual |
| Buscar Python | 1 projeto | Pendente de confirmação visual |
| Buscar dados | 2 projetos | Pendente de confirmação visual |
| Buscar termo inexistente e limpar | 0 e depois 3 projetos | Pendente de confirmação visual |
| Alternar tema | Cores e texto mudam | Pendente de confirmação visual |
| Telas 360, 800 e 1024 px | 1, 2 e 3 colunas de projetos | Pendente de confirmação visual |

Os testes anteriores foram feitos na versão com JavaScript puro; precisam ser repetidos nesta versão com Vue e Bootstrap.
