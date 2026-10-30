import { test, expect } from "@playwright/test";
import { defaultSiteData } from "../../src/lib/defaults";
import { validProfile, validProject } from "../../src/lib/validation";

test.beforeEach(async ({ page }) => {
  test.skip(
    !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD,
    "Admin credentials required",
  );
  const response = await page.request.post("/api/auth/login", {
    data: {
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    },
  });
  expect(response.ok()).toBeTruthy();
  await page.goto("/admin");
  await expect(
    page.getByRole("heading", { name: "Make your next chapter count." }),
  ).toBeVisible();
});

test("studio navigation, both themes and mobile layouts remain usable", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await page.screenshot({
    path: "test-results/studio-overview-light.png",
    fullPage: true,
  });
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await page.screenshot({
    path: "test-results/studio-overview-dark.png",
    fullPage: true,
  });
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const section of [
      "Overview",
      "Profile & story",
      "Education",
      "Projects",
    ]) {
      await page
        .getByRole("navigation", { name: "Studio sections" })
        .getByRole("button", { name: section, exact: section !== "Projects" })
        .click();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${section} at ${width}`,
      ).toBeTruthy();
    }
    await expect(
      page.getByRole("button", { name: "Sign out", exact: true }),
    ).toBeVisible();
    const titleBox = await page
      .locator(".project-admin-item h3")
      .first()
      .boundingBox();
    expect(titleBox!.width).toBeGreaterThan(120);
    await expect(page.locator(".project-admin-thumb").first()).toBeVisible();
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await page.screenshot({
    path: "test-results/studio-projects-mobile.png",
    fullPage: true,
  });
  expect(errors).toEqual([]);
});

test("profile drafts survive navigation, failed saves can retry, education and uploads publish", async ({
  page,
}) => {
  // Intercept writes so browser verification never changes the real portfolio.
  let fail = true;
  await page.route("**/api/admin/site", async (route) => {
    if (route.request().method() !== "PUT") return route.continue();
    expect(validProfile(route.request().postDataJSON())).toBeNull();
    if (fail)
      return route.fulfill({
        status: 503,
        json: { error: "Save unavailable. Try again." },
      });
    await route.fulfill({ json: { data: route.request().postDataJSON() } });
  });
  await page
    .getByRole("button", { name: "Profile & story", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Full name", exact: true })
    .fill("Eric Ayamba Test");
  await expect(page.locator(".studio-save-status")).toHaveText(
    "Unsaved changes",
  );
  await page.getByRole("button", { name: "Education", exact: true }).click();
  await page
    .getByRole("button", { name: "Profile & story", exact: true })
    .click();
  await expect(
    page.getByRole("textbox", { name: "Full name", exact: true }),
  ).toHaveValue("Eric Ayamba Test");
  await page.getByRole("button", { name: "Save & publish profile" }).click();
  await expect(page.locator("main").getByRole("alert")).toHaveText(
    "Save unavailable. Try again.",
  );
  fail = false;
  await page.getByRole("button", { name: "Save & publish profile" }).click();
  await expect(page.getByRole("status")).toContainText("Profile saved");
  await expect(page.locator(".studio-save-status")).toHaveText(
    "All changes saved",
  );
  await page.route("**/api/admin/upload", (route) =>
    route.fulfill({
      json: { url: "https://res.cloudinary.com/demo/image/upload/sample.jpg" },
    }),
  );
  await page.getByLabel("Upload profile portrait").setInputFiles({
    name: "portrait.png",
    mimeType: "image/png",
    buffer: Buffer.from("test-image"),
  });
  await expect(page.getByRole("status")).toContainText("Uploaded");
  await expect(page.locator(".studio-save-status")).toHaveText(
    "Unsaved changes",
  );
  await page.getByRole("button", { name: "Save & publish profile" }).click();
  await page.getByRole("button", { name: "Education", exact: true }).click();
  const count = await page
    .getByRole("textbox", { name: "qualification", exact: true })
    .count();
  await page.getByRole("button", { name: "Add education" }).click();
  await expect(
    page.getByRole("textbox", { name: "qualification", exact: true }),
  ).toHaveCount(count + 1);
  await page
    .getByRole("textbox", { name: "qualification", exact: true })
    .last()
    .fill("Community leadership");
  await page
    .getByRole("textbox", { name: "institution", exact: true })
    .last()
    .fill("Test institution");
  await page.getByRole("button", { name: "Save & publish education" }).click();
  await expect(page.getByRole("status")).toContainText("Education saved");
  await page.screenshot({
    path: "test-results/studio-education.png",
    fullPage: true,
  });
});

test("project search, create, edit, discard and delete work through the editor", async ({
  page,
}) => {
  let projects = [...defaultSiteData.projects];
  await page.route("**/api/admin/site**", async (route) => {
    const method = route.request().method();
    if (method === "POST") {
      expect(validProject(route.request().postDataJSON())).toBeNull();
      projects.push({ ...route.request().postDataJSON(), id: "studio-test" });
    } else if (method === "PUT")
      projects = projects.map((item) =>
        item.id === "studio-test"
          ? { ...item, ...route.request().postDataJSON() }
          : item,
      );
    else if (method === "DELETE")
      projects = projects.filter((item) => item.id !== "studio-test");
    else return route.continue();
    await route.fulfill({ json: { data: { ...defaultSiteData, projects } } });
  });
  await page.getByRole("button", { name: "Create an initiative" }).click();
  await page
    .getByRole("textbox", { name: "Project title", exact: true })
    .fill("Studio verification story");
  await page
    .getByRole("textbox", { name: "Short introduction", exact: true })
    .fill("A community-led education initiative.");
  await page
    .getByRole("textbox", { name: "Detailed story", exact: true })
    .fill("A detailed story for browser verification.");
  await page.getByRole("button", { name: "Publish initiative" }).click();
  await expect(page.getByRole("status")).toContainText("Initiative saved");
  await page
    .getByRole("textbox", { name: "Search initiatives" })
    .fill("Studio verification");
  const item = page.locator(".project-admin-item");
  await expect(item).toHaveCount(1);
  await item.getByRole("button", { name: "Edit", exact: true }).click();
  await page
    .getByRole("textbox", { name: "Project title", exact: true })
    .fill("Updated studio story");
  await page.getByRole("button", { name: "Publish initiative" }).click();
  await page
    .getByRole("textbox", { name: "Search initiatives" })
    .fill("Updated studio");
  await expect(item.getByRole("heading")).toHaveText("Updated studio story");
  await item.getByRole("button", { name: "Edit", exact: true }).click();
  await page
    .getByRole("textbox", { name: "Project title", exact: true })
    .fill("Unsaved draft");
  page.once("dialog", (dialog) => dialog.dismiss());
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(page.locator(".studio-editor")).toBeVisible();
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(page.locator(".studio-editor")).not.toBeVisible();
  page.once("dialog", (dialog) => dialog.accept());
  await item.getByRole("button", { name: "Delete", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "No matching initiatives" }),
  ).toBeVisible();
});

test("inbox recovers from errors, searches messages and provides reply links", async ({
  page,
}) => {
  let fail = true;
  await page.route("**/api/admin/messages", (route) =>
    route.fulfill(
      fail
        ? { status: 503, json: { error: "Inbox temporarily unavailable" } }
        : {
            json: {
              messages: [
                {
                  _id: "test",
                  name: "Community Partner",
                  email: "partner@example.org",
                  subject: "School partnership",
                  message: "Let us collaborate on education.",
                  createdAt: "2026-10-29T09:00:00Z",
                },
              ],
            },
          },
    ),
  );
  await page
    .getByRole("button", { name: "Contact inbox", exact: true })
    .click();
  await expect(page.locator("main").getByRole("alert")).toHaveText(
    "Inbox temporarily unavailable",
  );
  fail = false;
  await page.getByRole("button", { name: "Refresh inbox" }).click();
  await expect(
    page.getByRole("heading", { name: "Community Partner" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /partner@example.org/ }),
  ).toHaveAttribute("href", "mailto:partner@example.org");
  await page
    .getByRole("textbox", { name: "Search messages" })
    .fill("no matching sender");
  await expect(
    page.getByRole("heading", { name: "No matching messages" }),
  ).toBeVisible();
  await page
    .getByRole("textbox", { name: "Search messages" })
    .fill("education");
  await expect(
    page.getByRole("heading", { name: "Community Partner" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
  await expect(page).toHaveURL(/\/admin\/login/);
});
