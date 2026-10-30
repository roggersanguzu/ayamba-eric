import { test, expect } from "@playwright/test";
import { defaultSiteData } from "../../src/lib/defaults";
import { projectImagery, reservedSitePhotos } from "../../src/lib/project-imagery";

test("project allocation avoids shared category photos and duplicate uploads", () => {
  const used = new Set<string>();
  for (const project of defaultSiteData.projects) {
    const photo = projectImagery(project, used);
    expect(photo, project.title).not.toBeNull();
    expect(reservedSitePhotos).not.toContain(photo!.src);
  }
  expect(used.size).toBe(defaultSiteData.projects.length);
  const projects = defaultSiteData.projects.filter(project => project.category === "Education");
  const duplicate = "/images/jasper-school.webp";
  const assigned = new Set<string>();
  const first = projectImagery({ ...projects[0], image: duplicate }, assigned);
  const second = projectImagery({ ...projects[1], image: duplicate }, assigned);
  expect(first?.src).toBe(duplicate);
  expect(second?.src).not.toBe(duplicate);
});

test("public page uses each photograph once and loads every card image", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  const images = page.locator("main img:not(dialog img)");
  const sources = await images.evaluateAll(elements => elements.map(element => {
    const url = new URL((element as HTMLImageElement).src, location.href);
    return url.searchParams.get("url") || url.pathname;
  }));
  expect(sources.length).toBeGreaterThan(20);
  expect(new Set(sources).size, "Every photo placement must have its own source").toBe(sources.length);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
    await expect(image).toHaveAttribute("alt", /\S/);
  }
  await expect(page.locator(".initiative-photo img")).toHaveCount(await page.locator(".initiative").count());
  expect(errors).toEqual([]);
});
