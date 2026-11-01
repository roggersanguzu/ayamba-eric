import { test, expect, type Cookie } from "@playwright/test";
import { mediaSlots, resolveMedia } from "../../src/lib/site-media";
import { validProfile } from "../../src/lib/validation";
import { defaultSiteData } from "../../src/lib/defaults";

test("media validation only accepts known placements and safe image sources", () => {
  const asset = {
    src: "/images/eric-profile.webp",
    alt: "Eric Ayamba",
    caption: "Professional portrait",
  };
  expect(validProfile({ media: { "photo.work.0": asset } })).toBeNull();
  expect(validProfile({ media: {} })).toBeNull();
  for (const media of [
    null,
    [],
    { "unknown.slot": asset },
    { "photo.work.0": { ...asset, src: "javascript:alert(1)" } },
    {
      "photo.work.0": { ...asset, src: "https://untrusted.example/photo.png" },
    },
    { "photo.work.0": { ...asset, src: "/images/../../.env" } },
    { "photo.work.0": { ...asset, alt: "" } },
    { "photo.work.0": { ...asset, position: "expression(alert(1))" } },
  ])
    expect(validProfile({ media })).not.toBeNull();
  expect(new Set(mediaSlots.map((slot) => slot.key)).size).toBe(
    mediaSlots.length,
  );
  expect(resolveMedia(undefined, "photo.work.0").src).toBe(
    "/images/eric-profile.webp",
  );
});

test("all navigation submenus reach their sections and Experience includes the CV", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  for (const label of [
    "Home",
    "About",
    "Experience",
    "Projects",
    "Insights",
    "Contact",
  ]) {
    const trigger = nav.getByRole("button", {
      name: `Open ${label} submenu`,
      exact: true,
    });
    await trigger.focus();
    await page.keyboard.press("ArrowDown");
    const group = nav.getByRole("group", { name: `${label} sections` });
    await expect(group).toBeVisible();
    for (const link of await group.getByRole("link").all()) {
      const href = await link.getAttribute("href");
      if (href?.startsWith("#"))
        await expect(page.locator(href)).toHaveCount(1);
    }
    if (label === "Experience")
      for (const name of [
        "Work experience",
        "Leadership",
        "Skills",
        "Certifications",
        "Awards",
        "Conferences",
        "Languages",
        "Interests",
        "Download CV",
      ])
        await expect(
          group.getByRole("link", { name, exact: true }),
        ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await expect(group).not.toBeVisible();
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await nav.getByRole("button", { name: "Open Experience submenu" }).click();
  await nav
    .getByRole("group", { name: "Experience sections" })
    .getByRole("link", { name: "Conferences", exact: true })
    .click();
  await expect(page).toHaveURL(/#conferences$/);
  await expect(page.locator("#conferences")).toBeInViewport();
  await expect(page.locator("#primary-nav")).not.toBeVisible();
});

test.describe("admin media library", () => {
  let cookies: Cookie[] = [];
  test.beforeAll(async ({ playwright, baseURL }) => {
    test.skip(
      !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD,
      "Admin credentials required",
    );
    const session = await playwright.request.newContext({ baseURL });
    const response = await session.post("/api/auth/login", {
      data: {
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
      },
    });
    expect(response.ok()).toBeTruthy();
    cookies = (await session.storageState()).cookies;
    await session.dispose();
  });
  test.beforeEach(async ({ context }) => {
    await context.addCookies(cookies);
  });

  test("editor keeps drafts across sections, uploads, publishes, retries and restores defaults", async ({
    page,
  }) => {
    await page.goto("/admin");
    let fail = false;
    let published: Record<string, unknown> = {};
    await page.route("**/api/admin/site", async (route) => {
      if (route.request().method() !== "PUT") return route.continue();
      const payload = route.request().postDataJSON();
      expect(validProfile(payload)).toBeNull();
      if (fail)
        return route.fulfill({
          status: 503,
          json: { error: "Media save unavailable. Please retry." },
        });
      published = payload.media;
      await route.fulfill({
        json: { data: { ...defaultSiteData, media: published } },
      });
    });
    await page
      .getByRole("button", { name: "Media library", exact: true })
      .click();
    await page
      .getByRole("combobox", { name: "Filter media by section" })
      .selectOption("Experience");
    await page
      .getByRole("navigation", { name: "Image placements" })
      .getByRole("button")
      .first()
      .click();
    await expect(page.locator(".media-preview img")).toHaveAttribute(
      "src",
      "/images/eric-profile.webp",
    );
    await page
      .getByRole("textbox", { name: "Placement caption" })
      .fill("Eric's professional portrait.");
    await expect(page.locator(".studio-save-status")).toHaveText(
      "Unsaved changes",
    );
    await page
      .getByRole("navigation", { name: "Studio sections" })
      .getByRole("button", { name: "Overview", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Media library", exact: true })
      .click();
    await expect(
      page.getByRole("textbox", { name: "Placement caption" }),
    ).toHaveValue("Eric's professional portrait.");
    fail = true;
    await page.getByRole("button", { name: "Publish media changes" }).click();
    await expect(page.locator("main").getByRole("alert")).toContainText(
      "Media save unavailable",
    );
    fail = false;
    await page.getByRole("button", { name: "Publish media changes" }).click();
    await expect(page.locator("main").getByRole("status")).toContainText(
      "Media saved",
    );
    expect(published).toHaveProperty(["photo.work.0"]);
    await page.route("**/api/admin/upload", (route) =>
      route.fulfill({
        json: {
          url: "https://res.cloudinary.com/demo/image/upload/sample.jpg",
        },
      }),
    );
    await page.getByLabel("Upload placement image").setInputFiles({
      name: "portrait.png",
      mimeType: "image/png",
      buffer: Buffer.from("verification-image"),
    });
    await expect(
      page.getByRole("textbox", { name: "Placement image URL" }),
    ).toHaveValue("https://res.cloudinary.com/demo/image/upload/sample.jpg");
    await page.getByRole("button", { name: "Publish media changes" }).click();
    await page
      .getByRole("button", { name: "Restore this placement's default" })
      .click();
    await expect(
      page.getByRole("textbox", { name: "Placement image URL" }),
    ).toHaveValue("/images/eric-profile.webp");
    await page.getByRole("button", { name: "Publish media changes" }).click();
    expect(published).not.toHaveProperty(["photo.work.0"]);
    await page.setViewportSize({ width: 375, height: 850 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    await page.screenshot({
      path: "test-results/admin-media-mobile.png",
      fullPage: true,
    });
  });

  test("saved media persists and reaches server-rendered photos, gallery and logos", async ({
    page,
  }) => {
    // Only run real persistence checks against the explicitly isolated QA database.
    test.skip(
      !process.env.MEDIA_QA_DATABASE,
      "An isolated media QA database is required",
    );
    const current = await page.request.get("/api/admin/site");
    expect(current.ok()).toBeTruthy();
    const original = (await current.json()).data.media || {};
    const overrides = {
      ...original,
      "photo.work.0": {
        src: "/images/eric-head.webp",
        alt: "Eric Ayamba professional portrait verification",
        caption: "Eric's work portrait",
      },
      "photo.gallery.0": {
        src: "/images/eric-profile.webp",
        alt: "Eric Ayamba gallery verification",
        caption: "Eric's portrait in the photo journal",
      },
      "logo.jasper": {
        src: "/images/organizations/usiu.png",
        alt: "Test logo placement",
        caption: "Isolated QA logo",
      },
    };
    try {
      const saved = await page.request.put("/api/admin/site", {
        data: { media: overrides },
      });
      expect(saved.ok()).toBeTruthy();
      const reloaded = await page.request.get("/api/admin/site");
      expect((await reloaded.json()).data.media).toEqual(overrides);
      await page.goto("/");
      await expect(
        page.locator('[data-photo-context="work"] .photo-carousel-frame img'),
      ).toHaveAttribute(
        "alt",
        "Eric Ayamba professional portrait verification",
      );
      await expect(
        page.locator("#jasper .organization-logo img"),
      ).toHaveAttribute("alt", "Test logo placement");
      await page.locator("#gallery").scrollIntoViewIfNeeded();
      const opener = page.getByRole("button", {
        name: "Enlarge photo: Eric's portrait in the photo journal",
      });
      await opener.click();
      await expect(
        page.getByRole("dialog", { name: "Photo viewer" }).locator("img"),
      ).toHaveAttribute("alt", "Eric Ayamba gallery verification");
      await page.keyboard.press("Escape");
      const bad = await page.request.put("/api/admin/site", {
        data: {
          media: {
            "photo.work.0": {
              src: "https://untrusted.example/a.jpg",
              alt: "Bad source",
              caption: "Invalid",
            },
          },
        },
      });
      expect(bad.status()).toBe(400);
    } finally {
      const restored = await page.request.put("/api/admin/site", {
        data: { media: original },
      });
      expect(restored.ok()).toBeTruthy();
    }
  });
});
