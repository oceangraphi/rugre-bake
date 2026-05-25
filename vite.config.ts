import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import netlify from "@netlify/vite-plugin";

export default defineConfig({
  cloudflare: false,
  tanstackStart: {
    target: "netlify",
    server: { entry: "server" },
  },
  vite: {
    plugins: [netlify()],
  },
});
