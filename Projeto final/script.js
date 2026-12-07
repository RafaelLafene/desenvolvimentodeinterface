const botaoTema = document.querySelector('#tema');
botaoTema.addEventListener('click', () => {
  const temaClaro = document.body.classList.toggle('claro');
  botaoTema.setAttribute('aria-pressed', String(temaClaro));
  botaoTema.textContent = temaClaro ? 'Ativar tema escuro' : 'Ativar tema claro';
});

function normalizar(texto) {
  return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

Vue.createApp({
  data() {
    return {
      busca: '',
      projetos: [
        { id: 1, tecnologia: 'PYTHON', titulo: 'Projetos em Python', descricao: 'Exercícios de lógica, programação orientada a objetos e manipulação de dados.', link: 'https://github.com/RafaelLafene/Projetos-python' },
        { id: 2, tecnologia: 'SQL · MODELAGEM', titulo: 'Banco de dados', descricao: 'Modelos conceitual e lógico e implementação SQL para estruturar dados.', link: 'https://github.com/RafaelLafene/Projetos-banco-de-dados-SQL' },
        { id: 3, tecnologia: 'HTML · CSS', titulo: 'Projetos web', descricao: 'Páginas e experimentos para praticar estrutura, conteúdo e interfaces web.', link: 'https://github.com/RafaelLafene/Projetos-site-' }
      ]
    };
  },
  computed: {
    projetosVisiveis() {
      const termo = normalizar(this.busca.trim());
      return this.projetos.filter((projeto) =>
        normalizar(`${projeto.titulo} ${projeto.tecnologia} ${projeto.descricao}`).includes(termo)
      );
    }
  }
}).mount('#projetos');
