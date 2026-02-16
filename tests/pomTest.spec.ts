import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

test('Valid Login Test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.navigate();
  await loginPage.login('testuser', 'password123');

  await dashboardPage.isLoaded();
  await expect(dashboardPage.profileIcon).toBeVisible();
});

test('Invalid Login Test', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login('wronguser', 'wrongpass');

  await expect(loginPage.errorMessage).toBeVisible();
});
