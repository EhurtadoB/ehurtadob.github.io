# CELL Y VARIEDADES L Y S

Sitio estático con Vite listo para GitHub Pages (Project Site). Incluye Home, Resultados (búsqueda/categoría con paginación) y Detalle de producto con CTA a WhatsApp.

## Requisitos

- Node.js LTS

## Instalación y desarrollo

```bash
npm ci
npm run dev
```

## Build y previsualización

```bash
npm run build
npm run preview
```

## Despliegue en GitHub Pages (Project Site)

1. Reemplaza `REPO_NAME` por el nombre real de tu repositorio en:
   - `vite.config.js` (propiedad `base: "/REPO_NAME/"`) — REEMPLAZAR POR NOMBRE REAL DEL REPO
   - `src/js/config.js` (`DATA_BASE_PATH = "/REPO_NAME/data"`) — REEMPLAZAR POR NOMBRE REAL DEL REPO
2. Haz push a `main`. El workflow `.github/workflows/deploy.yml` construye y publica `dist/` en la rama `gh-pages`.

## Estructura de carpetas

- `index.html`, `resultados.html`, `producto.html`: páginas principales.
- `public/data/*.json`: datos por categoría (uno por archivo).
- `public/assets/img/...`: imágenes locales por categoría/slug.
- `src/css/theme.css`: variables y estilos (colores primario `#06aeef` y secundario `#eb2690`).
- `src/js/`: módulos ES para navbar, utilidades, fetchers, búsqueda, renderizadores y lógica por página.

## Modelo de datos

Cada archivo JSON (por categoría) contiene un arreglo de productos con el esquema:

```json
{
  "id": "slug-unico-asignado-manualmente",
  "nombre": "Nombre del producto",
  "descripcion": "Descripción breve o extendida.",
  "imagenes": [
    "assets/img/<categoria>/<slug>/img1.svg"
  ]
}
```

Para agregar productos, crea las imágenes locales en `public/assets/img/<categoria>/<slug>/` y referencia sus rutas relativas en `imagenes`.

## Parámetros de URL

- `producto.html?cat=<categoria>&id=<slug>`
- `resultados.html?q=<texto>&page=<n>`
- `resultados.html?cat=<categoria>&page=<n>`

## Notas

- Sin precios en la UI.
- Sin backend; todo se sirve desde el mismo repo (evita CORS).
- Accesibilidad/SEO mínimos: `lang="es"`, `alt` en imágenes y `aria-label="Buscar productos"` en el buscador ya integrados.

