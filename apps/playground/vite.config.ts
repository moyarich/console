import { fileURLToPath, URL } from "node:url";
import mdx from "@mdx-js/rollup";
import react from "@vitejs/plugin-react";
import rehypeExtractToc from "@stefanprobst/rehype-extract-toc";
import rehypeExportToc from "@stefanprobst/rehype-extract-toc/mdx";
import rehypeSlug from "rehype-slug";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkDirective from "remark-directive";
import { remarkCodePreviewEditor } from "./src/mdx/remark/remarkCodePreviewEditor.ts";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { defineConfig } from "vite";
import { sqliteSearchPlugin } from "./vite-sqlite-plugin/index.ts";
import { generateRegistryImports } from "./generateRegistryImports.ts";

generateRegistryImports();
const search = sqliteSearchPlugin();

function workspaceSource(path: string) {
  return fileURLToPath(new URL(`../../packages/${path}`, import.meta.url));
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || process.env.PAGES_BASE_PATH || "/",
  server: {
    port: Number(process.env.DEV_PORT ?? 5173),
    strictPort: process.env.STORYBOOK_UNIFIED_DEV === "1",
    proxy: {
      // Storybook's manager channel and bootstrap modules use root-absolute URLs.
      "/storybook-server-channel": {
        target: `http://127.0.0.1:${process.env.STORYBOOK_DEV_PORT ?? 6007}`,
        ws: true,
      },
      "/vite-inject-mocker-entry.js": {
        target: `http://127.0.0.1:${process.env.STORYBOOK_DEV_PORT ?? 6007}`,
      },
      "/@id/__x00__virtual:/@storybook": {
        target: `http://127.0.0.1:${process.env.STORYBOOK_DEV_PORT ?? 6007}`,
      },
      "/storybook": {
        target: `http://127.0.0.1:${process.env.STORYBOOK_DEV_PORT ?? 6007}`,
        ws: true,
        rewrite: (path) =>
          path.startsWith("/storybook/hmr")
            ? path
            : path.replace(/^\/storybook/, "") || "/",
      },
    },
  },
  worker: {
    format: "es",
  },
  plugins: [
    {
      name: "storybook-dev-redirect",
      configureServer(server) {
        server.middlewares.use((request, response, next) => {
          const url = new URL(request.url ?? "/", "http://localhost");
          if (url.pathname !== "/storybook") return next();
          response.writeHead(302, { Location: `/storybook/${url.search}` });
          response.end();
        });
      },
    },
    search.plugin,
    {
      enforce: "pre",
      ...mdx({
        providerImportSource: "@mdx-js/react",
        remarkPlugins: [
          remarkFrontmatter,
          remarkGfm,
          remarkDirective,
          remarkCodePreviewEditor,
          search.remark,
          [remarkMdxFrontmatter, { name: "frontmatter" }],
        ],
        rehypePlugins: [rehypeSlug, rehypeExtractToc, rehypeExportToc],
      }),
    },
    react({ include: /\.(?:js|jsx|md|mdx|ts|tsx)$/ }),
  ],
  resolve: {
    // Preserve Vite browser/module conditions for Monaco while enabling workspace source exports.
    conditions: ["module", "browser", "development|production", "development"],
    dedupe: ["vscode"],
    alias: [
      {
        find: /^@moyarich\/console-addon-animation\/headless$/,
        replacement: workspaceSource("addons/animation/src/headless.ts"),
      },
      {
        find: /^@moyarich\/console-addon-annotations\/headless$/,
        replacement: workspaceSource("addons/annotations/src/headless.ts"),
      },
      {
        find: /^@moyarich\/console-addon-filtering\/headless$/,
        replacement: workspaceSource("addons/filtering/src/headless.ts"),
      },
      {
        find: /^@moyarich\/console-addon-markdown\/headless$/,
        replacement: workspaceSource("addons/markdown/src/headless.ts"),
      },
      {
        find: /^@moyarich\/console-addon-metadata\/headless$/,
        replacement: workspaceSource("addons/metadata/src/headless.ts"),
      },
      {
        find: /^@moyarich\/console-addon-process-state\/headless$/,
        replacement: workspaceSource("addons/process-state/src/headless.ts"),
      },
      {
        find: /^@moyarich\/console-addon-resizable\/headless$/,
        replacement: workspaceSource("addons/resizable/src/headless.ts"),
      },
      {
        find: /^@moyarich\/console-addon-search\/headless$/,
        replacement: workspaceSource("addons/search/src/headless.ts"),
      },
      {
        find: /^@moyarich\/console-addon-selection\/headless$/,
        replacement: workspaceSource("addons/selection/src/headless.ts"),
      },
      {
        find: "@src",
        replacement: fileURLToPath(new URL("./src", import.meta.url)),
      },
      {
        find: "@moyarich/console-addon-resizable/styles.css",
        replacement: workspaceSource(
          "addons/resizable/src/components/ResizableConsoleFrame/ResizableConsoleFrame.css",
        ),
      },
      {
        find: /^@moyarich\/console-addon-animation\/react$/,
        replacement: workspaceSource("addons/animation/src/react.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-animation$/,
        replacement: workspaceSource("addons/animation/src/index.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-annotations\/react$/,
        replacement: workspaceSource("addons/annotations/src/react.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-annotations$/,
        replacement: workspaceSource("addons/annotations/src/index.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-console-feed\/react$/,
        replacement: workspaceSource("addons/console-feed/src/react.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-console-feed$/,
        replacement: workspaceSource("addons/console-feed/src/index.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-data-export$/,
        replacement: workspaceSource("addons/data-export/src/index.ts"),
      },
      {
        find: /^@moyarich\/console-addon-diagnostics$/,
        replacement: workspaceSource("addons/diagnostics/src/index.ts"),
      },
      {
        find: /^@moyarich\/console-addon-filtering\/react$/,
        replacement: workspaceSource("addons/filtering/src/react.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-filtering$/,
        replacement: workspaceSource("addons/filtering/src/index.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-imperative-scrolling$/,
        replacement: workspaceSource(
          "addons/imperative-scrolling/src/index.ts",
        ),
      },
      {
        find: /^@moyarich\/console-addon-links$/,
        replacement: workspaceSource("addons/links/src/index.ts"),
      },
      {
        find: /^@moyarich\/console-addon-markdown\/react$/,
        replacement: workspaceSource("addons/markdown/src/react.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-markdown$/,
        replacement: workspaceSource("addons/markdown/src/index.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-metadata\/react$/,
        replacement: workspaceSource("addons/metadata/src/react.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-metadata$/,
        replacement: workspaceSource("addons/metadata/src/index.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-navigation$/,
        replacement: workspaceSource("addons/navigation/src/index.ts"),
      },
      {
        find: /^@moyarich\/console-addon-persistence$/,
        replacement: workspaceSource("addons/persistence/src/index.ts"),
      },
      {
        find: /^@moyarich\/console-addon-process-state\/react$/,
        replacement: workspaceSource("addons/process-state/src/react.ts"),
      },
      {
        find: /^@moyarich\/console-addon-process-state$/,
        replacement: workspaceSource("addons/process-state/src/index.ts"),
      },
      {
        find: /^@moyarich\/console-addon-resizable\/react$/,
        replacement: workspaceSource("addons/resizable/src/react.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-resizable$/,
        replacement: workspaceSource("addons/resizable/src/index.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-search\/react$/,
        replacement: workspaceSource("addons/search/src/react.ts"),
      },
      {
        find: /^@moyarich\/console-addon-search$/,
        replacement: workspaceSource("addons/search/src/index.ts"),
      },
      {
        find: /^@moyarich\/console-addon-selection\/react$/,
        replacement: workspaceSource("addons/selection/src/react.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-selection$/,
        replacement: workspaceSource("addons/selection/src/index.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-session$/,
        replacement: workspaceSource("addons/session/src/index.ts"),
      },
      {
        find: /^@moyarich\/console-addon-test-results\/headless$/,
        replacement: workspaceSource("addons/test-results/src/headless.ts"),
      },
      {
        find: /^@moyarich\/console-addon-test-results\/react$/,
        replacement: workspaceSource("addons/test-results/src/react.ts"),
      },
      {
        find: /^@moyarich\/console-addon-test-results$/,
        replacement: workspaceSource("addons/test-results/src/index.ts"),
      },
      {
        find: /^@moyarich\/console-addon-xterm\/react$/,
        replacement: workspaceSource("addons/xterm/src/react.tsx"),
      },
      {
        find: /^@moyarich\/console-addon-xterm$/,
        replacement: workspaceSource("addons/xterm/src/index.tsx"),
      },
      {
        find: "@moyarich/console-core",
        replacement: workspaceSource("console-core/src/index.ts"),
      },
      {
        find: "@moyarich/console/styles.css",
        replacement: workspaceSource("console/src/styles.css"),
      },
      {
        find: "@moyarich/console",
        replacement: workspaceSource("console/src/index.ts"),
      },
    ],
  },
});
