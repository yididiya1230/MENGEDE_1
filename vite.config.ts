import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import checker from "vite-plugin-checker";
import { handleAssistantApi } from "./server.ts";

import dns from "node:dns";

dns.setDefaultResultOrder("verbatim");

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mengedeApi(): Plugin {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function attach(server: any) {
    server.middlewares.use((req: any, res: any, next: any) => {
      handleAssistantApi(req, res).then((handled: boolean) => {
        if (!handled) next();
      });
    });
  }
  return {
    name: "mengede-api",
    configureServer: attach,
    configurePreviewServer: attach,
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    mengedeApi(),
    checker({
      typescript: true,
      enableBuild: false,
    }),
  ],
  server: {
    port: 3000,
    host: true,
    allowedHosts: true,
  },
  preview: {
    port: 3000,
    host: true,
    allowedHosts: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    chunkSizeWarningLimit: 5000, // Increases the limit to 5MB
  },
});