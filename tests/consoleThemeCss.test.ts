import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const stylesPath = fileURLToPath(
  new URL("../packages/console/src/styles.css", import.meta.url),
);
const consoleIndexPath = fileURLToPath(
  new URL("../packages/console/src/index.ts", import.meta.url),
);
const contextMenuThemeStylePath = fileURLToPath(
  new URL(
    "../packages/console/src/utils/console/style/getContextMenuThemeStyle.ts",
    import.meta.url,
  ),
);
const resizableAddonIndexPath = fileURLToPath(
  new URL("../packages/addons/resizable/src/index.tsx", import.meta.url),
);
const resizableFramePath = fileURLToPath(
  new URL(
    "../packages/addons/resizable/src/components/ResizableConsoleFrame/ResizableConsoleFrame.tsx",
    import.meta.url,
  ),
);
const consolePackagePath = fileURLToPath(
  new URL("../packages/console/package.json", import.meta.url),
);
const resizableAddonPackagePath = fileURLToPath(
  new URL("../packages/addons/resizable/package.json", import.meta.url),
);
const consoleViteConfigPath = fileURLToPath(
  new URL("../packages/console/vite.config.ts", import.meta.url),
);
const resizableAddonViteConfigPath = fileURLToPath(
  new URL("../packages/addons/resizable/vite.config.ts", import.meta.url),
);

const styles = readFileSync(stylesPath, "utf8");
const consoleIndex = readFileSync(consoleIndexPath, "utf8");
const contextMenuThemeStyle = readFileSync(contextMenuThemeStylePath, "utf8");
const resizableAddonIndex = readFileSync(resizableAddonIndexPath, "utf8");
const resizableFrame = readFileSync(resizableFramePath, "utf8");
const resizableCss = readFileSync(
  fileURLToPath(
    new URL(
      "../packages/addons/resizable/src/components/ResizableConsoleFrame/ResizableConsoleFrame.css",
      import.meta.url,
    ),
  ),
  "utf8",
);
const consoleViteConfig = readFileSync(consoleViteConfigPath, "utf8");
const resizableAddonViteConfig = readFileSync(
  resizableAddonViteConfigPath,
  "utf8",
);
const consolePackage = JSON.parse(readFileSync(consolePackagePath, "utf8")) as {
  scripts: { build: string };
};
const resizableAddonPackage = JSON.parse(
  readFileSync(resizableAddonPackagePath, "utf8"),
) as {
  scripts: { build: string };
};

describe("console theme CSS", () => {
  it("resolves all panel dimensions from public theme inputs", () => {
    const dimensions = {
      width: "100%",
      height: "auto",
      "min-width": "0",
      "min-height": "0",
      "max-width": "100%",
      "max-height": "none",
    };
    for (const [property, fallback] of Object.entries(dimensions)) {
      expect(styles).toContain(
        `--_mf-console-panel-${property}: var(--mf-console-panel-${property}, ${fallback});`,
      );
      expect(styles).toContain(
        `${property}: var(--_mf-console-panel-${property});`,
      );
    }
  });

  it("disables resize-handle transitions for reduced motion", () => {
    expect(resizableCss).toContain("@media (prefers-reduced-motion: reduce)");
    expect(resizableCss).toMatch(
      /\.console-resize-corner-handle\s*\{\s*transition: none;/,
    );
  });
  it("loads each package stylesheet from its own entrypoint", () => {
    expect(consoleIndex).toContain('import "./styles.css";');
    expect(resizableAddonIndex).toContain(
      "components/ResizableConsoleFrame/ResizableConsoleFrame",
    );
    expect(resizableFrame).toContain('import "./ResizableConsoleFrame.css";');

    expect(consolePackage.scripts.build).toContain("vite build");
    expect(resizableAddonPackage.scripts.build).toContain("vite build");

    expect(consoleViteConfig).toContain("injectCssIntoJs()");
    expect(resizableAddonViteConfig).toContain("injectCssIntoJs()");
  });

  it("keeps public console custom properties as inputs", () => {
    const publicAssignments = styles.match(/^\s*--mf-console-[\w-]+\s*:/gm);

    expect(publicAssignments).toBeNull();
  });

  it("preserves inherited color-scheme for portaled context menus", () => {
    expect(contextMenuThemeStyle).toContain(
      "themeStyle.colorScheme = computedStyle.colorScheme",
    );
  });
});
