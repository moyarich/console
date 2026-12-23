import type { Root, RootContent } from "mdast";
import type { ContainerDirective } from "mdast-util-directive";
import type { MdxJsxAttribute, MdxJsxFlowElement } from "mdast-util-mdx-jsx";
import type { MdxjsEsm } from "mdast-util-mdxjs-esm";

const names = new Set(["code-preview-editor", "preview-code-editor"]);
const sourcePattern = /^\.\/(?:[\w.-]+\/)*[\w.-]+\.(?:tsx?|jsx?)$/;

function sourceImport(identifier: string, path: string): MdxjsEsm {
  const specifier = path + "?raw";
  return {
    type: "mdxjsEsm",
    value: `import ${identifier} from ${JSON.stringify(specifier)};`,
    data: {
      estree: {
        type: "Program",
        sourceType: "module",
        body: [
          {
            type: "ImportDeclaration",
            specifiers: [
              {
                type: "ImportDefaultSpecifier",
                local: { type: "Identifier", name: identifier },
              },
            ],
            source: { type: "Literal", value: specifier },
            attributes: [],
          },
        ],
      },
    },
  };
}

function sourceReference(identifier: string): MdxJsxAttribute {
  return {
    type: "mdxJsxAttribute",
    name: "source",
    value: {
      type: "mdxJsxAttributeValueExpression",
      value: identifier,
      data: {
        estree: {
          type: "Program",
          sourceType: "module",
          body: [
            {
              type: "ExpressionStatement",
              expression: { type: "Identifier", name: identifier },
            },
          ],
        },
      },
    },
  };
}

/** Adapt a Markdown directive to the existing editable, runnable MDX preview. */
export function remarkCodePreviewEditor() {
  return (tree: Root) => {
    const imports: MdxjsEsm[] = [];
    const map = (node: RootContent): RootContent => {
      if (node.type !== "containerDirective" || !names.has(node.name)) {
        return node;
      }

      const directive: ContainerDirective = node;
      const { src, title } = directive.attributes ?? {};
      const attributes: MdxJsxAttribute[] = [];
      if (src !== undefined && src !== null) {
        if (!sourcePattern.test(src) || src.split("/").includes("..")) {
          throw new Error(
            "code-preview-editor requires a local .ts, .tsx, .js or .jsx source.",
          );
        }
        if (directive.children.length) {
          throw new Error(
            "code-preview-editor accepts a source file or an inline fence, not both.",
          );
        }
        const identifier = `__consoleCodePreviewSource${imports.length}`;
        imports.push(sourceImport(identifier, src));
        attributes.push(sourceReference(identifier));
        attributes.push({
          type: "mdxJsxAttribute",
          name: "sourcePath",
          value: src.split("/").at(-1)!,
        });
      } else {
        const [code] = directive.children;
        if (
          directive.children.length !== 1 ||
          code?.type !== "code" ||
          !["ts", "tsx", "js", "jsx"].includes(code.lang ?? "")
        ) {
          throw new Error(
            "code-preview-editor requires one TypeScript or JavaScript code fence, or a src attribute.",
          );
        }
        attributes.push({
          type: "mdxJsxAttribute",
          name: "source",
          value: code.value,
        });
        attributes.push({
          type: "mdxJsxAttribute",
          name: "sourcePath",
          value: `example.${code.lang}`,
        });
      }
      if (title)
        attributes.push({
          type: "mdxJsxAttribute",
          name: "title",
          value: title,
        });
      const preview: MdxJsxFlowElement = {
        type: "mdxJsxFlowElement",
        name: "RunnableExample",
        attributes,
        children: [],
      };
      return preview;
    };
    tree.children = tree.children.map(map);
    const firstContent = tree.children[0]?.type === "yaml" ? 1 : 0;
    tree.children.splice(firstContent, 0, ...imports);
  };
}
