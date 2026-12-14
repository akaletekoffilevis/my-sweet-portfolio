import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "charset-html",
      configureServer(server) {
        server.middlewares.use((_req, res, next) => {
          const origSetHeader = res.setHeader.bind(res);
          res.setHeader = (name, value) => {
            if (name.toLowerCase() === "content-type" && typeof value === "string" && value.includes("text/html") && !value.includes("charset")) {
              return origSetHeader(name, value + "; charset=utf-8");
            }
            return origSetHeader(name, value);
          };
          next();
        });
      },
    },
  ],
  server: {
    host: "127.0.0.1",
    port: 5174,
    strictPort: true,
  },
  preview: {
    port: 5174,
  },
});