const chat = document.getElementById('chat');
const formulario = document.getElementById('formulario');
const entrada = document.getElementById('entrada');

formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  const texto = entrada.value.trim();
  if (!texto) return;

  agregarBurbuja(texto, 'usuario');
  entrada.value = '';

  setTimeout(() => {
    agregarBurbuja('Recibido: ' + texto, '');
  }, 600);
});

function agregarBurbuja(texto, clase) {
  const div = document.createElement('div');
  div.className = 'burbuja' + (clase ? ' ' + clase : '');
  div.textContent = texto;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}
