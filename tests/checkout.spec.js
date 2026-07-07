const { test, expect } = require('@playwright/test');
const { login } = require('./helpers');

test.describe('Checkout', () => {

  test.beforeEach(async ({ page }) => {
    await login(page);
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('[data-test="checkout"]').click();
  });

  test('completing checkout shows the confirmation page', async ({ page }) => {
    await page.locator('[data-test="firstName"]').fill('Anna');
    await page.locator('[data-test="lastName"]').fill('Muster');
    await page.locator('[data-test="postalCode"]').fill('8001');
    await page.locator('[data-test="continue"]').click();
    await page.locator('[data-test="finish"]').click();

    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });

  test('empty customer information is rejected', async ({ page }) => {
    await page.locator('[data-test="continue"]').click();

    await expect(page.locator('[data-test="error"]'))
      .toContainText('First Name is required');
  });

  test('order total equals item total plus tax', async ({ page }) => {
    await page.locator('[data-test="firstName"]').fill('Anna');
    await page.locator('[data-test="lastName"]').fill('Muster');
    await page.locator('[data-test="postalCode"]').fill('8001');
    await page.locator('[data-test="continue"]').click();

    const itemTotal = parseFloat((await page.locator('.summary_subtotal_label').innerText()).replace(/[^0-9.]/g, ''));
    const tax = parseFloat((await page.locator('.summary_tax_label').innerText()).replace(/[^0-9.]/g, ''));
    const total = parseFloat((await page.locator('.summary_total_label').innerText()).replace(/[^0-9.]/g, ''));

    expect(total).toBeCloseTo(itemTotal + tax, 2);
  });
});
