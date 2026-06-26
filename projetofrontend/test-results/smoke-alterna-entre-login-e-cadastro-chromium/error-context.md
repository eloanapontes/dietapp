# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke.spec.ts >> alterna entre login e cadastro
- Location: tests\smoke.spec.ts:10:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByPlaceholder('E-mail')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByPlaceholder('E-mail')

```

```yaml
- text: 🥦 🍊 🍍 🍊 🍌 🍍 🍇 🍉 🥦 Servidor não está respondendo
- heading "Bem-vindo" [level=1]
- img "logo"
- button "Login"
- button "Cadastro"
- textbox "Nome"
- textbox "Email"
- textbox "CPF"
- textbox "Senha"
- textbox "Confirmar Senha"
- button "Cadastrar"
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test("carrega a tela inicial", async ({ page }) => {
  4  |   await page.goto("/");
  5  |   await expect(page.getByText("Bem-vindo")).toBeVisible();
  6  |   await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
  7  |   await expect(page.getByRole("button", { name: "Cadastro" })).toBeVisible();
  8  | });
  9  | 
  10 | test("alterna entre login e cadastro", async ({ page }) => {
  11 |   await page.goto("/");
  12 |   await page.getByRole("button", { name: "Cadastro" }).click();
  13 |   await expect(page.getByPlaceholder("Nome")).toBeVisible();
> 14 |   await expect(page.getByPlaceholder("E-mail")).toBeVisible();
     |                                                 ^ Error: expect(locator).toBeVisible() failed
  15 | });
  16 | 
```