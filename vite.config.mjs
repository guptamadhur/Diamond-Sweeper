import { VitePWA } from "vite-plugin-pwa";
export default {
  server: { port: 3000 },
  build: { outDir: "build" },
  base: process.env.NETLIFY ? "/" : "/Diamond-Sweeper/",
  plugins: [VitePWA({ manifest: false, registerType: "autoUpdate" })],
};
