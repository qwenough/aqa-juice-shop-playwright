/** @typedef {import('@playwright/test').Page} Page */
/** @typedef {import('@playwright/test').Locator} Locator */

import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';

const ROUTE_BASKET = '/#/basket';

/**
 * Page object for the shopping basket view.
 */
export class BasketPage extends BasePage {
  /**
   * Navigates directly to the basket page.
   *
   * @returns {Promise<void>} Resolves when navigation is complete.
   */
  async open() {
    await super.open(ROUTE_BASKET);
  }

  /**
   * Gets row locator for a product inside the basket table.
   *
   * @param {string} productName - Product title.
   * @returns {Locator} Locator for the specific basket row.
   */
  getBasketItem(productName) {
    if (typeof productName !== 'string' || productName.trim() === '') {
      throw new TypeError('Parameter "productName" must be a non-empty string.');
    }
    return this.page.locator('mat-row', { hasText: productName });
  }

  /**
   * Safely deletes an item from the basket table if it exists.
   *
   * @param {string} productName - Product title.
   * @returns {Promise<void>} Resolves when the item is deleted or ignored if not found.
   */
  async deleteItemIfExists(productName) {
    if (typeof productName !== 'string' || productName.trim() === '') {
      throw new TypeError('Parameter "productName" must be a non-empty string.');
    }
    const basketRow = this.getBasketItem(productName);

    if (await basketRow.isVisible()) {
      await basketRow.locator('.mat-column-remove').getByRole('button').click();

      await expect(basketRow).toBeHidden();
    }
  }
}
