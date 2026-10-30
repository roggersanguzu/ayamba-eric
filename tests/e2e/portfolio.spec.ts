import { test, expect } from "@playwright/test";
test("portfolio navigation, responsive layouts and project discovery", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page).toHaveTitle(/Eric Ayamba/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Opportunity begins",
  );
  await expect(page.locator("body")).not.toContainText("Roggers");
  const totalProjects = await page.locator(".initiative").count();
  const communityProjects = await page.locator('.initiative[data-category="Community"]').count();
  await page.locator("#projects").getByRole("button", { name: "Community", exact: true }).click();
  await expect(page.locator(".initiative:visible")).toHaveCount(communityProjects);
  await page.locator("#projects").getByRole("button", { name: "All", exact: true }).click();
  await page.getByRole("searchbox").fill("Co-founded with Milton");
  await expect(page.locator(".initiative:visible")).toHaveCount(1);
  await page.locator(".initiative:visible summary").click();
  await expect(page.getByText(/Co-founded with Milton/)).toBeVisible();
  await page.getByRole("searchbox").fill("no-such-initiative");
  await expect(page.locator(".empty-results")).toBeVisible();
  await page.getByRole("searchbox").fill("");
  await expect(page.locator(".initiative:visible")).toHaveCount(totalProjects);
  await page.screenshot({ path: "test-results/desktop.png", fullPage: true });
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBeTruthy();
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("button", { name: "My Journey", exact: true }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Education", exact: true })
    .click();
  await expect(page.getByRole("navigation")).not.toBeVisible();
  await page.screenshot({ path: "test-results/mobile.png", fullPage: true });
  expect(errors).toEqual([]);
});
test("configured admin can sign in, publish without a website, update, delete and sign out", async ({
  page,
  request,
}) => {
  test.skip(
    !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD,
    "Admin environment is required",
  );
  expect(
    (
      await request.put("/api/admin/site", { data: { name: "unauthorized" } })
    ).status(),
  ).toBe(401);
  expect(
    (
      await request.post("/api/auth/login", {
        data: { email: "invalid@example.com", password: "invalid" },
      })
    ).status(),
  ).toBe(401);
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/, { timeout: 15000 });
  await page.getByLabel("Admin email").fill(process.env.ADMIN_EMAIL!);
  await page
    .getByLabel("Password", { exact: true })
    .fill(process.env.ADMIN_PASSWORD!);
  await page.getByRole("button", { name: "Enter dashboard" }).click();
  await expect(page).toHaveURL(/\/admin$/, { timeout: 30000 });
  await page
    .getByRole("button", { name: "Profile & story", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Save & publish profile" }),
  ).toBeDisabled();
  await page.setViewportSize({ width: 375, height: 812 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBeTruthy();
  const session = page.context().request;
  const invalid = await session.post("/api/admin/site", {
    data: {
      title: "bad",
      summary: "bad",
      description: "bad",
      category: "Community",
      url: "javascript:alert(1)",
      technologies: [],
    },
  });
  expect(invalid.status()).toBe(400);
  const created = await session.post("/api/admin/site", {
    data: {
      title: "E2E temporary initiative",
      summary: "Verification record",
      description: "Temporary end-to-end verification, removed after the test.",
      category: "Community",
      url: "",
      image: "",
      technologies: ["Verification"],
      featured: false,
    },
  });
  expect(created.status()).toBe(201);
  const { id } = (await created.json()).project;
  try {
    const updated = await session.put(`/api/admin/site/${id}`, {
      data: { summary: "Updated verification record" },
    });
    expect(updated.ok()).toBeTruthy();
    expect((await updated.json()).project.summary).toBe(
      "Updated verification record",
    );
    const publicPage = await session.get("/");
    expect(await publicPage.text()).toContain("E2E temporary initiative");
  } finally {
    expect((await session.delete(`/api/admin/site/${id}`)).ok()).toBeTruthy();
  }
  await page.getByRole("button", { name: "Contact inbox" }).click();
  await expect(
    page.getByRole("heading", { name: "Contact inbox" }),
  ).toBeVisible();
  await page.screenshot({ path: "test-results/admin.png", fullPage: true });
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/admin\/login/);
  expect(
    (
      await session.put("/api/admin/site", { data: { name: "unauthorized" } })
    ).status(),
  ).toBe(401);
});
test("contact validation and search metadata", async ({ request }) => {
  expect(
    (
      await request.post("/api/contact", {
        data: { name: "", email: "bad", message: "no" },
      })
    ).status(),
  ).toBe(400);
  expect(
    (
      await request.post("/api/contact", {
        data: { website: "spam", name: "Bot" },
      })
    ).status(),
  ).toBe(200);
  const html = await (await request.get("/")).text();
  expect(html).toContain("application/ld+json");
  expect(html).toContain("og:title");
  expect(html).toContain('rel="canonical"');
  expect((await request.get("/sitemap.xml")).ok()).toBeTruthy();
  expect((await request.get("/robots.txt")).ok()).toBeTruthy();
  expect((await request.get("/opengraph-image")).ok()).toBeTruthy();
  expect((await request.get("/services/ai-chatbots")).status()).toBe(404);
});
import { MongoClient } from "mongodb";
import dns from "node:dns";
test("contact submissions reach the private inbox", async ({ request }) => {
  test.skip(
    !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD,
    "Admin environment is required",
  );
  const email = `portfolio-verification-${Date.now()}@example.com`;
  const submitted = await request.post("/api/contact", {
    data: {
      name: "Portfolio verification",
      email,
      subject: "Integration check",
      message:
        "Temporary verification of contact delivery into the private inbox.",
      website: "",
    },
  });
  expect(submitted.status()).toBe(201);
  const client = new MongoClient(process.env.MONGODB_URI!, {
    serverSelectionTimeoutMS: 20000,
  });
  try {
    expect(
      (
        await request.post("/api/auth/login", {
          data: {
            email: process.env.ADMIN_EMAIL,
            password: process.env.ADMIN_PASSWORD,
          },
        })
      ).ok(),
    ).toBeTruthy();
    const inbox = await request.get("/api/admin/messages");
    expect(inbox.ok()).toBeTruthy();
    expect(
      (await inbox.json()).messages.some(
        (message: { email: string }) => message.email === email,
      ),
    ).toBeTruthy();
  } finally {
    dns.setServers(["1.1.1.1", "8.8.8.8"]);
    await client.connect();
    await client
      .db(process.env.MONGODB_DB)
      .collection("messages")
      .deleteOne({ email });
    await client.close();
  }
});
