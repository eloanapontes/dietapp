import { test, expect } from "@playwright/test";

test("carrega a tela inicial", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Bem-vindo")).toBeVisible();
  await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Cadastro" })).toBeVisible();
});

test("alterna entre login e cadastro", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Cadastro" }).click();
  await expect(page.getByPlaceholder("Nome")).toBeVisible();
  await expect(page.getByPlaceholder("E-mail")).toBeVisible();
});
