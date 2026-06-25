import { test } from '@playwright/test';

test('API - login com credenciais inválidas', async ({ request }) => {

  const response = await request.post(
    'http://localhost:8080/auth/signin',
    {
      data: {
        email: 'teste@email.com',
        password: 'senhaErrada'
      }
    }
  );

  console.log('STATUS:', response.status());
  console.log('BODY:', await response.text());
});