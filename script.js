const inicio = new Date("2022-07-12"); // CAMBIA ESTA FECHA
const contador = document.getElementById("contador");

function actualizar() {
  const ahora = new Date();
  const diff = ahora - inicio;

  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diff / (1000 * 60)) % 60);

  contador.textContent = `${dias} days, ${horas} hours and ${minutos} minutes 💖`;
}

setInterval(actualizar, 1000);
actualizar();
function aceptar() {
  document.getElementById("secret").style.display = "block";
}

