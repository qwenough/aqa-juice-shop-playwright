import { test, expect } from '@playwright/test';
import { dismissPopups } from '../src/utils/popupHelper.js';
import { UI_BUTTONS, UI_MESSAGES } from '../config/constants.js';

const PRODUCT_NAME = 'Apple Juice';
const EXPECTED_COUNT_AFTER_ADD = '1';

test.describe('Basket', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await dismissPopups(page);
  });

  test('TC-008: Add "Apple Juice" to basket and verify dynamic feedback', async ({ page }) => {
    const productCard = page.locator('mat-card', { hasText: PRODUCT_NAME });
    await productCard.getByRole('button', { name: UI_BUTTONS.ADD_TO_BASKET }).click();

    await expect(page.getByText(UI_MESSAGES.SNACKBAR_ADDED)).toBeVisible();
    await expect(page.getByRole('button', { name: UI_BUTTONS.NAV_BASKET })).toContainText(
      EXPECTED_COUNT_AFTER_ADD,
    );
  });

  test('TC-009: Open basket and verify added product details', async ({ page }) => {
    const productCard = page.locator('mat-card', { hasText: PRODUCT_NAME });
    await productCard.getByRole('button', { name: UI_BUTTONS.ADD_TO_BASKET }).click();

    await page.getByRole('button', { name: UI_BUTTONS.NAV_BASKET }).click();
    await expect(page.locator('mat-row', { hasText: PRODUCT_NAME })).toBeVisible();
  });
});
