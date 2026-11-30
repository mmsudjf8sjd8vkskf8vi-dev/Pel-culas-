const formulario = document.getElementById('formulario');
const entrada = document.getElementById('entrada');
const chat = document.getElementById('chat');

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();

  const texto = entrada.value.trim();
  if (texto === '') return;

  agregarMensaje(texto, 'usuario');
  entrada.value = '';
  entrada.focus();

  responder(texto);
});

function agregarMensaje(texto, tipo) {
  const burbuja = document.createElement('div');
  burbuja.className = 'burbuja' + (tipo === 'usuario' ? ' usuario' : '');
  burbuja.textContent = texto;
  chat.appendChild(burbuja);
  chat.scrollTop = chat.scrollHeight;
}

function responder(texto) {
  setTimeout(function () {
    agregarMensaje('Has escrito: ' + texto, 'bot');
  }, 400);
}
