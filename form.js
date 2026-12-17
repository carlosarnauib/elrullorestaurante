// Cogemos el formulario y el párrafo del mensaje

const formulario = document.getElementById("formReserva");
const mensaje = document.getElementById("mensaje");
const botonEnviar = formulario.querySelector("button[type='submit']");

// Evitamos reservar en fechas pasadas
const campoFecha = document.getElementById("fecha");
campoFecha.min = new Date().toISOString().split("T")[0];

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  // Feedback inmediato
  mensaje.textContent = "Enviando tu reserva, un momento...";
  botonEnviar.disabled = true;
  botonEnviar.textContent = "Enviando...";

  const datos = new FormData(formulario);

  fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Accept": "application/json" },
    body: datos
  })
    .then(function (respuesta) {
      return respuesta.json();
    })
    .then(function (resultado) {
      if (resultado.success) {
        mensaje.textContent = "¡Reserva enviada! Te confirmaremos lo antes posible.";
        formulario.reset();
      } else {
        console.log(resultado);
        mensaje.textContent = "Ha habido un error. Inténtalo de nuevo o llámanos.";
      }
    })
    .catch(function (error) {
      console.log(error);
      mensaje.textContent = "No se ha podido enviar. Revisa tu conexión.";
    })
    .finally(function () {
      botonEnviar.disabled = false;
      botonEnviar.textContent = "Enviar reserva";
    });
});
