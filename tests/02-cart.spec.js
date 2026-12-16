import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('Задание 1', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await page.getByRole('link', { name: 'Cart', exact: true }).click();
  const row = page.locator('a[href^="/products/"]').filter({ hasText: 'Red Lipstick' });
  await expect(row).toBeVisible();
  // END
});

test('Задание 2', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.open();
  await expect(page).toHaveURL(/\/cart$/);
  await expect(page.getByRole('link', { name: 'Continue shopping' })).toBeVisible();
  // END
});

test('Задание 3', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await page.goto('/');
  await model.addProduct('Apple');
  await model.open();
  const redRow = page.locator('a[href^="/products/"]').filter({ hasText: 'Red Lipstick' });
  const appleRow = page.locator('a[href^="/products/"]').filter({ hasText: 'Apple' });
  await expect(redRow).toBeVisible();
  await expect(appleRow).toBeVisible();
  await model.removeProduct('Red Lipstick');
  await expect(redRow).toHaveCount(0);
  await expect(appleRow).toBeVisible();
  // END
});

test('Задание 4', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.clear();
  // END
});

