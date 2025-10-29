import { defineConfig } from "vite";

// base: "/REPO_NAME/" — REEMPLAZAR POR NOMBRE REAL DEL REPO
export default defineConfig({
  base: "/REPO_NAME/", // REEMPLAZAR POR NOMBRE REAL DEL REPO
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        main: "index.html",
        resultados: "resultados.html",
        producto: "producto.html",
      },
    },
  },
});
