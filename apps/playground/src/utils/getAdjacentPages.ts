import type { MdxSection, MdxSectionItem } from "../content/mdxSection";

export function getAdjacentPages(
  sections: readonly MdxSection[],
  sectionId: string,
  pageId: string,
) {
  const collect = (items: readonly MdxSectionItem[]): string[] =>
    items.flatMap((item) =>
      item.type === "page" ? [item.page.id] : collect(item.group.items),
    );
  const pages = sections.flatMap((section) =>
    collect(section.items).flatMap((id) => {
      const page = section.getPage(id);
      return page ? [{ sectionId: section.id, pageId: id, label: page.label, sectionLabel: section.label }] : [];
    }),
  );
  const index = pages.findIndex(
    (page) => page.sectionId === sectionId && page.pageId === pageId,
  );
  return index < 0
    ? {}
    : { previous: pages[index - 1], next: pages[index + 1] };
}
