import { encode } from "./utils.js";
import { principalDeImagenes } from "./utils.js";
import { WHATSAPP_BASE } from "./config.js";

export function renderCard({ cat, producto }) {
  const img = principalDeImagenes(producto.imagenes);
  const href = `producto.html?cat=${encode(cat)}&id=${encode(producto.id)}`;
  return `
    <div class="col-12 col-sm-6 col-md-4 col-lg-3">
      <div class="card h-100">
        <img src="${img}" class="card-img-top category-card-img" alt="Imagen de ${producto.nombre}">
        <div class="card-body d-flex flex-column">
          <h3 class="h6 card-title">${producto.nombre}</h3>
          <a href="${href}" class="btn btn-primary mt-auto">Ver detalle</a>
        </div>
      </div>
    </div>`;
}

export function renderGrid(list, container) {
  container.innerHTML = list.map(renderCard).join("");
}

export function renderPagination({ page, totalPages, baseUrl, params }, container) {
  const p = Math.max(1, parseInt(page || 1, 10));
  const prev = Math.max(1, p - 1);
  const next = Math.min(totalPages, p + 1);
  const makeUrl = (n) => {
    const usp = new URLSearchParams({ ...params, page: String(n) });
    return `${baseUrl}?${usp.toString()}`;
  };
  container.innerHTML = `
    <ul class="pagination justify-content-center">
      <li class="page-item ${p === 1 ? "disabled" : ""}">
        <a class="page-link" href="${makeUrl(prev)}">Anterior</a>
      </li>
      <li class="page-item disabled"><span class="page-link">Página ${p} de ${totalPages}</span></li>
      <li class="page-item ${p === totalPages ? "disabled" : ""}">
        <a class="page-link" href="${makeUrl(next)}">Siguiente</a>
      </li>
    </ul>`;
}

export function renderCarrusel(novedades, container) {
  if (!novedades.length) {
    container.innerHTML = `<div class="alert alert-info">Sin novedades por ahora.</div>`;
    return;
  }
  const id = "novedadesCarousel";
  const indicators = novedades
    .map((_, i) => `<button type="button" data-bs-target="#${id}" data-bs-slide-to="${i}" ${i === 0 ? "class=\"active\" aria-current=\"true\"" : ""} aria-label="Slide ${i + 1}"></button>`) 
    .join("");
  const items = novedades
    .map(({ cat, producto }, i) => {
      const active = i === 0 ? "active" : "";
      const img = principalDeImagenes(producto.imagenes);
      const href = `producto.html?cat=${encode(cat)}&id=${encode(producto.id)}`;
      return `
        <div class="carousel-item ${active}">
          <img src="${img}" class="d-block w-100" alt="Imagen de ${producto.nombre}">
          <div class="carousel-caption d-none d-md-block">
            <h5>${producto.nombre}</h5>
            <p><a href="${href}" class="btn btn-secondary">Ver detalle</a></p>
          </div>
        </div>`;
    })
    .join("");

  container.innerHTML = `
    <div id="${id}" class="carousel slide" data-bs-ride="carousel">
      <div class="carousel-indicators">${indicators}</div>
      <div class="carousel-inner">${items}</div>
      <button class="carousel-control-prev" type="button" data-bs-target="#${id}" data-bs-slide="prev">
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Anterior</span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#${id}" data-bs-slide="next">
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Siguiente</span>
      </button>
    </div>`;
}

export function renderGaleria(imagenes = [], container) {
  const main = principalDeImagenes(imagenes);
  const thumbs = imagenes.map((src, i) => `<img src="${src}" alt="Miniatura ${i + 1}" data-src="${src}" class="img-thumbnail me-2 mb-2">`).join("");
  container.innerHTML = `
    <div class="mb-3">
      <img id="galeria-main" src="${main}" alt="Imagen principal" class="img-fluid w-100" />
    </div>
    <div class="thumbs d-flex flex-wrap">${thumbs}</div>`;
}

export function whatsAppHref(nombre) {
  return WHATSAPP_BASE + encode(`Cordial saludo, me interesa el producto ${nombre}`);
}

