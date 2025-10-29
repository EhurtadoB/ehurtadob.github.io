import { CATEGORIAS, TIENDA_NOMBRE } from "./config.js";
import { encode, qs } from "./utils.js";

export function injectNavbar() {
  const host = qs("#app-nav");
  if (!host) return;
  const catLinks = CATEGORIAS.map((c) => `<li><a class="dropdown-item" href="resultados.html?cat=${encode(c)}">${c}</a></li>`).join("");
  host.innerHTML = `
  <nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom">
    <div class="container">
      <a class="navbar-brand text-primary" href="index.html">${TIENDA_NOMBRE}</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              Categorías
            </a>
            <ul class="dropdown-menu">${catLinks}</ul>
          </li>
        </ul>
        <form id="search-form" class="d-flex" role="search">
          <input id="search-input" class="form-control me-2" type="search" placeholder="Buscar" aria-label="Buscar productos">
          <button class="btn btn-outline-primary" type="submit">Buscar</button>
        </form>
      </div>
    </div>
  </nav>`;

  const form = qs("#search-form", host);
  const input = qs("#search-input", host);
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = input?.value?.trim() || "";
    window.location.href = `resultados.html?q=${encode(q)}`;
  });
}

export function initFooterYear() {
  const y = document.getElementById("footer-year");
  if (y) y.textContent = String(new Date().getFullYear());
}

