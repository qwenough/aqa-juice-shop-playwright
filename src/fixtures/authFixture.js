/** @typedef {import('@playwright/test').Page} Page */

import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { USERS } from '../../config/testData.js';

export const test = base.extend({
  /**
   * Provides a pre-authenticated page logged in via UI.
   */
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.dismissPopups();

    await loginPage.header.navigateToLogin();
    await loginPage.login(USERS.VALID.EMAIL, USERS.VALID.PASSWORD);

    await use(page);
  },
});

export { expect };
