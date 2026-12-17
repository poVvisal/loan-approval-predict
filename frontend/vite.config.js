import { defineConfig } from "vite";

const localApiTarget = process.env.VITE_DEV_PROXY_TARGET || "http://127.0.0.1:8000";

export default defineConfig({
  server: {
    port: 5173,
    proxy: {
      "/health": localApiTarget,
      "/model-info": localApiTarget,
      "/api": localApiTarget,
      "/predict": localApiTarget,
      "/docs": localApiTarget,
      "/openapi.json": localApiTarget,
    },
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
