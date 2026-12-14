import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  root: import.meta.dirname,
  base: "./",
  publicDir: false,
  server: { fs: { allow: [resolve(import.meta.dirname, "..")] } },
  plugins: [svelte({ configFile: resolve(import.meta.dirname, "..", "svelte.config.js") })],
});
