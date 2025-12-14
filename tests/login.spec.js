const { test } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('Navigate to login page of Automation Anywhere', async ({ page }) => {
  const login = new LoginPage(page);
  await login.login();
});
