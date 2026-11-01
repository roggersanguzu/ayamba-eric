import { test, expect } from "@playwright/test";
import { defaultSiteData } from "../../src/lib/defaults";
import {
  projectImagery,
  reservedSitePhotos,
} from "../../src/lib/project-imagery";

test("project allocation avoids shared category photos and duplicate uploads", () => {
  const used = new Set<string>();
  for (const project of defaultSiteData.projects) {
    const photo = projectImagery(project, used);
    expect(photo, project.title).not.toBeNull();
    expect(reservedSitePhotos).not.toContain(photo!.src);
  }
  expect(used.size).toBe(defaultSiteData.projects.length);
  const projects = defaultSiteData.projects.filter(
    (project) => project.category === "Education",
  );
  const duplicate = "/images/jasper-school.webp";
  const assigned = new Set<string>();
  const first = projectImagery({ ...projects[0], image: duplicate }, assigned);
  const second = projectImagery({ ...projects[1], image: duplicate }, assigned);
  expect(first?.src).not.toBe(second?.src);
  expect(first?.context).not.toBe(second?.context);
  const stock = projectImagery({
    ...projects[0],
    image: "/images/context/books.webp",
  });
  expect(stock?.src).not.toContain("/context/");
});

test("public imagery uses local client photographs and organization logos", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page.getByRole("status", { name: "Loading portfolio" })).toHaveCount(0);
  const sources = await page
    .locator("main img:not(dialog img)")
    .evaluateAll((images) =>
      images.map((image) => {
        const url = new URL((image as HTMLImageElement).src, location.href);
        return url.searchParams.get("url") || url.pathname;
      }),
    );
  expect(sources.length).toBeGreaterThan(20);
  const photos = sources.filter(
    (source) =>
      !source.includes("/organizations/") && source !== "/images/jasper.jpeg",
  );
  expect(new Set(photos).size).toBe(photos.length);
  for (const source of new Set(sources)) {
    expect(source).toMatch(
      /^\/images\/(journey\/[^/]+\.webp|organizations\/[^/]+|jasper-school\.webp|jasper\.jpeg|eric-profile\.webp)$/,
    );
    const response = await request.get(source);
    expect(response.ok(), source).toBeTruthy();
  }
  await expect(page.locator(".jasper-feature-photo img")).toHaveCount(1);
  const emblem = page.locator("#jasper .organization-logo img");
  await expect(emblem).toHaveAttribute("src", "/images/jasper.jpeg");
  await expect(emblem).toHaveAttribute("alt", "Jasper Primary School logo");
  await emblem.scrollIntoViewIfNeeded();
  await expect.poll(() => emblem.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
});
