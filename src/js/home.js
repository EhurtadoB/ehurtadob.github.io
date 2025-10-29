import { TIENDA_NOMBRE, TIENDA_SLOGAN, CATEGORIAS } from "./config.js";
import { injectNavbar, initFooterYear } from "./navbar.js";
import { fetchTodasCategorias } from "./fetchers.js";
import { renderCarrusel } from "./render.js";

function renderCategoriasGrid(container) {
  container.innerHTML = CATEGORIAS.map((cat) => {
    const iconSrc = `assets/img/icons/${cat}.svg`;
    return `
    <div class="col-12 col-sm-6 col-md-4 col-lg-3">
      <div class="card h-100 text-center">
        <img src="${iconSrc}" class="card-img-top category-card-img" alt="Icono de ${cat}">
        <div class="card-body d-flex flex-column">
          <h3 class="h6 text-capitalize mb-3">${cat}</h3>
          <a href="resultados.html?cat=${encodeURIComponent(cat)}" class="btn btn-secondary mt-auto">Ver todo</a>
        </div>
      </div>
    </div>`;
  }).join("");
}

async function init() {
  injectNavbar();
  initFooterYear();
  document.getElementById("hero-title").textContent = TIENDA_NOMBRE;
  document.getElementById("hero-slogan").textContent = TIENDA_SLOGAN;

  const grid = document.getElementById("categorias-grid");
  renderCategoriasGrid(grid);

  const dataMap = await fetchTodasCategorias();
  const novedades = [];
  for (const [cat, productos] of Object.entries(dataMap)) {
    if (productos && productos.length) {
      const last = productos[productos.length - 1];
      novedades.push({ cat, producto: last });
    }
  }
  const cont = document.getElementById("novedades-container");
  renderCarrusel(novedades, cont);
}

init();
