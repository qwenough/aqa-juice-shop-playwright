/** @typedef {import('@playwright/test').Page} Page */
/** @typedef {import('@playwright/test').Locator} Locator */

import { BasePage } from './BasePage.js';

/**
 * Page object for the shopping basket view.
 */
export class BasketPage extends BasePage {
  /**
   * Gets row locator for a product inside the basket table.
   *
   * @param {string} productName - Product title.
   * @returns {Locator}
   */
  getBasketItem(productName) {
    if (typeof productName !== 'string' || productName.trim() === '') {
      throw new TypeError('Parameter "productName" must be a non-empty string.');
    }

    return this.page.locator('mat-row', { hasText: productName });
  }
}
