import { test, expect } from "@playwright/test";
import { photoLibrary } from "../../src/lib/photo-library";

test("the complete photo library assigns each source to one context, including every carousel slide", () => {
  const photos = Object.values(photoLibrary).flat();
  expect(photos.length).toBe(31);
  expect(new Set(photos.map((photo) => photo.src)).size).toBe(photos.length);
  expect(new Set(photos.map((photo) => photo.sourceId)).size).toBe(
    photos.length,
  );
  for (const context of ["education", "hero", "conferences"])
    expect(photoLibrary[context]).toHaveLength(3);
});

test("three-photo carousels load all slides, wrap, support keyboard and enlarge without cropping", async ({
  page,
}) => {
  await page.goto("/");
  const carousels = page.locator(
    '.photo-carousel[aria-roledescription="carousel"]',
  );
  await expect(carousels).toHaveCount(2);
  for (const carousel of await carousels.all()) {
    const label = (await carousel.getAttribute("aria-label"))!;
    const photos = new Set<string>();
    const next = carousel.getByRole("button", {
      name: `Next photo in ${label}`,
      exact: true,
    });
    const image = carousel.locator(".photo-carousel-frame img");
    for (let index = 0; index < 3; index++) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate((element: HTMLImageElement) => element.naturalWidth),
        )
        .toBeGreaterThan(0);
      await expect(image).toHaveCSS("object-fit", "contain");
      photos.add((await image.getAttribute("src"))!);
      await next.click();
    }
    expect(photos.size).toBe(3);
    await expect(
      carousel.getByRole("button", {
        name: `Photo 1 of 3 in ${label}`,
        exact: true,
      }),
    ).toHaveAttribute("aria-current", "true");
    await next.focus();
    await page.keyboard.press("ArrowLeft");
    await expect(
      carousel.getByRole("button", {
        name: `Photo 3 of 3 in ${label}`,
        exact: true,
      }),
    ).toHaveAttribute("aria-current", "true");
  }
  const education = page.locator('[data-photo-context="education"]');
  const opener = education.getByRole("button", {
    name: "Enlarge photo: Education and growth",
    exact: true,
  });
  await opener.click();
  const viewer = page.getByRole("dialog", {
    name: "Education and growth: enlarged photo",
    exact: true,
  });
  await expect(viewer).toBeVisible();
  await expect(viewer.locator("img")).toHaveCSS("object-fit", "contain");
  const before = await viewer.locator("img").getAttribute("src");
  await page.keyboard.press("ArrowRight");
  await expect(viewer.locator("img")).not.toHaveAttribute("src", before!);
  await page.keyboard.press("Escape");
  await expect(viewer).not.toBeVisible();
  await expect(opener).toBeFocused();
});

test("touch navigation, reduced motion and mobile photo frames remain usable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const education = page.locator('[data-photo-context="education"]');
  const frame = education.locator(".photo-carousel-frame");
  await frame.scrollIntoViewIfNeeded();
  const before = await frame.locator("img").getAttribute("src");
  await frame.dispatchEvent("pointerdown", {
    clientX: 250,
    pointerType: "touch",
  });
  await frame.dispatchEvent("pointerup", { clientX: 80, pointerType: "touch" });
  await frame.dispatchEvent("click");
  await expect(frame.locator("img")).not.toHaveAttribute("src", before!);
  await expect(
    page.getByRole("dialog", {
      name: "Education and growth: enlarged photo",
      exact: true,
    }),
  ).not.toBeVisible();
  await expect(frame.locator("img")).toHaveCSS("animation-name", "none");
  for (const width of [320, 375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `width ${width}`,
    ).toBeTruthy();
  }
});
