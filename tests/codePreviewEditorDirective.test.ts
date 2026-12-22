import { compile } from "@mdx-js/mdx";
import remarkDirective from "remark-directive";
import { describe, expect, it } from "vitest";
import { remarkCodePreviewEditor } from "../apps/playground/src/mdx/remark/remarkCodePreviewEditor";

const compilePreview = (source: string) =>
  compile(source, {
    remarkPlugins: [remarkDirective, remarkCodePreviewEditor],
  });

describe("code-preview-editor directive", () => {
  it("imports the editable source file and maps to the existing preview", async () => {
    const result = String(
      await compilePreview(
        ':::code-preview-editor{src="./example.tsx"}\n:::\n',
      ),
    );
    expect(result).toContain('from "./example.tsx?raw"');
    expect(result).toContain("RunnableExample");
    expect(result).toContain('sourcePath: "example.tsx"');
  });

  it("accepts an inline fence and the alternate directive spelling", async () => {
    const result = String(
      await compilePreview(
        ":::preview-code-editor\n\n```tsx\nexport default () => <div>Ready</div>;\n```\n\n:::",
      ),
    );
    expect(result).toContain("RunnableExample");
    expect(result).toContain("export default () => <div>Ready</div>;");
  });

  it("rejects traversal paths and incomplete directives", async () => {
    await expect(
      compilePreview(':::code-preview-editor{src="./../secret.ts"}\n:::\n'),
    ).rejects.toThrow("local");
    await expect(
      compilePreview(":::code-preview-editor\n:::\n"),
    ).rejects.toThrow("requires");
  });
});
