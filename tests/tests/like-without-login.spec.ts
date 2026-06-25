import { test, expect } from '@playwright/test';

test('deve exibir alerta ao tentar curtir post sem login', async ({ page }) => {

  let mensagemAlerta = '';

  page.on('dialog', async dialog => {
    mensagemAlerta = dialog.message();
    await dialog.accept();
  });

  await page.goto('http://localhost:3000');

  await page.getByRole('button', { name: /curtir/i }).first().click();

  expect(mensagemAlerta).toBe(
    'Você precisa estar autenticado para curtir posts!'
  );
});