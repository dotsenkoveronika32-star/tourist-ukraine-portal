import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Під час локальної розробки запити /api/* передаються на Node.js-сервер (server/dev-server.mjs)
export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": "http://localhost:3001" } },
  preview: { proxy: { "/api": "http://localhost:3001" } },
  css: { preprocessorOptions: { scss: { silenceDeprecations: ["import", "global-builtin", "color-functions"] } } }
});
