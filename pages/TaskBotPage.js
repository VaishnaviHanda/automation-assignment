const { expect } = require('@playwright/test');

class TaskBotPage {
  constructor(page) {
    this.page = page;

    // Left menu
    this.automationMenu = 'text=Automation';

    // Create task bot
    this.createBtn = 'button:has-text("Create"), text=Create';
    this.taskBotOption = 'text=Task Bot';

    // Task details
    this.taskNameInput = 'input[placeholder*="Name"], input[name*="name"]';
    this.createTaskBtn = 'button:has-text("Create")';

    // Actions panel
    this.actionsSearch = 'input[placeholder*="Search"]';
    this.messageBoxAction = 'text=Message Box';

    // Save
    this.saveBtn = 'button:has-text("Save")';
  }

  async navigateToAutomation() {
    await this.page.locator(this.automationMenu).click();
  }

  async createTaskBot(taskName) {
    await this.page.locator(this.createBtn).first().click();
    await this.page.locator(this.taskBotOption).click();

    await expect(this.taskNameInput).toBeVisible({ timeout: 20000 });
    await this.page.fill(this.taskNameInput, taskName);

    await this.page.locator(this.createTaskBtn).click();
  }

  async addMessageBox() {
    await expect(this.actionsSearch).toBeVisible({ timeout: 20000 });
    await this.page.fill(this.actionsSearch, 'Message Box');

    await expect(this.messageBoxAction).toBeVisible();
    await this.page.dblclick(this.messageBoxAction);
  }

  async saveTask() {
    await this.page.locator(this.saveBtn).click();
  }
}

module.exports = TaskBotPage;
