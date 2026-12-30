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
    // Vite 8 uses Rolldown; Rollup's object-form manualChunks is unsupported.
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "vendor",
              test: /[\\/]node_modules[\\/](?:react|react-dom|react-router-dom)[\\/]/
            }
          ]
        }
      }
    }
  }
});
