import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const styles = readFileSync(
  new URL(
    "../../packages/addons/filtering/src/components/ConsoleFilteringControls/ConsoleFilteringControls.css",
    import.meta.url,
  ),
  "utf8",
);

test("level popovers follow their own native invokers and flip near the viewport edge", async ({
  page,
}) => {
  await page.setViewportSize({ width: 800, height: 600 });
  await page.setContent(`
    <style>
      body { height: 1100px; color-scheme: light; }
      .filter-host { position: absolute; width: 300px; overflow: hidden; }
      .first { top: 100px; left: 70px; }
      .second { top: 510px; left: 430px; }
    </style>
    ${["first", "second"]
      .map(
        (id) => `
        <div class="filter-host ${id}">
          <div class="console-filtering-controls">
            <input class="console-filtering-search-input" aria-label="Filter output" />
            <div class="console-filtering-actions">
              <div class="console-filtering-method-menu">
                <button class="console-filtering-trigger" popovertarget="${id}">All levels</button>
                <div id="${id}" popover="auto" class="console-filtering-method-popover">
                  ${["log", "info", "warn", "error", "debug"]
                    .map(
                      (level) =>
                        `<label class="console-filtering-method-option"><input type="checkbox" checked />${level}</label>`,
                    )
                    .join("")}
                </div>
              </div>
            </div>
          </div>
        </div>`,
      )
      .join("")}
  `);
  await page.addStyleTag({ content: styles });

  const first = page.locator(".first .console-filtering-trigger");
  const second = page.locator(".second .console-filtering-trigger");
  await first.click();
  const firstMenu = page.locator("#first:popover-open");
  await expect(firstMenu).toBeVisible();
  await expect
    .poll(async () => {
      const trigger = (await first.boundingBox())!;
      const menu = (await firstMenu.boundingBox())!;
      return Math.abs(menu.y - trigger.y - trigger.height);
    })
    .toBeLessThan(10);

  await page.evaluate(() => scrollTo(0, 40));
  await expect
    .poll(async () => {
      const trigger = (await first.boundingBox())!;
      const menu = (await firstMenu.boundingBox())!;
      return Math.abs(menu.y - trigger.y - trigger.height);
    })
    .toBeLessThan(10);
  await page.keyboard.press("Escape");
  await expect(firstMenu).toHaveCount(0);

  await page.evaluate(() => scrollTo(0, 0));
  await second.click();
  const secondMenu = page.locator("#second:popover-open");
  await expect(secondMenu).toBeVisible();
  const button = (await second.boundingBox())!;
  const menu = (await secondMenu.boundingBox())!;
  expect(button.y - menu.y - menu.height).toBeGreaterThanOrEqual(0);
  expect(button.y - menu.y - menu.height).toBeLessThan(10);
  expect(Math.abs(button.x + button.width - menu.x - menu.width)).toBeLessThan(
    2,
  );
  await secondMenu.getByRole("checkbox", { name: "log" }).uncheck();
  await expect(
    secondMenu.getByRole("checkbox", { name: "log" }),
  ).not.toBeChecked();
  await page.keyboard.press("Escape");
  await expect(secondMenu).toHaveCount(0);
});
