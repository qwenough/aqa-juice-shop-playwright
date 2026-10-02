import { test, expect } from '@playwright/test';
import { dismissPopups } from '../src/utils/popupHelper.js';
import { UI_BUTTONS, UI_LABELS, UI_MESSAGES } from '../config/constants.js';
import { USERS } from '../config/testData.js';

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await dismissPopups(page);

    await page.getByRole('button', { name: UI_BUTTONS.ACCOUNT }).click();
    await page.getByRole('menuitem', { name: UI_BUTTONS.NAV_LOGIN }).click();
  });

  test('TC-003: Successful login with valid credentials', async ({ page }) => {
    await page.getByLabel(UI_LABELS.EMAIL).fill(USERS.VALID.EMAIL);
    await page.getByLabel(UI_LABELS.PASSWORD).fill(USERS.VALID.PASSWORD);

    await page.getByRole('button', { name: UI_BUTTONS.LOGIN, exact: true }).click();
    await page.getByRole('button', { name: UI_BUTTONS.ACCOUNT }).click();

    await expect(page.getByRole('menuitem', { name: UI_BUTTONS.LOGOUT })).toBeVisible();
  });

  test('TC-004: Login attempt with invalid credentials', async ({ page }) => {
    await page.getByLabel(UI_LABELS.EMAIL).fill(USERS.INVALID.EMAIL);
    await page.getByLabel(UI_LABELS.PASSWORD).fill(USERS.INVALID.PASSWORD);

    await page.getByRole('button', { name: UI_BUTTONS.LOGIN, exact: true }).click();

    await expect(page.getByText(UI_MESSAGES.ERROR_INVALID_CREDENTIALS)).toBeVisible();
  });
});
