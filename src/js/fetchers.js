import { CATEGORIAS, DATA_BASE_PATH } from "./config.js";

export async function fetchCategoria(cat) {
  try {
    const res = await fetch(`${DATA_BASE_PATH}/${cat}.json`, { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("Error cargando categoría", cat, err);
    return [];
  }
}

export async function fetchTodasCategorias() {
  const entries = await Promise.all(
    CATEGORIAS.map(async (cat) => {
      try {
        const list = await fetchCategoria(cat);
        return [cat, list];
      } catch (e) {
        return [cat, []];
      }
    })
  );
  return Object.fromEntries(entries);
}

