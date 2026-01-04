import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
  build: {
    lib: {
      entry: {
        main: path.resolve(__dirname, "electron/main.ts"),
        preload: path.resolve(__dirname, "electron/preload.ts"),
      },
      formats: ["cjs"],
    },
    outDir: "dist-electron",
    minify: "terser",
    sourcemap: process.env.MODE === "development",
    rollupOptions: {
      external: ["electron"],
      output: {
        entryFileNames: "[name].js",
        dir: "dist-electron",
      },
    },
  },
});
