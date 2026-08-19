const botao = document.getElementById('meuBotao');
const titulo = document.getElementById('titulo');

botao.addEventListener('click', () => {
  titulo.innerText = 'Código executado com sucesso! 🎉';
  titulo.style.color = '#28a745';
});