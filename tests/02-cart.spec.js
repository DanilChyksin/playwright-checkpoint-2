import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('Задание 1', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await page.getByRole('link', {name:'Cart'}).click()

  await expect(page.getByText('Red Lipstick')).toBeVisible()
  // END
});

test('Задание 2', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.open();
  
  await expect(page).toHaveURL(/\/cart$/)
  await expect(page.getByRole('link', {name:'Continue shopping'})).toBeVisible()
  // END
});

test('Задание 3', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await page.goto('/');
  await model.addProduct('Apple')

  await model.open()
  await expect(page.getByText('Red Lipstick')).toBeVisible()
  await expect(page.getByText('Apple')).toBeVisible()

  await model.removeProduct('Red Lipstick');

  await expect(page.getByText('Red Lipstick')).toBeHidden()
  await expect(page.getByText('Apple')).toBeVisible()
  // END
});

test('Задание 4', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.clear();
  // END
});

