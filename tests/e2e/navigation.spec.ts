import { test, expect } from "@playwright/test";
test("mobile navigation retains inclusivity controls, social links and public contact details", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: "Open inclusivity controls" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await expect(
    nav.getByRole("link", { name: "LinkedIn", exact: true }),
  ).not.toBeVisible();
  await nav.getByRole("button", { name: "Socials", exact: true }).click();
  await expect(
    nav.getByRole("group", { name: "Eric's social profiles" }),
  ).toBeVisible();
  await expect(
    nav.getByRole("link", { name: "LinkedIn", exact: true }),
  ).toHaveAttribute("href", "https://www.linkedin.com/in/ericayamba");
  await expect(
    nav.getByRole("link", { name: "Instagram", exact: true }),
  ).toHaveAttribute("href", "https://www.instagram.com/ayamba2020/");
  await expect(
    nav.getByRole("link", { name: "Facebook", exact: true }),
  ).toHaveAttribute("href", /facebook.com/);
  await expect(
    nav.getByRole("link", { name: "X / Twitter", exact: true }),
  ).toHaveAttribute("href", "https://x.com/ericayamba");
  await expect(
    nav.getByRole("link", { name: "ayambaeric86@gmail.com" }),
  ).toHaveAttribute("href", "mailto:ayambaeric86@gmail.com");
  await expect(
    nav.getByRole("link", { name: "+254711567652" }),
  ).toHaveAttribute("href", "tel:+254711567652");
  await page.keyboard.press("Escape");
  await expect(
    nav.getByRole("button", { name: "Socials", exact: true }),
  ).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("Escape");
  await expect(nav).not.toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  await page.screenshot({ path: "test-results/compact-mobile-hero.png" });
});
test("inclusivity settings work, persist and reset", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open inclusivity controls" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: /Larger reading text/ }).click();
  await dialog.getByRole("button", { name: /Reduce motion/ }).click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-access-large",
    "true",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-access-motion",
    "true",
  );
  await dialog
    .getByRole("button", { name: "Close inclusivity controls" })
    .click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute(
    "data-access-large",
    "true",
  );
  await page.getByRole("button", { name: "Open inclusivity controls" }).click();
  await page.getByRole("button", { name: "Reset reading preferences" }).click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-access-large",
    "false",
  );
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});
test("manual carousel changes stories and cards can be opened by their heading", async ({
  page,
}) => {
  await page.goto("/");
  const title = page.locator(".story-slide b");
  const original = await title.textContent();
  await page.getByRole("button", { name: "Next community story" }).click();
  await expect(title).not.toHaveText(original!);
  await page.getByRole("button", { name: "Previous community story" }).click();
  await expect(title).toHaveText(original!);
  const card = page.locator(".initiative").first();
  await card.getByRole("heading").click();
  await expect(card.locator("details")).toHaveAttribute("open", "");
  await expect(page.locator(".contact-form input[type=email]")).toHaveAttribute(
    "placeholder",
    "ericayamba@gmail.com",
  );
});
test("login allows password visibility changes without changing the value", async ({
  page,
}) => {
  await page.goto("/admin/login");
  const password = page.getByLabel("Password", { exact: true });
  await password.fill("a-test-value");
  await expect(password).toHaveAttribute("type", "password");
  await page.getByRole("button", { name: "Show password" }).click();
  await expect(password).toHaveAttribute("type", "text");
  await expect(password).toHaveValue("a-test-value");
  await page.getByRole("button", { name: "Hide password" }).click();
  await expect(password).toHaveAttribute("type", "password");
  await page.screenshot({ path: "test-results/login-redesign.png" });
});
