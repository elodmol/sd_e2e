// Shared steps used by more than one test file.

async function login(page, user = 'standard_user', pass = 'secret_sauce') {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill(user);
  await page.locator('[data-test="password"]').fill(pass);
  await page.locator('[data-test="login-button"]').click();
}

module.exports = { login };
