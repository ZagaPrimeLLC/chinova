import { expect, test } from "@playwright/test";

test.describe("Chinova Smoke Suite", () => {
  test("public home and FAQ pages render with emergency notice", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /Healing Minds/i })
    ).toBeVisible();
    await expect(page.locator("#crisis-notice")).toBeVisible();

    await page.goto("/faq");
    await expect(
      page.getByRole("heading", { name: /Clarity before you begin/i })
    ).toBeVisible();
  });

  test("booking and contact pages link out and collect nothing", async ({
    page,
    request,
  }) => {
    for (const path of ["/book-appointment", "/contact"]) {
      await page.goto(path);
      await expect(page.locator("main input, main textarea, main select")).toHaveCount(0);
      await expect(page.locator('main a[href^="tel:"]').first()).toBeVisible();
    }
    expect((await request.post("/api/appointments", { data: {} })).status()).toBe(404);
    expect((await request.post("/api/contact", { data: {} })).status()).toBe(404);
  });

  test("admin login protects /admin and signs in with seeded credentials", async ({
    page,
  }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login/);

    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;
    test.skip(!email || !password, "ADMIN_EMAIL and ADMIN_PASSWORD not set");

    await page.getByLabel(/Admin Email/i).fill(email!);
    await page.getByLabel(/Password/i).fill(password!);
    await page.getByRole("button", { name: /Sign In/i }).click();

    await expect(page).toHaveURL(/\/admin$/);
    await expect(
      page.getByRole("heading", { name: /Welcome back/i })
    ).toBeVisible();
  });
});
