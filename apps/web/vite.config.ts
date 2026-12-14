import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { APP_NAME } from "../../packages/shared/src/brand";

// The web app manifest, built from APP_NAME so the name stays in one place.
// It makes Postline installable on a phone ("Add to Home screen") and, on
// Android, puts it in the share sheet: sharing a link or text opens /capture,
// which opens the capture sheet with it filled in (share_target).
export const manifest = {
  name: APP_NAME,
  short_name: APP_NAME,
  start_url: "/",
  scope: "/",
  display: "standalone",
  background_color: "#0e0f11",
  theme_color: "#1b1c20",
  icons: [
    { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any maskable" },
    { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
  ],
  share_target: { action: "/capture", method: "GET", params: { title: "title", text: "text", url: "url" } },
  shortcuts: [{ name: "Catch an idea", url: "/capture", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] }],
};

function webManifest(): Plugin {
  const body = JSON.stringify(manifest, null, 2);
  return {
    name: "postline-manifest",
    configureServer(server) {
      server.middlewares.use("/manifest.webmanifest", (_req, res) => {
        res.setHeader("Content-Type", "application/manifest+json");
        res.end(body);
      });
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "manifest.webmanifest", source: body });
    },
  };
}

// Dev: Vite serves the UI on 5173 and forwards API calls to `wrangler dev` on 8787.
// Prod: the Worker serves dist/ as static assets on the same hostname.
export default defineConfig({
  plugins: [react(), webManifest()],
  server: {
    port: 5173,
    // Images (<img src="/api/notes/:id/photo">) can't send headers, so the dev proxy adds the dev login for them.
    proxy: { "/api": { target: "http://127.0.0.1:8787", headers: { "x-dev-actor": "me" } }, "/health": "http://127.0.0.1:8787", "/mcp": "http://127.0.0.1:8787" },
  },
  build: { outDir: "dist", sourcemap: true, chunkSizeWarningLimit: 700 },
});
