import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Keep local development servers off the LAN; they are not public services.
  server: { host: "127.0.0.1", port: 5173 },
  preview: { host: "127.0.0.1" },
  test: {
    environment: "jsdom",
    setupFiles: "./tests/setup.js",
    css: true,
    restoreMocks: true
  },
  build: {
    target: "es2020",
    // Do not publish source maps: production source is already distributed
    // as readable client-side JavaScript and maps unnecessarily expose paths
    // and original source content.
    sourcemap: false,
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
