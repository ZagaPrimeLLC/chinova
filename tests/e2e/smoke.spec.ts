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

  test("3-step appointment booking flow validates and submits", async ({
    page,
  }) => {
    await page.goto("/book-appointment");
    await page.getByRole("button", { name: /Continue/i }).click();

    const tomorrow = new Date(Date.now() + 86_400_000)
      .toISOString()
      .split("T")[0]!;
    await page.getByLabel(/Preferred Date/i).fill(tomorrow);
    await page.getByRole("button", { name: /Continue/i }).click();

    await page.getByLabel(/Full Name/i).fill("Playwright Smoke Test");
    await page.getByLabel(/Phone Number/i).fill("08031234567");
    await page.getByLabel(/Email Address/i).fill("smoke@example.com");
    await page.getByRole("checkbox").check();

    // Wait >2.5s to satisfy anti-bot minimum-submit-time check
    await page.waitForTimeout(2600);
    await page.getByRole("button", { name: /Submit Request/i }).click();

    await expect(
      page.getByRole("heading", { name: /Your request has been received/i })
    ).toBeVisible();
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
