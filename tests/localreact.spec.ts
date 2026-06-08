import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('http://localhost:5173/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/DCInternet/);
});

test('login button', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  
  await page.getByLabel('Username').fill('dcinternet');
  await page.getByLabel('Password').fill('dcinternet');
 

  // Click the button.
  await page.locator('button[type="submit"]').click();

  // Expects page to have a heading with the name of Authenticated.
  await expect(page.getByRole('heading', { name: 'Authenticated' })).toBeVisible();
});
