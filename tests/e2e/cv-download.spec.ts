import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("navigation downloads Eric's supplied CV on desktop and mobile", async ({
  page,
  request,
}) => {
  const response = await request.get("/Eric%20Ayamba-CV.pdf");
  expect(response.ok()).toBeTruthy();
  expect(response.headers()["content-type"]).toContain("application/pdf");
  const supplied = await readFile("public/Eric Ayamba-CV.pdf");
  expect(await response.body()).toEqual(supplied);
  for (const width of [1440, 1250, 1024, 981, 768, 375, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    if (width <= 980)
      await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page.getByRole("button", { name: "Work Portfolio", exact: true }).click();
    const link = page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Download CV" });
    await expect(link).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `width ${width}`,
    ).toBeTruthy();
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      link.click(),
    ]);
    expect(download.suggestedFilename()).toBe("Eric Ayamba-CV.pdf");
    expect(await download.failure()).toBeNull();
    expect(await readFile((await download.path())!)).toEqual(supplied);
  }
});
