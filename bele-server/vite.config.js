import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const staticDir = path.resolve(rootDir, "src/static");

export default defineConfig({
  publicDir: false,
  build: {
    outDir: path.resolve(staticDir, "build"),
    emptyOutDir: true,
    manifest: "manifest.json",
    rollupOptions: {
      input: {
        website: path.resolve(staticDir, "css/website.css"),
        website_nav: path.resolve(staticDir, "js/website_nav.js"),
        theme_toggle: path.resolve(staticDir, "js/theme_toggle.js")
      },
      output: {
        assetFileNames: "assets/[name]-[hash][extname]",
        entryFileNames: "assets/[name]-[hash].js"
      }
    }
  },
  server: {
    host: "127.0.0.1",
    port: 5174,
    strictPort: true
  }
});
