import { test, expect } from '@playwright/test';

test('сервер відповідає кодом 200 (успіх)', async ({ request }) => {
  const response = await request.get('https://api.github.com');
  expect(response.status()).toBe(200);   // 200 = «все добре»
});

test('у відповіді сервера є очікуване поле', async ({ request }) => {
  const response = await request.get('https://api.github.com');
  const body = await response.json();                 // перетворюємо відповідь на об'єкт
  expect(body).toHaveProperty('emojis_url');          // перевіряємо, що таке поле взагалі є
});
