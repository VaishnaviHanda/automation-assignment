const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.loginBtn = 'a[href*="login"], button:has-text("Login")';
    this.acceptCookiesBtn = 'button:has-text("Accept"), button:has-text("Accept All")';
  }

  async login() {
    await this.page.goto('https://www.automationanywhere.com/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });

    await this.page.waitForTimeout(3000);

    // Accept cookies if present
    const acceptBtn = this.page.locator(this.acceptCookiesBtn);
    if (await acceptBtn.isVisible().catch(() => false)) {
      await acceptBtn.click();
    }

    
    const login = this.page.locator(this.loginBtn).first();
    await expect(login).toBeVisible();
    await login.click();
  }
}

module.exports = LoginPage;
