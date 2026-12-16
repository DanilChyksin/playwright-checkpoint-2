import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('Задание 1', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await page.getByRole('banner').getByRole('link', { name: 'Cart' }).click();

  await expect(page.getByRole('row', { name: 'Red Lipstick' })).toBeVisible();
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
  await expect(page.getByRole('row', { name: 'Red Lipstick' })).toBeVisible();
  await expect(page.getByRole('row', { name: 'Apple' })).toBeVisible();

  await model.removeProduct('Red Lipstick');

  await expect(page.getByRole('row', { name: 'Red Lipstick' })).toBeHidden();
  await expect(page.getByRole('row', { name: 'Apple' })).toBeVisible();
  // END
});

test('Задание 4', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.clear();
  // END
});

