import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
const entry = {
  index: fileURLToPath(new URL("./src/index.tsx", import.meta.url)),
  react: fileURLToPath(new URL("./src/react.tsx", import.meta.url)),
  headless: fileURLToPath(new URL("./src/headless.ts", import.meta.url)),
};
export default defineConfig({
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
        "react",
        "react/jsx-runtime",
        "motion/react",
      ],
    },
  },
});
