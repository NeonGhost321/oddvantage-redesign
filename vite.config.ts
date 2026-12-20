import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // GitHub Pages serves project sites from /<repo>/, so the Pages build sets
  // GH_PAGES=1 to get the matching base. Local dev keeps "/".
  base: process.env.GH_PAGES ? "/oddvantage-redesign/" : "/",
  plugins: [react(), tailwindcss()],
  server: { host: "0.0.0.0", port: 8081 },
  preview: { host: "127.0.0.1", port: 8081 },
});
