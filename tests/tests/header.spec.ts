import { test, expect } from '@playwright/test';

test('deve exibir botoes Entrar e Criar conta para usuario deslogado', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await expect(page.getByText('Entrar')).toBeVisible();
  await expect(page.getByText('Criar Conta')).toBeVisible();
});