import { test, expect } from "@playwright/test";

test("Work navigation opens CV experience separately from community projects", async ({
  page,
}) => {
  await page.goto("/");
  const projectCount = await page.locator("#projects .initiative").count();
  expect(projectCount).toBeGreaterThan(0);
  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  await navigation.getByRole("button", { name: "Work Portfolio", exact: true }).click();
  await navigation.getByRole("link", { name: "Work Experience", exact: true }).click();
  const section = page.locator("#work");
  await expect(section.getByRole("heading", { level: 2 })).toBeInViewport();
  await expect(navigation.getByRole("button", { name: "Work Portfolio", exact: true })).toHaveAttribute("data-active", "true");
  await expect(section.locator(".work-entry")).toHaveCount(11);
  await expect(section).toContainText("Jan 2025 to Present");
  await expect(section).toContainText("$14,000");
  await expect(section).toContainText(
    "Program Associate, Community Give Back Program",
  );
  await expect(section).toContainText("Google Data Analytics (2022)");
  await expect(section).toContainText("President, Scholar Council");
  const internship = section
    .locator(".work-entry")
    .filter({
      has: page.getByRole("heading", { name: "Finance Intern", exact: true }),
    });
  await internship.locator("summary").click();
  await expect(internship.getByText(/UGX 30 million/)).toBeVisible();
  await expect(internship.getByText(/500 staff/)).toBeVisible();
  await internship.locator("summary").click();
  await expect(internship.getByText(/UGX 30 million/)).not.toBeVisible();
  await expect(
    section.getByRole("link", { name: "Download the full CV" }),
  ).toHaveAttribute("download", "Eric Ayamba-CV.pdf");
  await navigation.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page.locator("#projects .initiative")).toHaveCount(projectCount);
});

test("Work section is responsive in both themes and reachable from mobile navigation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const theme of ["light", "dark"]) {
    await page.evaluate(
      (t) => (document.documentElement.dataset.theme = t),
      theme,
    );
    for (const width of [320, 375, 768, 981, 1024, 1250, 1251, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${theme} at ${width}`,
      ).toBeTruthy();
    }
    await page.locator("#work").scrollIntoViewIfNeeded();
    await page.screenshot({ path: `test-results/work-${theme}.png` });
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page.getByRole("button", { name: "Work Portfolio", exact: true }).click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Work Experience", exact: true })
    .click();
  await expect(
    page.getByRole("navigation", { name: "Main navigation" }),
  ).not.toBeVisible();
  await expect(page.locator("#work h2")).toBeInViewport();
  await page.screenshot({ path: "test-results/work-mobile.png" });
});
