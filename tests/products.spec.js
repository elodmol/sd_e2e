const { test, expect } = require('@playwright/test');
const { login } = require('./helpers');

test.describe('Products page', () => {

  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test('shows six products', async ({ page }) => {
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  test('sorting by price low to high works', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

    const prices = await page.locator('.inventory_item_price').allInnerTexts();
    const values = prices.map(p => parseFloat(p.replace('$', '')));
    const sorted = [...values].sort((a, b) => a - b);
    expect(values).toEqual(sorted);
  });

  test('product detail page shows the same name and price', async ({ page }) => {
    const firstItem = page.locator('.inventory_item').first();
    const name = await firstItem.locator('.inventory_item_name').innerText();
    const price = await firstItem.locator('.inventory_item_price').innerText();

    await firstItem.locator('.inventory_item_name').click();

    await expect(page.locator('.inventory_details_name')).toHaveText(name);
    await expect(page.locator('.inventory_details_price')).toHaveText(price);
  });
});
