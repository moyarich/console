import { sentenceCase } from "change-case";
import type { ComponentType } from "react";
import type { Toc } from "@stefanprobst/rehype-extract-toc";
import { parsePageMeta, type PageMeta } from "./pageMetadata.ts";

export interface MdxPageModule {
  default: ComponentType;
  frontmatter?: unknown;
  sourcePath?: string;
  tableOfContents?: Toc;
  searchText?: string;
  searchKey?: string;
}

export interface OrderedDirectory {
  directory: string;
  id: string;
  order: number;
}

export interface MdxSectionPage {
  id: string;
  order: number;
  label: string;
  description?: string;
  outline: Toc;
  sourcePath?: string;
  searchText?: string;
  searchKey?: string;
  meta: PageMeta;
  Page: ComponentType;
}

export interface MdxSectionGroup {
  id: string;
  order: number;
  label: string;
  items: readonly MdxSectionItem[];
}

export type MdxSectionItem =
  | {
      type: "page";
      order: number;
      id: string;
      page: MdxSectionPage;
    }
  | {
      type: "group";
      order: number;
      id: string;
      group: MdxSectionGroup;
    };

export interface MdxSection<TPage extends MdxSectionPage = MdxSectionPage> {
  id: string;
  label: string;
  pages: readonly TPage[];
  items: readonly MdxSectionItem[];
  defaultPage: TPage | undefined;
  getPage: (id: string) => TPage | undefined;
}

interface CreateMdxSectionOptions {
  id: string;
  label: string;
  modules: Record<string, MdxPageModule>;
  defaultPageId?: string;
}

interface MutableMdxSectionGroup {
  id: string;
  order: number;
  label: string;
  items: Map<string, MutableMdxSectionItem>;
}

type MutableMdxSectionItem =
  | {
      type: "page";
      order: number;
      id: string;
      page: MdxSectionPage;
    }
  | {
      type: "group";
      order: number;
      id: string;
      group: MutableMdxSectionGroup;
    };

const ORDERED_DIRECTORY_PATTERN = /^(\d+)-(.+)$/;
const UNORDERED_DIRECTORY_ORDER = Number.MAX_SAFE_INTEGER;

export function parseOrderedDirectory(
  directory: string,
  _kind = "page",
): OrderedDirectory {
  const match = ORDERED_DIRECTORY_PATTERN.exec(directory);

  if (!match) {
    return {
      directory,
      order: UNORDERED_DIRECTORY_ORDER,
      id: directory,
    };
  }

  return {
    directory,
    order: Number(match[1]),
    id: match[2]!,
  };
}

function sortItems(items: Iterable<MutableMdxSectionItem>): MdxSectionItem[] {
  const siblings = Array.from(items);
  const landingPages = new Map(
    siblings.flatMap((item) =>
      item.type === "page" ? [[item.page.id, item] as const] : [],
    ),
  );
  const groupIds = new Set(
    siblings.flatMap((item) => (item.type === "group" ? [item.group.id] : [])),
  );

  return siblings
    .filter((item) => item.type !== "page" || !groupIds.has(item.page.id))
    .sort(
      (left, right) =>
        left.order - right.order || left.id.localeCompare(right.id),
    )
    .map((item) => {
      if (item.type === "page") {
        return item;
      }

      const landingPage = landingPages.get(item.group.id);
      return {
        type: "group" as const,
        order: item.order,
        id: item.id,
        group: {
          id: item.group.id,
          order: item.group.order,
          label: item.group.label,
          items: sortItems([
            ...(landingPage
              ? [{ ...landingPage, order: Number.MIN_SAFE_INTEGER }]
              : []),
            ...item.group.items.values(),
          ]),
        },
      };
    });
}

function collectPages(items: readonly MdxSectionItem[]): MdxSectionPage[] {
  return items.flatMap((item) =>
    item.type === "page" ? [item.page] : collectPages(item.group.items),
  );
}

export function createMdxSection({
  id,
  label,
  modules,
  defaultPageId,
}: CreateMdxSectionOptions): MdxSection {
  const root = new Map<string, MutableMdxSectionItem>();

  for (const [path, pageModule] of Object.entries(modules)) {
    const parts = path.replace(/^\.\//, "").split("/");

    if (parts.at(-1) !== "page.mdx") {
      throw new Error(
        `Invalid ${label} page path "${path}". Expected page.mdx.`,
      );
    }

    if (parts.length === 1) {
      const meta = parsePageMeta(pageModule.frontmatter, path);
      if (meta.navigation === "disabled") continue;
      const page: MdxSectionPage = {
        id: "overview",
        order: Number.MIN_SAFE_INTEGER,
        label: meta.label,
        description: meta.description,
        outline: pageModule.tableOfContents ?? [],
        searchText: pageModule.searchText,
        searchKey: pageModule.searchKey,
        sourcePath: pageModule.sourcePath,
        meta,
        Page: pageModule.default,
      };

      if (root.has("page:overview")) {
        throw new Error(`Duplicate ${label} root page.`);
      }

      root.set("page:overview", {
        type: "page",
        id: page.id,
        order: page.order,
        page,
      });

      continue;
    }

    const directories = parts
      .slice(0, -1)
      .map((directory, index, all) =>
        parseOrderedDirectory(
          directory,
          index === all.length - 1 ? `${label} page` : `${label} group`,
        ),
      );
    const pageDirectory = directories.at(-1)!;
    const groupDirectories = directories.slice(0, -1);
    const meta = parsePageMeta(pageModule.frontmatter, path);
    if (meta.navigation === "disabled") continue;
    const pageId = directories.map((directory) => directory.id).join("/");
    const page: MdxSectionPage = {
      id: pageId,
      order: pageDirectory.order,
      label: meta.label,
      description: meta.description,
      outline: pageModule.tableOfContents ?? [],
      searchText: pageModule.searchText,
      searchKey: pageModule.searchKey,
      sourcePath: pageModule.sourcePath,
      meta,
      Page: pageModule.default,
    };

    let items = root;
    const ancestry: string[] = [];

    for (const groupDirectory of groupDirectories) {
      ancestry.push(groupDirectory.id);
      const groupId = ancestry.join("/");
      const key = `group:${groupDirectory.id}`;
      const existing = items.get(key);

      if (existing && existing.type !== "group") {
        throw new Error(
          `Invalid ${label} hierarchy: "${groupId}" is both a page and a group.`,
        );
      }

      if (
        existing?.type === "group" &&
        existing.order !== groupDirectory.order &&
        existing.order !== UNORDERED_DIRECTORY_ORDER &&
        groupDirectory.order !== UNORDERED_DIRECTORY_ORDER
      ) {
        throw new Error(
          `${label} group "${groupId}" uses multiple numeric prefixes.`,
        );
      }

      const group =
        existing?.type === "group"
          ? existing.group
          : {
              id: groupId,
              order: groupDirectory.order,
              label: sentenceCase(groupDirectory.id),
              items: new Map<string, MutableMdxSectionItem>(),
            };

      if (!existing) {
        items.set(key, {
          type: "group",
          id: groupId,
          order: groupDirectory.order,
          group,
        });
      }

      items = group.items;
    }

    const pageKey = `page:${pageDirectory.id}`;

    if (items.has(pageKey)) {
      throw new Error(`Duplicate ${label} page id "${pageId}".`);
    }

    items.set(pageKey, {
      type: "page",
      id: pageId,
      order: page.order,
      page,
    });
  }

  const allItems = sortItems(root.values());
  const pages = collectPages(allItems);
  // Hidden pages retain their URLs but are omitted from the menu, at any depth.
  const hideNavigationPages = (
    entries: readonly MdxSectionItem[],
  ): MdxSectionItem[] =>
    entries.flatMap((item): MdxSectionItem[] => {
      if (item.type === "page") {
        return item.page.meta.navigation === "hidden" ? [] : [item];
      }
      const children = hideNavigationPages(item.group.items);
      return children.length
        ? [{ ...item, group: { ...item.group, items: children } }]
        : [];
    });
  const items = hideNavigationPages(allItems);
  const getPage = (pageId: string) => pages.find((page) => page.id === pageId);

  return {
    id,
    label,
    pages,
    items,
    defaultPage: defaultPageId ? getPage(defaultPageId) : pages[0],
    getPage,
  };
}
