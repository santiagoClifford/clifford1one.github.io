// hace aparecer la pagina de proyecto
function abrirProyecto(id) {
  document.getElementById(id).showModal();
  history.pushState("proyecto", ""); // suma un paso, para que la flecha atrás tenga dónde volver

  // rainyDays empieza a correr recién al abrir su ficha
  if (id === "rainy") {
    // replace cambia la página del iframe sin sumar otro paso al historial
    marcoRainy.contentWindow.location.replace("rainyDays/index.html");
  }
}

// hace cerrar la pagina de proyecto
function cerrarProyecto(id) {
  document.getElementById(id).close();
}

// al cerrar la ficha de rainyDays, vacía el iframe para que pare la música
const marcoRainy = document.getElementById("marco-rainy");

document.getElementById("rainy").addEventListener("close", function () {
  marcoRainy.contentWindow.location.replace("about:blank");
});

// la flecha atrás del navegador cierra la ficha en vez de salir de la página
window.addEventListener("popstate", function () {
  const abierta = document.querySelector("dialog[open]");
  if (abierta) abierta.close();
});

// en pantallas táctiles no hay hover: cada 4 segundos se anima un proyecto al azar
const conAnimacion = document.querySelectorAll(".proyecto:has(.animacion)");

function animarUno() {
  const anterior = document.querySelector(".animado");
  if (anterior) anterior.classList.remove("animado");

  const alAzar = Math.floor(Math.random() * conAnimacion.length);
  conAnimacion[alAzar].classList.add("animado");
}

// no corre si la persona pidió menos movimiento en su celular
if (matchMedia("(hover: none) and (prefers-reduced-motion: no-preference)").matches) {
  setInterval(animarUno, 4000);
}

// si la ficha se cierra con la × o con Esc, borra el paso que se había sumado
document.querySelectorAll("dialog").forEach(function (ficha) {
  ficha.addEventListener("close", function () {
    if (history.state === "proyecto") history.back();
  });
});
