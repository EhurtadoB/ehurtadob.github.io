import { stripAccents } from "./utils.js";

let memoryIndex = null; // { items: [ {cat, producto, key} ] }

export function haveIndex() {
  return memoryIndex !== null;
}

export function buildIndex(dataMap) {
  const items = [];
  for (const [cat, productos] of Object.entries(dataMap)) {
    for (const producto of productos) {
      items.push({ cat, producto, key: stripAccents(producto.nombre || "") });
    }
  }
  memoryIndex = { items };
}

export function searchSubstring(query = "") {
  if (!memoryIndex) return [];
  const q = stripAccents(query);
  if (!q) return [];
  return memoryIndex.items.filter((it) => it.key.includes(q));
}

