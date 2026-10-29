import { test, expect } from "@playwright/test";

test("desktop Socials opens on hover and dismisses when leaving or clicking outside", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  const trigger = nav.getByRole("button", { name: "Socials", exact: true });
  const panel = nav.getByRole("group", { name: "Eric's social profiles" });
  await expect(panel).not.toBeVisible();
  await trigger.hover();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(panel).toBeVisible();
  await panel.getByRole("link", { name: "Instagram", exact: true }).hover();
  await expect(panel).toBeVisible();
  await expect(panel.getByRole("link")).toHaveCount(4);
  await page.getByRole("heading", { level: 1 }).hover();
  await expect(panel).not.toBeVisible();
  await trigger.hover();
  await page.getByRole("heading", { level: 1 }).click();
  await expect(panel).not.toBeVisible();
});

test("keyboard users can open Socials, reach links and dismiss with Escape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Socials", exact: true });
  const panel = page.getByRole("group", { name: "Eric's social profiles" });
  await trigger.focus();
  await page.keyboard.press("ArrowDown");
  await expect(
    panel.getByRole("link", { name: "LinkedIn", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    panel.getByRole("link", { name: "Instagram", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(panel).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test("touch users can toggle Socials without overflowing the small-screen navigation", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    viewport: { width: 320, height: 780 },
    hasTouch: true,
    isMobile: true,
  });
  const page = await context.newPage();
  try {
    await page.goto("/");
    await page.getByRole("button", { name: "Open navigation menu" }).tap();
    const trigger = page.getByRole("button", { name: "Socials", exact: true });
    const panel = page.getByRole("group", { name: "Eric's social profiles" });
    await expect(panel).not.toBeVisible();
    await trigger.tap();
    await expect(panel).toBeVisible();
    await expect(
      panel.getByRole("link", { name: "Facebook", exact: true }),
    ).toHaveAttribute("href", /facebook.com/);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    await page.screenshot({ path: "test-results/mobile-socials.png" });
    await trigger.tap();
    await expect(panel).not.toBeVisible();
  } finally {
    await context.close();
  }
});
