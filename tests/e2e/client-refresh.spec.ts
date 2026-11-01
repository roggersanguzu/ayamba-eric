import { test, expect } from "@playwright/test";

test("mobile menu is compact, single-column and animates in both directions", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await expect(nav).toBeVisible();
  await expect(nav).toHaveCSS("flex-direction", "column");
  await expect(nav).not.toHaveAttribute("inert", "");
  const links = nav.locator(":scope > a");
  await expect(links).toHaveCount(6);
  const boxes = await links.evaluateAll((nodes) =>
    nodes.map((node) => {
      const b = node.getBoundingClientRect();
      return { x: b.x, y: b.y, h: b.height };
    }),
  );
  for (let index = 1; index < boxes.length; index++) {
    expect(Math.abs(boxes[index].x - boxes[0].x)).toBeLessThan(1);
    expect(boxes[index].y - boxes[index - 1].y).toBeLessThan(48);
  }
  expect(
    await nav.evaluate((node) => getComputedStyle(node).transitionDuration),
  ).not.toBe("0s");
  await page.screenshot({ path: "test-results/client-mobile-menu.png" });
  await page.getByRole("button", { name: "Close navigation menu" }).click();
  await expect(nav).toHaveCSS("pointer-events", "none");
  await expect(nav).not.toBeVisible();
  await expect(page.locator("#primary-nav")).toHaveAttribute("inert", "");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await nav.getByRole("link", { name: "Experience", exact: true }).click();
  await expect(nav).not.toBeVisible();
  await expect(page.locator("#work h2")).toBeInViewport();
});

test("graduation hero changes photos, pauses and respects reduced motion", async ({
  page,
}) => {
  await page.goto("/");
  const hero = page.locator(".hero-landing");
  await expect(hero.getByRole("heading", { level: 1 })).toContainText(
    "Eric Ayamba",
  );
  await expect(hero.locator(".hero-scene.is-current img")).toHaveAttribute(
    "alt",
    /holding his Top Student/,
  );
  await expect
    .poll(() =>
      hero
        .locator(".hero-scene.is-current img")
        .evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
  await page.getByRole("button", { name: "Next hero photo" }).click();
  await expect(
    page.getByRole("button", { name: "Show hero photo 2" }),
  ).toHaveAttribute("aria-current", "true");
  await page.getByRole("button", { name: "Previous hero photo" }).click();
  await expect(
    page.getByRole("button", { name: "Show hero photo 1" }),
  ).toHaveAttribute("aria-current", "true");
  await page.getByRole("button", { name: "Pause hero slideshow" }).click();
  await expect(
    page.getByRole("button", { name: "Play hero slideshow" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(hero.locator(".hero-scene.is-current img")).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(hero.locator(".hero-scene.is-current img")).toHaveCSS(
    "animation-name",
    "none",
  );
  await page.getByRole("button", { name: "Next hero photo" }).click();
  await expect(
    page.getByRole("button", { name: "Show hero photo 2" }),
  ).toHaveAttribute("aria-current", "true");
});

test("hero automatically advances while inactive and stops when paused", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/");
  await page.mouse.move(0, 0);
  await expect(page.locator(".hero-landing")).not.toHaveClass(/motion-paused/);
  await page.clock.fastForward(8200);
  await expect(
    page.getByRole("button", { name: "Show hero photo 2" }),
  ).toHaveAttribute("aria-current", "true");
  await page.getByRole("button", { name: "Pause hero slideshow" }).click();
  await page.mouse.move(0, 0);
  await page.getByRole("link", { name: "Eric Ayamba home" }).focus();
  await page.clock.fastForward(18000);
  await expect(
    page.getByRole("button", { name: "Show hero photo 2" }),
  ).toHaveAttribute("aria-current", "true");
});

test("organization logos load and moving shortcuts reach visible experience", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Pause organization animation" })
    .click();
  const shortcut = page
    .locator(".organization-rail-group")
    .first()
    .getByRole("link")
    .filter({ hasText: "Financial Sector Deepening Africa" });
  await shortcut.focus();
  const destination = await shortcut.getAttribute("href");
  await shortcut.click();
  const role = page.locator(destination!);
  await expect(role.getByRole("heading")).toHaveText(
    "Early Stage Finance Intern",
  );
  await expect(role.getByRole("heading")).toBeInViewport();
  await expect(role.locator("ul")).toBeVisible();
  for (const section of ["#work .work-entry", "#education article"]) {
    for (const card of await page.locator(section).all()) {
      const image = card.locator(".organization-logo img");
      if (!(await image.count())) continue;
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0);
    }
  }
  await expect(page.locator("#projects .jasper-feature")).toHaveCount(1);
  await expect(page.locator("#projects h3")).toContainText(
    "Jasper Primary School",
  );
  await expect(page.locator("#education")).toContainText("3.924 / 4.00 CGPA");
  await expect(
    page
      .locator('.work-entry .organization-logo[data-organization="fsd"]')
      .first(),
  ).toHaveCSS("background-color", "rgb(20, 62, 55)");
  await expect(
    page
      .locator('.work-entry .organization-logo[data-organization="ala"]')
      .first(),
  ).toHaveCSS("background-color", "rgb(74, 31, 42)");
});

test("new hero, glass cards and navigation fit mobile and desktop in both themes", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const theme of ["dark", "light"]) {
    await page.evaluate((value) => {
      document.documentElement.dataset.theme = value;
      window.dispatchEvent(new Event("portfolio-theme"));
    }, theme);
    for (const width of [320, 375, 768, 981, 1024, 1250, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${theme} at ${width}`,
      ).toBeTruthy();
      await expect(
        page.locator("header").getByRole("link", { name: "Download CV" }),
      ).toBeVisible();
    }
    await page.locator("#home").scrollIntoViewIfNeeded();
    await page.screenshot({ path: `test-results/client-hero-${theme}.png` });
  }
  await page.setViewportSize({ width: 375, height: 900 });
  await page.locator("#home").scrollIntoViewIfNeeded();
  await page.screenshot({
    path: "test-results/client-hero-mobile.png",
    fullPage: false,
  });
  expect(errors).toEqual([]);
});
