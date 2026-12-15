const botonMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");

// Abrir o cerrar el menú al presionar el botón
botonMenu.addEventListener("click", () => {
  const abierto = menu.classList.toggle("abierto");
  botonMenu.setAttribute("aria-expanded", abierto);
});

// Cerrar el menú al elegir una sección
menu.querySelectorAll("a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    menu.classList.remove("abierto");
    botonMenu.setAttribute("aria-expanded", "false");
  });
});

const contenedorMapa = document.querySelector("#mapa");
const botonMapa = contenedorMapa.querySelector(".mapa-boton");

botonMapa.addEventListener("click", () => {
  const iframe = document.createElement("iframe");
  iframe.src = contenedorMapa.dataset.src;
  iframe.title = "Mapa de Surtidor Autoindustrial SAIN";
  contenedorMapa.replaceChildren(iframe);
});