import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dev: Vite serves the UI on 5173 and forwards API calls to `wrangler dev` on 8787.
// Prod: the Worker serves dist/ as static assets on the same hostname.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { "/api": "http://127.0.0.1:8787", "/health": "http://127.0.0.1:8787", "/mcp": "http://127.0.0.1:8787" },
  },
  build: { outDir: "dist", sourcemap: true, chunkSizeWarningLimit: 700 },
});
