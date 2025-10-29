export const qs = (sel, el = document) => el.querySelector(sel);
export const qsa = (sel, el = document) => Array.from(el.querySelectorAll(sel));

export const getParam = (name) => new URLSearchParams(window.location.search).get(name);
export const encode = (str) => encodeURIComponent(str ?? "");

export function stripAccents(str = "") {
  return str
    .normalize("NFD")
    .replace(/\p{Diacritic}+/gu, "")
    .toLowerCase();
}

export function paginate(array = [], page = 1, perPage = 10) {
  const p = Math.max(parseInt(page || 1, 10), 1);
  const totalPages = Math.max(Math.ceil(array.length / perPage), 1);
  const start = (p - 1) * perPage;
  return {
    items: array.slice(start, start + perPage),
    page: p,
    totalPages,
  };
}

export function principalDeImagenes(imagenes = []) {
  if (imagenes && imagenes.length > 0) return imagenes[0];
  return "assets/img/placeholder.svg";
}

