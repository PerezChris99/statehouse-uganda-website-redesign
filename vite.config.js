import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { host: "0.0.0.0", port: 5173 },
  preview: { host: "0.0.0.0" },
  test: {
    environment: "jsdom",
    setupFiles: "./tests/setup.js",
    css: true,
    restoreMocks: true
  },
  build: {
    target: "es2020",
    sourcemap: true,
    rollupOptions: {
      output: { manualChunks: { vendor: ["react", "react-dom", "react-router-dom"] } }
    }
  }
});