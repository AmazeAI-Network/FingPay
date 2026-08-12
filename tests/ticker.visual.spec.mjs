import { expect, test } from "@playwright/test";

const expected = {
  desktop: { fontSize: "22px", fontWeight: "600", gap: "64px", animationDuration: "28s" },
  tablet: { fontSize: "20px", fontWeight: "650", gap: "52px", animationDuration: "38s" },
  mobile: { fontSize: "18px", fontWeight: "600", gap: "44px", animationDuration: "52s" },
};

test("ticker remains stable at the active viewport", async ({ page }, testInfo) => {
  test.setTimeout(60_000);
  const name = testInfo.project.name;
  const metrics = expected[name];

  await page.goto("/", { waitUntil: "domcontentloaded", timeout: 15_000 });
  await page.evaluate(() => document.fonts.ready);

  const ticker = page.locator(".reference-ticker");
  const track = page.locator(".reference-ticker-track");
  await expect(ticker).toBeVisible();
  await expect(track).toBeVisible();

  const computed = await track.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      fontSize: style.fontSize,
      fontWeight: style.fontWeight,
      gap: style.gap,
      animationDuration: style.animationDuration,
    };
  });

  expect(computed).toEqual(metrics);
  await expect(ticker).toHaveScreenshot(`ticker-${name}.png`, {
    animations: "disabled",
    caret: "hide",
    maxDiffPixelRatio: 0.015,
  });
});
