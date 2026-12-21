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

test("addon public sizing tokens resolve locally to the actual controls", async ({
  page,
}) => {
  await page.setContent(`
    <div class="console-panel" style="
      --mr-console-panel-control-size: 42px;
      --mr-console-filtering-width: 240px;
      --mr-console-filtering-max-width: 220px;
      --mr-console-filtering-padding: 4px 8px;
      --mr-console-filtering-actions-gap: 10px;
      --mr-console-filtering-popover-width: 190px;
      --mr-console-filtering-popover-min-width: 0px;
      --mr-console-filtering-popover-max-width: 200px;
      --mr-console-filtering-popover-padding: 10px;
      --mr-console-filtering-checkbox-size: 18px;
      --mr-console-search-width: 250px;
      --mr-console-search-max-width: 230px;
      --mr-console-search-button-size: 30px;
      --mr-console-search-row-radius: 12px;
      --mr-console-search-icon-size: 20px;
      --mr-console-search-checkbox-size: 16px;
    ">
      <div class="console-filtering-controls">
        <input class="console-filtering-search-input"/>
        <div class="console-filtering-actions">
          <div class="console-filtering-method-menu">
            <button class="console-filtering-trigger" popovertarget="levels">All levels</button>
            <div id="levels" popover="auto" class="console-filtering-method-popover">
              <label class="console-filtering-method-option"><input type="checkbox"/>Log</label>
            </div>
          </div>
        </div>
      </div>
      <section class="console-search-controls">
        <div class="console-search-controls-row">
          <label class="console-search-controls-field"><svg width="16" height="16"></svg><input type="search"/></label>
          <button>↑</button>
        </div>
        <div class="console-search-controls-options"><label><input type="checkbox"/>Regex</label></div>
      </section>
    </div>
    <div class="console-filtering-controls" id="default-filter"></div>
  `);
  await page.addStyleTag({ content: styles });
  const filter = page.locator(".console-panel .console-filtering-controls");
  const search = page.locator(".console-panel .console-search-controls");
  await expect(filter).toHaveCSS("width", "220px");
  await expect(filter).toHaveCSS("min-height", "42px");
  await expect(filter).toHaveCSS("padding", "4px 8px");
  await expect(filter.locator(".console-filtering-actions")).toHaveCSS(
    "gap",
    "10px",
  );
  await expect(search).toHaveCSS("width", "230px");
  await expect(search.locator(".console-search-controls-row")).toHaveCSS(
    "min-height",
    "42px",
  );
  await expect(search.locator(".console-search-controls-row")).toHaveCSS(
    "border-radius",
    "12px",
  );
  await expect(search.locator("button")).toHaveCSS("width", "30px");
  await expect(search.locator("svg")).toHaveCSS("width", "20px");
  await expect(search.getByRole("checkbox")).toHaveCSS("width", "16px");
  await expect(page.locator("#default-filter")).toHaveCSS("min-height", "34px");
  await filter.getByRole("button", { name: "All levels" }).click();
  const menu = page.locator("#levels:popover-open");
  await expect(menu).toHaveCSS("width", "190px");
  await expect(menu).toHaveCSS("padding", "10px");
  await expect(menu.getByRole("checkbox")).toHaveCSS("width", "18px");
});
