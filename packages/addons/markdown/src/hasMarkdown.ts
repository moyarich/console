import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { EXIT, visit } from "unist-util-visit";

const PLAIN_MARKDOWN_NODE_TYPES = new Set([
  "root",
  "paragraph",
  "text",
  "break",
]);

const markdownParser = unified().use(remarkParse).use(remarkGfm);
interface PositionedNode {
  type: string;
  position?: {
    start: { offset?: number };
    end: { offset?: number };
  };
}

interface LinkNode extends PositionedNode {
  type: "link";
  url: string;
  children?: readonly { type: string; value?: string }[];
}

function isBareAutolink(node: LinkNode, source: string): boolean {
  const start = node.position?.start.offset;
  const end = node.position?.end.offset;

  if (start === undefined || end === undefined) {
    return false;
  }

  const raw = source.slice(start, end);

  if (raw === node.url || raw === `<${node.url}>`) {
    return true;
  }

  return (
    /^(?:https?:\/\/|www\.)/i.test(raw) &&
    node.children?.length === 1 &&
    node.children[0]?.type === "text" &&
    node.children[0]?.value === raw
  );
}

/**
 * Returns true when a string contains Markdown syntax beyond a plain paragraph.
 * Bare URLs are intentionally ignored because remark-gfm promotes them to link
 * nodes even when the producer did not intentionally emit Markdown.
 */
export function hasMarkdown(text: string): boolean {
  const tree = markdownParser.parse(text);
  let found = false;

  visit(tree, (node) => {
    if (PLAIN_MARKDOWN_NODE_TYPES.has(node.type)) {
      return;
    }

    if (node.type === "link" && isBareAutolink(node as LinkNode, text)) {
      return;
    }

    found = true;
    return EXIT;
  });

  return found;
}
