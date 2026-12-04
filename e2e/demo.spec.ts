import { expect, test } from "@playwright/test";

// The clickable demo: in-memory data, Croatian by default.

test("sign-in leads into the demo dashboard", async ({ page }) => {
  await page.goto("/sign-in");
  await page.getByRole("link", { name: "Otvori demo" }).click();

  await expect(page).toHaveURL(/\/demo$/);
  await expect(page.getByRole("heading", { level: 1, name: "Pregled" })).toBeVisible();
  await expect(page.getByRole("note")).toContainText("Demo s izmišljenim podacima");
  await expect(page.getByText("83 %")).toBeVisible();
});

test("inventory: receiving and issuing change the stock and are logged", async ({ page }) => {
  await page.goto("/demo/inventory");
  const soap = page.getByRole("row", { name: /Sapun 20 g/ });

  await expect(soap).toContainText("60 kom");
  await expect(soap).toContainText("Ispod minimuma");

  await soap.getByRole("button", { name: "Zaprimi 10" }).click();
  await soap.getByRole("button", { name: "Izdaj 1" }).click();

  await expect(soap).toContainText("69 kom");
  await expect(page.getByText("Primka")).toBeVisible();
  await expect(page.getByText("Izdatnica")).toBeVisible();
});

test("procurement: suggest, approve, order, receive puts goods into stock", async ({ page }) => {
  await page.goto("/demo/procurement");
  await page.getByRole("button", { name: "Predloži iz niskih zaliha" }).click();

  const request = page.getByRole("row", { name: /PR-0006/ });
  await expect(request).toContainText("340 × Sapun 20 g");
  await request.getByRole("button", { name: "Odobri" }).click();
  await request.getByRole("button", { name: "Naruči" }).click();
  await request.getByRole("button", { name: "Zaprimi robu" }).click();
  await expect(request).toContainText("Zaprimljeno");

  // Client-side navigation keeps the in-memory state.
  await page.getByRole("link", { name: /^Zalihe/ }).click();
  await expect(page.getByRole("row", { name: /Sapun 20 g/ })).toContainText("400 kom");
});

test("housekeeping: completing a room records consumption against the standard", async ({
  page,
}) => {
  await page.goto("/demo/housekeeping");
  await page.getByRole("button", { name: /Soba 101/ }).click();
  await page.getByRole("button", { name: "Više: Voda 0,5 l" }).click();
  await page.getByRole("button", { name: "Završi sobu" }).click();

  await expect(page.getByRole("button", { name: /Soba 101/ })).toContainText("Čista");
  const water = page.getByRole("row", { name: /Voda 0,5 l/ });
  await expect(water).toContainText("+1");

  await page.getByRole("button", { name: "Potvrdi pregled" }).click();
  await expect(page.getByRole("button", { name: /Soba 101/ })).toContainText("Pregledana");
});

test("maintenance: a reported fault becomes a work order that can be advanced", async ({
  page,
}) => {
  await page.goto("/demo/maintenance");
  await page.getByLabel("Opis").fill("Ne radi televizor");
  await page.getByLabel("Lokacija").selectOption("203");
  await page.getByRole("button", { name: "Prijavi kvar" }).click();

  const order = page.getByRole("row", { name: /Ne radi televizor/ });
  await expect(order).toContainText("Soba 203");
  await expect(order).toContainText("Novo");

  await order.getByRole("button", { name: "Dodijeli" }).click();
  await expect(order).toContainText("Dodijeljeno");
});

test("the demo is available in English", async ({ page }) => {
  await page.goto("/demo");
  await page.getByRole("button", { name: "English" }).click();

  await expect(page.getByRole("heading", { level: 1, name: "Dashboard" })).toBeVisible();
  await expect(
    page.getByRole("navigation").getByRole("link", { name: /^Inventory/ }),
  ).toBeVisible();
});
