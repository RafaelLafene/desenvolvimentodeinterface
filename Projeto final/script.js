const botaoTema = document.querySelector('#tema');
botaoTema.addEventListener('click', () => {
  const temaClaro = document.body.classList.toggle('claro');
  botaoTema.setAttribute('aria-pressed', String(temaClaro));
  botaoTema.textContent = temaClaro ? 'Ativar tema escuro' : 'Ativar tema claro';
});

const busca = document.querySelector('#busca');
const projetos = document.querySelectorAll('#lista-projetos article');
const resultadoBusca = document.querySelector('#resultado-busca');

function normalizar(texto) {
  return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function atualizarProjetos() {
  const termo = normalizar(busca.value.trim());
  let encontrados = 0;
  projetos.forEach((projeto) => {
    const corresponde = normalizar(projeto.textContent).includes(termo);
    projeto.hidden = !corresponde;
    if (corresponde) encontrados++;
  });
  resultadoBusca.textContent = encontrados === 1
    ? '1 projeto encontrado.'
    : `${encontrados} projetos encontrados.`;
}

busca.addEventListener('input', atualizarProjetos);
