import { existsSync, readFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import {
  compileExampleProject,
  type CompiledExampleRuntime,
} from "../apps/playground/src/components/RunnableExample/compileExampleProject";

const runtimes: CompiledExampleRuntime[] = [];

async function compile(
  entryPath: string,
  files: Record<string, string>,
  runtimeModules?: Record<string, unknown>,
) {
  const runtime = await compileExampleProject({
    entryPath,
    files,
    runtimeModules,
  });
  runtimes.push(runtime);
  return runtime;
}

afterEach(() => {
  for (const runtime of runtimes.splice(0)) {
    runtime.dispose();
  }
});

describe("runnable example project compilation", () => {
  it.each([
    "console/examples/90-usage/05-custom-header/example.tsx",
    "addons/annotations/examples/example.tsx",
    "addons/animation/examples/07-headless/example.tsx",
    "addons/annotations/examples/01-headless/example.tsx",
    "addons/filtering/examples/01-headless/example.tsx",
    "addons/markdown/examples/01-headless/example.tsx",
    "addons/metadata/examples/01-headless/example.tsx",
    "addons/process-state/examples/01-headless/example.tsx",
    "addons/resizable/examples/01-headless/example.tsx",
    "addons/search/examples/02-custom-search/example.tsx",
    "addons/selection/examples/01-headless/example.tsx",
    "addons/filtering/examples/example.tsx",
    "addons/imperative-scrolling/examples/example.tsx",
    "addons/markdown/examples/example.tsx",
    "addons/navigation/examples/example.tsx",
    "addons/selection/examples/example.tsx",
    "console/examples/70-extension-points/04-link-provider/01-component-prop/example.tsx",
    "console/examples/70-extension-points/02-process-output-processor/01-component-prop/example.tsx",
    "console/examples/70-extension-points/03-structured-output-parser/01-component-prop/example.tsx",
  ])(
    "compiles consolidated example %s with its workspace imports",
    async (path) => {
      const source = readFileSync(
        new URL(`../packages/${path}`, import.meta.url),
        "utf8",
      );
      const cssUrl = new URL(
        `../packages/${path.replace(/example\.tsx$/, "example.css")}`,
        import.meta.url,
      );
      const files: Record<string, string> = { "example.tsx": source };
      if (existsSync(cssUrl)) {
        files["example.css"] = readFileSync(cssUrl, "utf8");
      }
      const runtime = await compile("example.tsx", files);
      expect(runtime.Component).toBeTypeOf("function");
    },
  );

  it("compiles a single-file React entry", async () => {
    const runtime = await compile("example.tsx", {
      "example.tsx": `
        export default function Example() {
          return <div>hello</div>;
        }
      `,
    });

    expect(runtime.Component).toBeTypeOf("function");
  });

  it("resolves relative imports with extension and index resolution", async () => {
    const runtime = await compile("src/example.tsx", {
      "src/example.tsx": `
        import { label } from "./shared";
        import { suffix } from "./features";
        export default function Example() {
          return <div>{label}{suffix}</div>;
        }
      `,
      "src/shared.ts": `export const label = "ready";`,
      "src/features/index.ts": `export const suffix = "!";`,
    });

    expect(runtime.Component).toBeTypeOf("function");
  });

  it("supports circular local modules", async () => {
    const runtime = await compile("example.tsx", {
      "example.tsx": `
        import { a } from "./a";
        export default function Example() {
          return <div>{a}</div>;
        }
      `,
      "a.ts": `
        import { b } from "./b";
        export const a = "a" + b;
      `,
      "b.ts": `
        import "./a";
        export const b = "b";
      `,
    });

    expect(runtime.Component).toBeTypeOf("function");
  });

  it("supports JSON, raw source, and host-provided runtime modules", async () => {
    const runtime = await compile(
      "example.tsx",
      {
        "example.tsx": `
          import config from "./config.json";
          import raw from "./message.txt?raw";
          import { value } from "example-runtime";
          export default function Example() {
            return <div>{config.label}{raw}{value}</div>;
          }
        `,
        "config.json": `{"label":"config"}`,
        "message.txt": "raw",
      },
      {
        "example-runtime": { value: "runtime" },
      },
    );

    expect(runtime.Component).toBeTypeOf("function");
  });

  it("supports dynamic local and runtime imports", async () => {
    const runtime = await compile(
      "example.tsx",
      {
        "example.tsx": `
          export async function load() {
            const local = await import("./lazy");
            const external = await import("example-runtime");
            return [local.value, external.value];
          }

          export default function Example() {
            return <div>dynamic</div>;
          }
        `,
        "lazy.ts": `export const value = "local";`,
      },
      {
        "example-runtime": { value: "runtime" },
      },
    );

    expect(runtime.Component).toBeTypeOf("function");
  });

  it("prevents disposed runtimes from reloading local modules", async () => {
    const scope = globalThis as typeof globalThis & {
      __loadRunnableModule?: () => Promise<unknown>;
    };

    const runtime = await compile("example.tsx", {
      "example.tsx": `
        globalThis.__loadRunnableModule = () => import("./lazy");
        export default function Example() {
          return <div>disposed runtime</div>;
        }
      `,
      "lazy.ts": `export const value = "late";`,
    });

    const load = scope.__loadRunnableModule;
    expect(load).toBeTypeOf("function");

    if (!load) {
      throw new Error("Expected a delayed runnable import.");
    }

    runtime.dispose();

    await expect(load()).rejects.toThrow(/disposed/);
    delete scope.__loadRunnableModule;
  });

  it("allows type-only relative imports without a runtime file", async () => {
    const runtime = await compile("example.tsx", {
      "example.tsx": `
        import type { Props } from "./types";
        export default function Example(_props: Props) {
          return <div />;
        }
      `,
    });

    expect(runtime.Component).toBeTypeOf("function");
  });

  it("reports unresolved relative imports with available files", async () => {
    await expect(
      compileExampleProject({
        entryPath: "example.tsx",
        files: {
          "example.tsx":
            'import "./missing"; export default function Example() { return <div />; }',
          "shared.ts": "export const value = 1;",
        },
      }),
    ).rejects.toThrow(/Unable to resolve.*missing.*shared\.ts/s);
  });

  it("rejects unknown bare imports unless supplied by the host", async () => {
    await expect(
      compileExampleProject({
        entryPath: "example.tsx",
        files: {
          "example.tsx":
            'import "unknown-package"; export default function Example() { return <div />; }',
        },
      }),
    ).rejects.toThrow(/Provide it through runtimeModules/);
  });
});
