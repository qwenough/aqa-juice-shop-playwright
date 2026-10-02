import { test, expect } from '@playwright/test';
import { dismissPopups } from '../src/utils/popupHelper.js';
import { APP_INFO, UI_BUTTONS } from '../config/constants.js';

test.describe('Init', () => {
  test('TC-001: Dismiss welcome banner and accept cookies', async ({ page }) => {
    await page.goto('/');
    await dismissPopups(page);

    const homeButton = page.getByRole('button', { name: UI_BUTTONS.NAV_HOME });

    await expect(homeButton).toBeVisible();
    await expect(homeButton).toContainText(APP_INFO.TITLE);
  });
});
