import { expect, test } from "@playwright/test";

test.describe("app shell", () => {
  test("opens on the sign-in screen in Croatian by default", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveURL(/\/sign-in$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "hr");
    await expect(page.getByRole("heading", { level: 1, name: "Prijava" })).toBeVisible();
    await expect(page).toHaveTitle("AIDEA Hotel OS");
  });

  test("sign-in form has labelled fields and is not yet submittable", async ({ page }) => {
    await page.goto("/sign-in");

    await expect(page.getByLabel("E-pošta")).toHaveAttribute("type", "email");
    await expect(page.getByLabel("Lozinka")).toHaveAttribute("type", "password");
    await expect(page.getByRole("button", { name: "Prijavi se" })).toBeDisabled();
    await expect(page.getByRole("status")).toContainText("Prijava još nije omogućena");
  });

  test("language switch changes the UI and the choice survives a reload", async ({ page }) => {
    await page.goto("/sign-in");

    await page.getByRole("button", { name: "English" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Sign in" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByLabel("Password")).toBeVisible();

    await page.reload();
    await expect(page.getByRole("heading", { level: 1, name: "Sign in" })).toBeVisible();

    await page.getByRole("button", { name: "Hrvatski" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Prijava" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "hr");
  });

  test("an unknown address shows the translated not-found page", async ({ page }) => {
    const response = await page.goto("/no-such-page");

    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Stranica nije pronađena" })).toBeVisible();
    await page.getByRole("link", { name: "Natrag na prijavu" }).click();
    await expect(page).toHaveURL(/\/sign-in$/);
  });
});

test.describe("health endpoint", () => {
  test("reports status, version, time and the database check", async ({ request }) => {
    const response = await request.get("/api/health");
    const body = (await response.json()) as {
      status: string;
      version: string;
      time: string;
      checks: { database: string };
    };

    expect(response.headers()["cache-control"]).toBe("no-store");
    expect(["ok", "not_configured", "unreachable"]).toContain(body.checks.database);
    expect(body.status).toBe(body.checks.database === "unreachable" ? "degraded" : "ok");
    expect(response.status()).toBe(body.status === "ok" ? 200 : 503);
    expect(body.version).not.toBe("");
    expect(Number.isNaN(Date.parse(body.time))).toBe(false);
  });
});
