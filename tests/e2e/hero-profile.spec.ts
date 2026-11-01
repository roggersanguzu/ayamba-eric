import { test, expect } from "@playwright/test";
import { heroBiography } from "../../src/lib/hero-biography";
import { validProfile } from "../../src/lib/validation";

test("biography validation accepts complete sections and rejects malformed content", () => {
  expect(validProfile({ heroSections: heroBiography })).toBeNull();
  for (const heroSections of [
    null,
    [],
    "biography",
    [{ title: "", body: "Text" }],
    [{ title: "Title", body: 42 }],
    Array(9).fill(heroBiography[0]),
  ]) {
    expect(validProfile({ heroSections })).not.toBeNull();
  }
});

test("the full editable biography is preserved in About with readable subsections", async ({
  page,
}) => {
  await page.goto("/");
  const articles = page.locator("#about .about-biography article");
  await expect(articles).toHaveCount(5);
  for (const article of await articles.all()) {
    await expect(article.getByRole("heading")).toBeAttached();
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".hero-background-image").first()).toHaveCSS(
    "animation-name",
    "none",
  );
});

test("admin can publish, reload and restore hero accordion text", async ({
  page,
}) => {
  test.skip(
    !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD,
    "Admin credentials required",
  );
  const login = await page.request.post("/api/auth/login", {
    data: {
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    },
  });
  expect(login.ok()).toBeTruthy();
  await page.goto("/admin");
  await page
    .getByRole("button", { name: "Profile & story", exact: true })
    .click();
  const original = [];
  for (let index = 1; index <= 5; index++) {
    original.push({
      title: await page
        .getByLabel(`Accordion ${index} heading`, { exact: true })
        .inputValue(),
      body: await page
        .getByLabel(`Accordion ${index} text`, { exact: true })
        .inputValue(),
    });
  }
  const marker = `Biography publishing check ${Date.now()}`;
  try {
    await page
      .getByLabel("Accordion 1 heading", { exact: true })
      .fill("Purpose & policy");
    await page
      .getByLabel("Accordion 1 text", { exact: true })
      .fill(`${original[0].body}\n\n${marker}`);
    await page.getByRole("button", { name: "Save & publish profile" }).click();
    await expect(
      page.getByText("Profile saved. Your changes are live.", { exact: true }),
    ).toBeVisible();
    await page.reload();
    await page
      .getByRole("button", { name: "Profile & story", exact: true })
      .click();
    await expect(
      page.getByLabel("Accordion 1 heading", { exact: true }),
    ).toHaveValue("Purpose & policy");
    await expect(
      page.getByLabel("Accordion 1 text", { exact: true }),
    ).toHaveValue(`${original[0].body}\n\n${marker}`);
    await page.goto("/");
    await expect(
      page.locator("#about .about-biography article").first(),
    ).toContainText(marker);
    const invalid = await page.request.put("/api/admin/site", {
      data: { heroSections: [{ title: "Bad section", body: 42 }] },
    });
    expect(invalid.status()).toBe(400);
  } finally {
    const restored = await page.request.put("/api/admin/site", {
      data: { heroSections: original },
    });
    expect(restored.ok()).toBeTruthy();
  }
});

test("projects and editorial sections have working photographs across screen sizes", async ({
  page,
}) => {
  await page.goto("/");
  const projects = page.locator(".jasper-feature");
  expect(await projects.count()).toBeGreaterThan(0);
  await expect(page.locator(".jasper-feature-photo img")).toHaveCount(
    await projects.count(),
  );
  for (const selector of [
    "#about",
    "#education",
    ".work-toolkit",
    "#journal",
    "#contact",
  ]) {
    const photo = page.locator(`${selector} img`).first();
    await photo.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        photo.evaluate((image: HTMLImageElement) => image.naturalWidth),
      )
      .toBeGreaterThan(0);
  }
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `width ${width}`,
    ).toBeTruthy();
  }
});
