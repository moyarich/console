import { globSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const storiesRoot = fileURLToPath(new URL("../stories/", import.meta.url));

const displayNames: Record<string, string> = {
  ansi: "ANSI",
  json: "JSON",
  mdx: "MDX",
  sqlite: "SQLite",
  xterm: "xterm",
};

function directoryLabel(segment: string): string {
  return segment
    .replace(/^\d+-/, "")
    .split("-")
    .map(
      (word) =>
        displayNames[word] ?? word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(" ");
}

/**
 * Discover stories in numbered directories and let Storybook use its native
 * import-order sorting and automatic titles. The index filename is omitted
 * from the title by Storybook; numeric prefixes affect order, not labels.
 */
export function getOrderedStories() {
  return globSync("**/index.stories.tsx", { cwd: storiesRoot })
    .map((path) => path.replaceAll("\\", "/"))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    .map((path) => {
      const directory = dirname(path).replaceAll("\\", "/");
      return {
        directory: `../stories/${directory}`,
        files: "index.stories.tsx",
        titlePrefix: directory.split("/").map(directoryLabel).join("/"),
      };
    });
}
