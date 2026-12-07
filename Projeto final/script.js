const botaoTema = document.querySelector('#tema');
botaoTema.addEventListener('click', () => {
  const temaClaro = document.body.classList.toggle('claro');
  botaoTema.setAttribute('aria-pressed', String(temaClaro));
  botaoTema.textContent = temaClaro ? 'Ativar tema escuro' : 'Ativar tema claro';
});
