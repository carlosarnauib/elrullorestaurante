// Menú lateral 
const botonMenu = document.getElementById("menu-btn");
const menu = document.getElementById("menu");
const fondoMenu = document.getElementById("menu-fondo");

// Abre (true) o cierra (false) el menú
function abrirCerrarMenu(abrir) {
  menu.classList.toggle("abierto", abrir);
  fondoMenu.classList.toggle("abierto", abrir);
  botonMenu.setAttribute("aria-expanded", abrir);
  botonMenu.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
}

// Clic en las 3 líneas: alterna abierto/cerrado
botonMenu.addEventListener("click", function () {
  abrirCerrarMenu(!menu.classList.contains("abierto"));
});

// Clic en el fondo oscuro: cierra
fondoMenu.addEventListener("click", function () {
  abrirCerrarMenu(false);
});

// Clic en un enlace del menú: cierra (útil con los enlaces #reservas y #contacto)
menu.querySelectorAll("a").forEach(function (enlace) {
  enlace.addEventListener("click", function () {
    abrirCerrarMenu(false);
  });
});

// Tecla Escape: cierra
document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    abrirCerrarMenu(false);
  }
});