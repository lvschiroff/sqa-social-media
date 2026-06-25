import { test, expect } from '@playwright/test';

test('API - buscar post inexistente', async ({ request }) => {

  const response = await request.get(
    'https://dummyjson.com/posts/999999'
  );

  console.log('STATUS:', response.status());

  expect(response.status()).toBe(404);
});