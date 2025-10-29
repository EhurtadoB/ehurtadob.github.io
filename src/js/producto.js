import { injectNavbar, initFooterYear } from "./navbar.js";
import { fetchCategoria } from "./fetchers.js";
import { getParam, qs } from "./utils.js";
import { renderGaleria, whatsAppHref } from "./render.js";

async function init() {
  injectNavbar();
  initFooterYear();

  const cat = getParam("cat");
  const id = getParam("id");
  const alerta = document.getElementById("producto-alerta");

  if (!cat || !id) {
    alerta.innerHTML = `<div class="alert alert-warning">Faltan parámetros. <a href="index.html" class="alert-link">Volver al inicio</a>.</div>`;
    return;
  }

  const list = await fetchCategoria(cat);
  const producto = list.find((p) => String(p.id) === String(id));
  if (!producto) {
    alerta.innerHTML = `<div class="alert alert-danger">Producto no encontrado. <a href="index.html" class="alert-link">Volver</a>.</div>`;
    return;
  }

  qs("#producto-titulo").textContent = producto.nombre;
  qs("#producto-descripcion").textContent = producto.descripcion || "";
  const gal = document.getElementById("producto-galeria");
  renderGaleria(producto.imagenes || [], gal);

  const btn = document.getElementById("whatsapp-cta");
  btn.href = whatsAppHref(producto.nombre);

  // miniaturas -> imagen principal
  gal.addEventListener("click", (e) => {
    const target = e.target;
    if (target && target.matches("img[data-src]")) {
      const main = qs("#galeria-main", gal);
      main.src = target.getAttribute("data-src");
    }
  });
}

init();

