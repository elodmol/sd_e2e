const { test, expect } = require('@playwright/test');
const { login } = require('./helpers');

test.describe('Login', () => {

  test('valid user reaches the product page', async ({ page }) => {
    await login(page);

    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('wrong password shows an error message', async ({ page }) => {
    await login(page, 'standard_user', 'wrong_password');

    await expect(page.locator('[data-test="error"]'))
      .toContainText('Username and password do not match');
  });

  test('locked out user cannot log in', async ({ page }) => {
    await login(page, 'locked_out_user', 'secret_sauce');

    await expect(page.locator('[data-test="error"]'))
      .toContainText('this user has been locked out');
  });
});
