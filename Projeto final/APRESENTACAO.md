# Roteiro de apresentação (até 3 minutos)

Meu projeto é um portfólio pessoal. A proposta é reunir minha formação, experiências, competências, projetos e formas de contato em uma página fácil de navegar.

Parti do portfólio que já possuía. Para planejar esta versão, organizei um wireframe com menu, apresentação, experiência, projetos, formação e contato. O wireframe incluído foi reconstruído para documentar esta nova versão; não foi o protótipo original.

Na interface escolhi fundo escuro e verde de destaque, preservando a identidade do portfólio anterior. Os títulos criam hierarquia e os cartões agrupam informações. O menu leva diretamente às seções, e os botões facilitam o acesso aos projetos e ao contato.

Usei HTML semântico: `header` e `nav` para o cabeçalho e navegação, `main` para o conteúdo principal, `section` para as áreas e `article` para os cartões. O CSS usa Grid para organizar os cartões e uma media query para colocá-los em uma coluna em telas menores. O tamanho do título também se adapta à tela com `clamp`.

Em acessibilidade, incluí idioma da página, um link para pular ao conteúdo, foco visível para navegação por teclado e uma opção para reduzir movimento. Também há um botão para alternar entre tema claro e escuro.

Essa interação usa JavaScript. Quando o botão recebe um clique, o código alterna a classe `claro` no corpo da página. O CSS muda as cores, e o JavaScript atualiza o texto do botão e seu estado acessível. Assim, demonstro evento e manipulação do DOM. Obrigado.

## Perguntas para estudar

**O que é DOM?** É a representação da página que o JavaScript pode consultar e modificar. Neste projeto, altero a classe do `body` e atributos e texto do botão.

**Como funciona o evento?** `addEventListener('click', ...)` registra uma função que é executada quando o botão é acionado.

**O que faz `classList.toggle`?** Adiciona a classe `claro` se ela não existir e a remove se existir. Retorna um valor booleano que indica se ela ficou ativa.

**Como o tema muda de cor?** A classe `claro` redefine variáveis CSS como `--bg` e `--text`, usadas pelos elementos da página.

**Como funciona a responsividade?** O Grid usa três colunas para projetos e duas para formação; a media query em 760 pixels passa ambas para uma coluna. O menu também se reorganiza.

**Por que usar tags semânticas?** Elas descrevem a função do conteúdo, ajudando na organização e na interpretação por tecnologias assistivas.

**Como foi feito o protótipo?** É um wireframe em SVG que representa os blocos desta versão. Foi reconstruído como planejamento/documentação da nova versão, depois da existência do portfólio original.

**Quais melhorias ainda são possíveis?** Testar contraste, navegação por teclado e leitor de tela com usuários, além de verificar os links e dados pessoais antes da entrega.
