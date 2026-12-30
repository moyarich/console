import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

import { defineConfig } from "vite";

import { injectCssIntoJs } from "./vite-plugin/inject-css.ts";

const require = createRequire(import.meta.url);
const entry = {
  index: fileURLToPath(new URL("./src/index.tsx", import.meta.url)),
  react: fileURLToPath(new URL("./src/react.tsx", import.meta.url)),
  headless: fileURLToPath(new URL("./src/headless.ts", import.meta.url)),
};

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
      fileName: (format, name) => `${name}.${format === "es" ? "js" : "cjs"}`,
    },
    rollupOptions: {
      external: [
        "@moyarich/console-core",
        "@mdx-js/react",
        "react",
        "react/jsx-runtime",
      ],
    },
  },
});
