import { test, expect } from "@playwright/test";
test("dark is the first-visit default and theme choices persist", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Switch to dark theme" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("circular portrait, both themes and responsive cards remain within viewport", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator(".portrait-disc")).toBeVisible();
  for (const theme of ["dark", "light"]) {
    await page.evaluate((t) => {
      document.documentElement.dataset.theme = t;
      window.dispatchEvent(new Event("portfolio-theme"));
    }, theme);
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${theme} width ${width}`,
      ).toBeTruthy();
      const box = await page.locator(".portrait-disc").boundingBox();
      expect(Math.abs(box!.width - box!.height)).toBeLessThan(2);
    }
    await page.screenshot({ path: `test-results/redesign-${theme}.png` });
  }
  expect(errors).toEqual([]);
});
test("reduced motion keeps content visible and ordinary scrolling reveals stories", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero")).toBeVisible();
  expect(await page.locator(".scroll-reveal").count()).toBe(0);
  await page.locator("#education").scrollIntoViewIfNeeded();
  await expect(page.locator(".education-timeline")).toHaveCSS("opacity", "1");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.reload();
  await expect(page.locator(".hero")).toBeVisible();
  await page.locator(".journal-grid").scrollIntoViewIfNeeded();
  await expect(page.locator(".journal-grid > a").first()).toHaveClass(
    /is-visible/,
  );
});
