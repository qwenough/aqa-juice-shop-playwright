import { test, expect } from '@playwright/test';
import { BasePage } from '../../src/pages/BasePage.js';
import { APP_INFO } from '../../config/constants.js';

test.describe('Init', () => {
  test('TC-001: Dismiss welcome banner and accept cookies', async ({ page }) => {
    const basePage = new BasePage(page);

    await basePage.open();
    await basePage.dismissPopups();

    await expect(basePage.header.homeButton).toBeVisible();
    await expect(basePage.header.homeButton).toContainText(APP_INFO.TITLE);
  });
});
