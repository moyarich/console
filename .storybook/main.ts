import { fileURLToPath } from "node:url";
import { mergeConfig } from "vite";
import type { StorybookConfig } from "@storybook/react-vite";
import { persistenceLogsPlugin } from "./persistence-logs.ts";
import { getOrderedStories, withDirectoryTitles } from "./story-order.ts";

const config: StorybookConfig = {
  stories: async () => getOrderedStories(),
  experimental_indexers: async (indexers) => withDirectoryTitles(indexers),
  framework: "@storybook/react-vite",
  addons: ["@storybook/addon-vitest"],
  typescript: {
    reactDocgen: "react-docgen-typescript",
    reactDocgenTypescriptOptions: {
      tsconfigPath: fileURLToPath(new URL("./tsconfig.json", import.meta.url)),
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
    },
  },
  viteFinal: (config) =>
    mergeConfig(config, {
      base: process.env.STORYBOOK_BASE_PATH || "./",
      ...(process.env.STORYBOOK_UNIFIED_DEV
        ? {
            server: {
              ws: {
                clientPort: Number(process.env.DEV_PORT ?? 5173),
                path: "/hmr",
              },
            },
          }
        : {}),
      esbuild: { jsx: "automatic" },
      build: {
        rolldownOptions: {
          onwarn(warning, warn) {
            // Storybook is browser-only: dependency RSC boundaries do not apply.
            if (
              warning.code === "MODULE_LEVEL_DIRECTIVE" &&
              warning.message.includes('"use client"') &&
              warning.message.includes("node_modules/")
            )
              return;
            warn(warning);
          },
        },
      },
      plugins: [persistenceLogsPlugin()],
      worker: {
        format: "es",
      },
      resolve: {
        dedupe: ["vscode"],
        alias: [
          {
            find: "@moyarich/console-addon-animation/headless",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/animation/src/headless.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-annotations/headless",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/annotations/src/headless.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-filtering/headless",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/filtering/src/headless.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-markdown/headless",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/markdown/src/headless.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-metadata/headless",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/metadata/src/headless.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-process-state/headless",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/process-state/src/headless.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-resizable/headless",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/resizable/src/headless.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-search/headless",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/search/src/headless.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-selection/headless",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/selection/src/headless.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-animation/react",
            replacement: fileURLToPath(new URL("../packages/addons/animation/src/react.tsx", import.meta.url)),
          },
          {
            find: "@moyarich/console-addon-animation",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/animation/src/index.tsx",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-metadata/react",
            replacement: fileURLToPath(new URL("../packages/addons/metadata/src/react.tsx", import.meta.url)),
          },
          {
            find: "@moyarich/console-addon-metadata",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/metadata/src/index.tsx",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-navigation",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/navigation/src/index.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-session",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/session/src/index.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-links",
            replacement: fileURLToPath(
              new URL("../packages/addons/links/src/index.ts", import.meta.url),
            ),
          },
          {
            find: "@moyarich/console-addon-process-state/react",
            replacement: fileURLToPath(new URL("../packages/addons/process-state/src/react.ts", import.meta.url)),
          },
          {
            find: "@moyarich/console-addon-process-state",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/process-state/src/index.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-search/react",
            replacement: fileURLToPath(new URL("../packages/addons/search/src/react.ts", import.meta.url)),
          },
          {
            find: "@moyarich/console-addon-search",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/search/src/index.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-selection/react",
            replacement: fileURLToPath(new URL("../packages/addons/selection/src/react.tsx", import.meta.url)),
          },
          {
            find: "@moyarich/console-addon-selection",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/selection/src/index.tsx",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-annotations/react",
            replacement: fileURLToPath(new URL("../packages/addons/annotations/src/react.tsx", import.meta.url)),
          },
          {
            find: "@moyarich/console-addon-annotations",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/annotations/src/index.tsx",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-console-feed/react",
            replacement: fileURLToPath(new URL("../packages/addons/console-feed/src/react.tsx", import.meta.url)),
          },
          {
            find: "@moyarich/console-addon-console-feed",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/console-feed/src/index.tsx",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-test-results/headless",
            replacement: fileURLToPath(new URL("../packages/addons/test-results/src/headless.ts", import.meta.url)),
          },
          {
            find: "@moyarich/console-addon-test-results/react",
            replacement: fileURLToPath(new URL("../packages/addons/test-results/src/react.ts", import.meta.url)),
          },
          {
            find: "@moyarich/console-addon-test-results",
            replacement: fileURLToPath(new URL("../packages/addons/test-results/src/index.ts", import.meta.url)),
          },
          {
            find: "@moyarich/console-addon-xterm/react",
            replacement: fileURLToPath(new URL("../packages/addons/xterm/src/react.tsx", import.meta.url)),
          },
          {
            find: "@moyarich/console-addon-xterm",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/xterm/src/index.tsx",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-core",
            replacement: fileURLToPath(
              new URL("../packages/console-core/src/index.ts", import.meta.url),
            ),
          },
          {
            find: "@moyarich/console/styles.css",
            replacement: fileURLToPath(
              new URL("../packages/console/src/styles.css", import.meta.url),
            ),
          },
          {
            find: "@moyarich/console-addon-imperative-scrolling",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/imperative-scrolling/src/index.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-diagnostics",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/diagnostics/src/index.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-filtering/react",
            replacement: fileURLToPath(new URL("../packages/addons/filtering/src/react.tsx", import.meta.url)),
          },
          {
            find: "@moyarich/console-addon-filtering",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/filtering/src/index.tsx",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-persistence",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/persistence/src/index.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-markdown/react",
            replacement: fileURLToPath(new URL("../packages/addons/markdown/src/react.tsx", import.meta.url)),
          },
          {
            find: "@moyarich/console-addon-markdown",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/markdown/src/index.tsx",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-resizable/styles.css",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/resizable/src/components/ResizableConsoleFrame/ResizableConsoleFrame.css",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-resizable/react",
            replacement: fileURLToPath(new URL("../packages/addons/resizable/src/react.tsx", import.meta.url)),
          },
          {
            find: "@moyarich/console-addon-resizable",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/resizable/src/index.tsx",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console-addon-data-export",
            replacement: fileURLToPath(
              new URL(
                "../packages/addons/data-export/src/index.ts",
                import.meta.url,
              ),
            ),
          },
          {
            find: "@moyarich/console",
            replacement: fileURLToPath(
              new URL("../packages/console/src/index.ts", import.meta.url),
            ),
          },
        ],
      },
    }),
};

export default config;
