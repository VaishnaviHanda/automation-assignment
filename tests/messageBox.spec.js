const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const TaskBotPage = require('../pages/TaskBotPage');

test.skip('Create Task Bot with Message Box', async ({ page }) => {
  const login = new LoginPage(page);
  const taskBot = new TaskBotPage(page);

  await login.login();

  await taskBot.navigateToAutomation();

  await taskBot.createTaskBot('MessageBox_Task_01');

  await taskBot.addMessageBox();

  await taskBot.saveTask();

  await expect(page.locator('text=Saved')).toBeVisible({ timeout: 20000 });
});
