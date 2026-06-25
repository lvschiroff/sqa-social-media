import { test, expect } from '@playwright/test';

test('API - listar posts', async ({ request }) => {
  const response = await request.get(
    'https://dummyjson.com/posts'
  );

  console.log('STATUS:', response.status());

  const body = await response.json();

  console.log('TOTAL DE POSTS:', body.total);
  console.log('PRIMEIRO POST:', body.posts[0]);

  expect(response.status()).toBe(200);
  expect(body.posts.length).toBeGreaterThan(0);
});