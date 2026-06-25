import { test, expect } from '@playwright/test';

test('API - buscar post por ID', async ({ request }) => {

  const response = await request.get(
    'https://dummyjson.com/posts/8'
  );

  const body = await response.json();

  console.log('STATUS:', response.status());
  console.log('ID:', body.id);
  console.log('TITLE:', body.title);

  expect(response.status()).toBe(200);
  expect(body.id).toBe(8);
});