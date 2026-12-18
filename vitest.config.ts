import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Node 25+ ships its own global localStorage, which shadows happy-dom's.
const nodeMajor = Number(process.versions.node.split(".")[0]);

export default defineConfig({
  resolve: {
    alias: {
      "~": fileURLToPath(new URL(".", import.meta.url)),
      "@": fileURLToPath(new URL(".", import.meta.url)),
    },
  },
  test: {
    environment: "happy-dom",
    globals: true,
    execArgv: nodeMajor >= 25 ? ["--no-webstorage"] : [],
  },
});
