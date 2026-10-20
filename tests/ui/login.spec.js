import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage.js';
import { USERS } from '../../config/testData.js';

test.describe('Login', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.dismissPopups();
    await loginPage.header.navigateToLogin();
  });

  test('TC-003: Successful login with valid credentials', async () => {
    await loginPage.login(USERS.VALID.EMAIL, USERS.VALID.PASSWORD);
    await loginPage.header.openAccountMenu();

    await expect(loginPage.header.logoutButton).toBeVisible();
  });

  test('TC-004: Login attempt with invalid credentials', async () => {
    await loginPage.login(USERS.INVALID.EMAIL, USERS.INVALID.PASSWORD);

    await expect(loginPage.errorMessage).toBeVisible();
  });
});
