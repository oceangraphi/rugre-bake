import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import netlify from "@netlify/vite-plugin";

const isBuild = process.env.NODE_ENV === "production" || process.argv.includes("build");

export default defineConfig({
  cloudflare: false,
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    plugins: [isBuild && netlify()].filter(Boolean),
  },
});
