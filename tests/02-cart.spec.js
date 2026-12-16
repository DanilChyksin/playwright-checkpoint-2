import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('Задание 1', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await page.getByRole('link', { name: 'Cart' }).click()

  await expect(page.getByText('Red Lipstick')).toBeVisible()
  // END
});

test('Задание 2', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.open();

  await expect(page).toHaveURL(/\/cart$/)
  await expect(page.getByRole('link', { name: 'Continue shopping' })).toBeVisible()
  // END
});

test('Задание 3', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  const redLipstickCard = page.locator('article, .card, div').filter({
    has: page.getByRole('link', { name: 'Red Lipstick' }),
  }).filter({
    has: page.getByRole('button', { name: 'Add to cart' }),
  }).first()
  await redLipstickCard.getByRole('button', { name: 'Add to cart' }).click()

  const appleCard = page.locator('article, .card, div').filter({
    has: page.getByRole('link', { name: 'Apple', exact: true }),
  }).filter({
    has: page.getByRole('button', { name: 'Add to cart' }),
  }).first()
  await appleCard.getByRole('button', { name: 'Add to cart' }).click()

  await page.getByRole('link', { name: 'Cart' }).click()
  await expect(page.getByText('Red Lipstick')).toBeVisible()
  await expect(page.getByText('Apple', { exact: true })).toBeVisible()

  await model.removeProduct('Red Lipstick');

  await expect(page.getByText('Red Lipstick')).toBeHidden()
  await expect(page.getByText('Apple', { exact: true })).toBeVisible()
  // END
});

test('Задание 4', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  const redLipstickCard = page.locator('article, .card, div').filter({
    has: page.getByRole('link', { name: 'Red Lipstick' }),
  }).filter({
    has: page.getByRole('button', { name: 'Add to cart' }),
  }).first()
  await redLipstickCard.getByRole('button', { name: 'Add to cart' }).click()

  const appleCard = page.locator('article, .card, div').filter({
    has: page.getByRole('link', { name: 'Apple', exact: true }),
  }).filter({
    has: page.getByRole('button', { name: 'Add to cart' }),
  }).first()
  await appleCard.getByRole('button', { name: 'Add to cart' }).click()

  await page.getByRole('link', { name: 'Cart' }).click()
  await expect(page.getByText('Red Lipstick')).toBeVisible()
  await expect(page.getByText('Apple', { exact: true })).toBeVisible()

  await model.clear();

  await expect(page.getByText('Red Lipstick')).toBeHidden()
  await expect(page.getByText('Apple', { exact: true })).toBeHidden()
  // END
});

