import { globSync } from "node:fs";
import { relative } from "node:path";
import { fileURLToPath } from "node:url";
import type { Indexer } from "storybook/internal/types";

const storiesRoot = fileURLToPath(new URL("../stories/", import.meta.url));

const displayNames: Record<string, string> = {
  ansi: "ANSI",
  json: "JSON",
  mdx: "MDX",
  sqlite: "SQLite",
  xterm: "xterm",
};

function stripOrder(name: string): string {
  return name.replace(/^\d+-/, "");
}

function nameKey(name: string): string {
  return stripOrder(name)
    .replace(/[-_\s]/g, "")
    .toLowerCase();
}

function directoryLabel(segment: string): string {
  const name = stripOrder(segment);
  return (
    displayNames[name.toLowerCase()] ??
    name
      .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
      .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
      .split("-")
      .map(
        (word) =>
          displayNames[word.toLowerCase()] ??
          word.charAt(0).toUpperCase() + word.slice(1),
      )
      .join(" ")
  );
}

/** Derive the sidebar title from either a numbered file or directory. */
export function getStoryTitle(path: string): string {
  const segments = path.replaceAll("\\", "/").split("/");
  const filename = segments.pop() ?? "";
  const name = filename.replace(/\.stories\.tsx?$/, "");
  const parent = segments.at(-1) ?? "";

  if (nameKey(parent) !== nameKey(name)) {
    segments.push(name);
  }

  return segments.map(directoryLabel).join("/");
}

/** Discover both layouts in numeric filesystem order. */
export function getOrderedStories(root = storiesRoot): string[] {
  return globSync("**/*.stories.{ts,tsx}", { cwd: root })
    .map((path) => path.replaceAll("\\", "/"))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    .map((path) => `../stories/${path}`);
}

/** Use native Storybook indexers with our filesystem-derived title. */
export function withDirectoryTitles(indexers: Indexer[]): Indexer[] {
  return indexers.map((indexer) => ({
    ...indexer,
    createIndex: (fileName, options) =>
      indexer.createIndex(fileName, {
        ...options,
        makeTitle: (title) =>
          title
            ? options.makeTitle(title)
            : getStoryTitle(relative(storiesRoot, fileName)),
      }),
  }));
}
