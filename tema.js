// ---------- Modo oscuro / claro ----------
const raiz = document.documentElement;
const botonTema = document.getElementById("tema-toggle");

// Devuelve el tema que se está viendo ahora mismo
// function temaActual() {
  //if (raiz.dataset.tema) return raiz.dataset.tema;
  //return matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
//}

// Devuelve el tema que se está viendo ahora mismo (claro por defecto)
function temaActual() {
  return raiz.dataset.tema || "claro";
}

// Cambia el icono según el tema
function actualizarIcono() {
  botonTema.textContent = temaActual() === "oscuro" ? "☀️" : "🌙";
}

actualizarIcono();

botonTema.addEventListener("click", function () {
  const nuevo = temaActual() === "oscuro" ? "claro" : "oscuro";
  raiz.dataset.tema = nuevo;
  sessionStorage.setItem("tema", nuevo);
  actualizarIcono();
});