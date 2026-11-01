import { test, expect } from "@playwright/test";

test("the client navigation offers six direct destinations and an always-visible CV", async ({
  page,
}) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  for (const [label, id] of [
    ["Home", "home"],
    ["About", "about"],
    ["Experience", "work"],
    ["Projects", "projects"],
    ["Insights", "journal"],
    ["Contact", "contact"],
  ]) {
    const link = nav.getByRole("link", { name: label, exact: true });
    await expect(link).toHaveAttribute("href", `#${id}`);
    await link.click();
    await expect(page.locator(`#${id} h1, #${id} h2`).first()).toBeInViewport();
    await expect(
      page.locator("header").getByRole("link", { name: "Download CV" }),
    ).toBeVisible();
  }
});

test("photo journal filters, loads local photos and restores focus after keyboard dismissal", async ({
  page,
}) => {
  await page.goto("/#gallery");
  const gallery = page.locator("#gallery");
  await expect(gallery.locator(".journey-photo")).toHaveCount(4);
  await gallery.getByRole("button", { name: "Community", exact: true }).click();
  await expect(gallery.locator(".journey-photo")).toHaveCount(2);
  const photo = gallery.locator(".journey-photo").first();
  await photo.click();
  const viewer = page.getByRole("dialog", { name: "Photo viewer" });
  await expect(viewer).toBeVisible();
  await expect
    .poll(() =>
      viewer
        .locator("img")
        .evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
  const original = await viewer.locator("img").getAttribute("alt");
  await page.keyboard.press("ArrowRight");
  await expect(viewer.locator("img")).not.toHaveAttribute("alt", original!);
  await page.keyboard.press("Escape");
  await expect(viewer).not.toBeVisible();
  await expect(photo).toBeFocused();
});
