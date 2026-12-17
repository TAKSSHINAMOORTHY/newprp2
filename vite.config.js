import { defineConfig } from "vite";
import { lanterns } from "./server/lanterns.js";

function routes(server) {
  server.middlewares.use("/api/lanterns", lanterns);
}
export default defineConfig({
  plugins: [
    {
      name: "lantern-api",
      configureServer: routes,
      configurePreviewServer: routes,
    },
  ],
  server: {
    watch: { ignored: ["**/.lanterns/**"] },
    fs: {
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "**/.lanterns/**"],
    },
  },
  // The WebGL renderer embeds the production React reconciler.
  define: { "process.env.NODE_ENV": '"production"' },
  optimizeDeps: {
    esbuildOptions: { define: { "process.env.NODE_ENV": '"production"' } },
  },
});
