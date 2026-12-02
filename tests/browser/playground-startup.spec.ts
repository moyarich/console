import { expect, test } from "@playwright/test";

test("playground renders without startup errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Console documentation" }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
