import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

import { defineConfig } from "vite";

import { injectCssIntoJs } from "./vite-plugin/inject-css.ts";

const require = createRequire(import.meta.url);
const entry = fileURLToPath(new URL("./src/index.tsx", import.meta.url));

export default defineConfig({
  plugins: [injectCssIntoJs()],
  resolve: {
    // Use the portable decoder without changing other browser dependencies.
    alias: [
      {
        find: /^decode-named-character-reference$/,
        replacement: require.resolve("decode-named-character-reference"),
      },
    ],
  },
  build: {
    target: "es2022",
    minify: false,
    sourcemap: false,
    lib: {
      entry,
      formats: ["es", "cjs"],
      fileName: (format) => (format === "es" ? "index.js" : "index.cjs"),
    },
    rollupOptions: {
      external: ["@moyarich/console-core", "react", "react/jsx-runtime"],
    },
  },
});
