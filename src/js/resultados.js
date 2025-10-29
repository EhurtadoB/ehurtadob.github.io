import { injectNavbar, initFooterYear } from "./navbar.js";
import { fetchCategoria, fetchTodasCategorias } from "./fetchers.js";
import { buildIndex, haveIndex, searchSubstring } from "./search.js";
import { renderGrid, renderPagination } from "./render.js";
import { getParam } from "./utils.js";

function sortByNombre(list) {
  return list.sort((a, b) => a.producto.nombre.localeCompare(b.producto.nombre, "es", { sensitivity: "base" }));
}

async function init() {
  injectNavbar();
  initFooterYear();

  const q = getParam("q");
  const cat = getParam("cat");
  const page = parseInt(getParam("page") || "1", 10) || 1;

  const titulo = document.getElementById("titulo-resultados");
  const grid = document.getElementById("resultados-grid");
  const pag = document.getElementById("paginacion");

  if (q) {
    if (!haveIndex()) {
      const map = await fetchTodasCategorias();
      buildIndex(map);
    }
    let results = searchSubstring(q).map((x) => x);
    results = sortByNombre(results);
    const perPage = 10;
    const totalPages = Math.max(Math.ceil(results.length / perPage), 1);
    const items = results.slice((page - 1) * perPage, (page - 1) * perPage + perPage);
    renderGrid(items, grid);
    titulo.textContent = `Resultados para "${q}" (${results.length})`;
    renderPagination({ page, totalPages, baseUrl: "resultados.html", params: { q } }, pag);
    return;
  }

  if (cat) {
    const list = (await fetchCategoria(cat)).map((p) => ({ cat, producto: p }));
    const sorted = sortByNombre(list);
    const perPage = 10;
    const totalPages = Math.max(Math.ceil(sorted.length / perPage), 1);
    const items = sorted.slice((page - 1) * perPage, (page - 1) * perPage + perPage);
    renderGrid(items, grid);
    titulo.textContent = `Categoría: ${cat} (${sorted.length})`;
    renderPagination({ page, totalPages, baseUrl: "resultados.html", params: { cat } }, pag);
    return;
  }

  // Sin parámetros válidos
  titulo.textContent = "Sin parámetros válidos";
  grid.innerHTML = `<div class="col-12"><div class="alert alert-warning">Usa el buscador o elige una categoría. <a href="index.html" class="alert-link">Volver al inicio</a>.</div></div>`;
  pag.innerHTML = "";
}

init();

