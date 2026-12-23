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
        `--_mr-console-panel-${property}: var(--mr-console-panel-${property}, ${fallback});`,
      );
      expect(styles).toContain(
        `${property}: var(--_mr-console-panel-${property});`,
      );
    }
  });

  it("resolves header and entry density from public theme inputs", () => {
    const tokens = {
      "panel-header-padding": "14px 16px",
      "panel-header-gap": "12px",
      "panel-header-min-height": "0",
      "panel-header-font-size": "1rem",
      "panel-control-size": "34px",
      "panel-control-border-radius": "8px",
      "entry-padding-block": "7px",
      "entry-padding-inline": "12px",
    };
    for (const [name, fallback] of Object.entries(tokens)) {
      const normalized = styles.replace(/\s+/g, " ");
      expect(normalized).toMatch(
        new RegExp(
          `--_mr-console-${name}: var\\(\\s*--mr-console-${name},\\s*${fallback}\\s*\\);`,
        ),
      );
      expect(styles).toContain(`var(--_mr-console-${name})`);
    }
  });

  it("keeps resize controls free of motion-dependent transitions", () => {
    // Resize handles use instantaneous state changes, also for reduced-motion users.
    expect(resizableCss).not.toMatch(/(?:^|[;{])\s*transition(?:-[\w-]+)?\s*:/m);
    expect(resizableCss).not.toMatch(/(?:^|[;{])\s*animation(?:-[\w-]+)?\s*:/m);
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
    const publicAssignments = styles.match(/^\s*--mr-console-[\w-]+\s*:/gm);

    expect(publicAssignments).toBeNull();
  });

  it("preserves inherited color-scheme for portaled context menus", () => {
    expect(contextMenuThemeStyle).toContain(
      "themeStyle.colorScheme = computedStyle.colorScheme",
    );
  });
});
