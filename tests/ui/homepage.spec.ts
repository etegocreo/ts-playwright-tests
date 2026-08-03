import { test, expect } from '@playwright/test';

test('на головній сторінці правильний заголовок', async ({ page }) => {
  await page.goto('https://playwright.dev/');      // відкрити сайт
  await expect(page).toHaveTitle(/Playwright/);     // перевірити заголовок вкладки
});
