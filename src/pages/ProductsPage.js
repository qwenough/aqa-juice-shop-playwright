/** @typedef {import('@playwright/test').Page} Page */
/** @typedef {import('@playwright/test').Locator} Locator */

import { BasePage } from './BasePage.js';
import { UI_BUTTONS, UI_MESSAGES } from '../../config/constants.js';

/**
 * Page object for the product catalog.
 */
export class ProductsPage extends BasePage {
  /**
   * @param {Page} page - Playwright page.
   */
  constructor(page) {
    super(page);
    this.snackbarMessage = page.getByText(UI_MESSAGES.SNACKBAR_ADDED);
  }

  /**
   * Gets product card locator by product name.
   *
   * @param {string} productName - Product title.
   * @returns {Locator} Locator for the specific product card.
   */
  getProductCard(productName) {
    if (typeof productName !== 'string' || productName.trim() === '') {
      throw new TypeError('Parameter "productName" must be a non-empty string.');
    }
    return this.page.locator('mat-card', { hasText: productName });
  }

  /**
   * Adds product to basket by product name.
   *
   * @param {string} productName - Product title.
   * @returns {Promise<void>} Resolves when the add button is clicked.
   */
  async addProductToBasket(productName) {
    const productCard = this.getProductCard(productName);
    await productCard.getByRole('button', { name: UI_BUTTONS.ADD_TO_BASKET }).click();
  }
}
