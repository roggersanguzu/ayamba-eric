import { test, expect } from "@playwright/test";

test("hero offers animated progressive reading with one panel open at a time", async ({ page }) => {
  await page.goto("/");
  const story = page.getByRole("button", { name: "Development, policy & purpose" });
  const skills = page.getByRole("button", { name: "Education & scholarship" });
  await expect(story).toHaveAttribute("aria-expanded", "false");
  await story.focus();
  await page.keyboard.press("Enter");
  await expect(story).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#hero-panel-0")).toBeVisible();
  await skills.click();
  await expect(story).toHaveAttribute("aria-expanded", "false");
  await expect(skills).toHaveAttribute("aria-expanded", "true");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("#hero-panel-1")).toHaveCSS("transition-duration", "0s");
  await skills.click();
  await expect(skills).toHaveAttribute("aria-expanded", "false");
});

test("portfolio directory supports keyboard, outside dismissal and every specific destination", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Work Portfolio", exact: true });
  await trigger.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("link", { name: "Work Experience" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  for (const [label, id] of [["Leadership", "leadership"], ["Certifications", "certifications"], ["Awards", "awards"], ["Conferences", "conferences"]]) {
    await trigger.click();
    await page.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`#${id}`)).toBeInViewport();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  }
  await trigger.click();
  await page.locator("#work-title").click();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("photo journal filters, loads local photos and restores focus after keyboard dismissal", async ({ page }) => {
  await page.goto("/#gallery");
  const gallery = page.locator("#gallery");
  await expect(gallery.locator(".journey-photo")).toHaveCount(6);
  await gallery.getByRole("button", { name: "Community", exact: true }).click();
  await expect(gallery.locator(".journey-photo")).toHaveCount(2);
  const photo = gallery.locator(".journey-photo").first();
  await photo.click();
  const viewer = page.getByRole("dialog", { name: "Photo viewer" });
  await expect(viewer).toBeVisible();
  await expect.poll(() => viewer.locator("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  const original = await viewer.locator("img").getAttribute("alt");
  await page.keyboard.press("ArrowRight");
  await expect(viewer.locator("img")).not.toHaveAttribute("alt", original!);
  await page.keyboard.press("Escape");
  await expect(viewer).not.toBeVisible();
  await expect(photo).toBeFocused();
});
