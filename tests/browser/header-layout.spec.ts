import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const styles = [
  "../../packages/console/src/styles.css",
  "../../packages/addons/filtering/src/components/ConsoleFilteringControls/ConsoleFilteringControls.css",
  "../../packages/addons/search/src/components/ConsoleSearchControls/ConsoleSearchControls.css",
]
  .map((path) => readFileSync(new URL(path, import.meta.url), "utf8"))
  .join("\n");

test("Console header and addon controls align and wrap in narrow panels", async ({
  page,
}) => {
  await page.setContent(`
    <article class="console-panel" style="width: 720px">
      <div class="console-panel-header"><div class="console-panel-header-main">
        <div class="console-heading"><div class="console-heading-copy"><h2>Console</h2></div></div>
        <div class="console-actions-popover-shell"><button class="console-actions-trigger">…</button></div>
      </div></div>
      <div class="console-panel-elements console-panel-elements-before-output">
        <div class="console-panel-element">
          <div class="console-filtering-controls">
            <input type="search" class="console-filtering-search-input" placeholder="Filter output"/>
            <div class="console-filtering-actions"><button class="console-filtering-trigger">All levels</button></div>
          </div>
        </div>
        <div class="console-panel-element">
          <div class="console-search-controls">
            <div class="console-search-controls-row">
              <label class="console-search-controls-field"><input type="search" placeholder="Search output"/></label>
              <button>↑</button><button>↓</button>
            </div>
            <div class="console-search-controls-options"><label><input type="checkbox"/>Case sensitive</label></div>
          </div>
        </div>
      </div>
    </article>
  `);
  await page.addStyleTag({ content: styles });
  const panel = page.locator(".console-panel");
  const title = page.locator(".console-heading");
  const actions = page.locator(".console-actions-trigger");
  const filter = page.locator(".console-filtering-controls");
  const search = page.locator(".console-search-controls-row");
  const titleBox = (await title.boundingBox())!;
  const actionsBox = (await actions.boundingBox())!;
  expect(
    Math.abs(
      titleBox.y + titleBox.height / 2 - actionsBox.y - actionsBox.height / 2,
    ),
  ).toBeLessThan(2);
  const filterBox = (await filter.boundingBox())!;
  const searchBox = (await search.boundingBox())!;
  expect(Math.abs(filterBox.y - searchBox.y)).toBeLessThan(2);
  expect(Math.abs(filterBox.height - searchBox.height)).toBeLessThan(2);
  expect(searchBox.x).toBeGreaterThan(filterBox.x + filterBox.width);

  await panel.evaluate((node) => {
    node.style.width = "300px";
  });
  const narrow = (await panel.boundingBox())!;
  const narrowFilter = (await filter.boundingBox())!;
  const narrowSearch = (await search.boundingBox())!;
  expect(narrowSearch.y).toBeGreaterThan(narrowFilter.y + narrowFilter.height);
  for (const box of [
    narrowFilter,
    narrowSearch,
    (await actions.boundingBox())!,
  ]) {
    expect(box.x).toBeGreaterThanOrEqual(narrow.x);
    expect(box.x + box.width).toBeLessThanOrEqual(narrow.x + narrow.width);
  }
});
