import { test, expect } from '@playwright/test';

test('homepage loads successfully', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await expect(page.locator('text=Expense Tracker')).toBeVisible();
});

test('user can add an expense', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await page.getByLabel('Title').fill('Electricity Bill');
  await page.getByLabel('Amount').fill('1500');
  await page.getByLabel('Category').fill('Utilities');
  await page.getByLabel('Date').fill('2026-04-08');
  await page.getByRole('button', { name: 'Add Expense' }).click();

  await expect(page.locator('text=Electricity Bill')).toBeVisible();
});

test('user can delete an expense', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await page.locator('button:has-text("Delete")').first().click();

  await expect(page.locator('text=Groceries')).not.toBeVisible();
});

test('user can update an expense', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await page.locator('button:has-text("Edit")').first().click();
  await page.getByLabel('Amount').fill('1300');
  await page.getByRole('button', { name: 'Update Expense' }).click();

  await expect(page.locator('text=Rs 1300')).toBeVisible();
});

test('total updates after add and delete', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await page.getByLabel('Title').fill('Movie');
  await page.getByLabel('Amount').fill('300');
  await page.getByLabel('Category').fill('Entertainment');
  await page.getByLabel('Date').fill('2026-04-08');
  await page.getByRole('button', { name: 'Add Expense' }).click();
  await expect(page.getByText(/Total Expenses:\s*Rs\s*2100/i)).toBeVisible();

  await page.locator('button:has-text("Delete")').first().click();
  await expect(page.getByText(/Total Expenses:\s*Rs\s*900/i)).toBeVisible();
});