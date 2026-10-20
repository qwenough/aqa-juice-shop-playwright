/** @typedef {import('@playwright/test').Page} Page */

import { Header } from '../components/Header.js';
import { UI_BUTTONS } from '../../config/constants.js';

/**
 * Base page providing common navigation and popups handling.
 */
export class BasePage {
  /**
   * Initializes common elements and validates the page instance.
   *
   * @param {Page} page - Playwright page.
   */
  constructor(page) {
    if (!page || typeof page.getByRole !== 'function') {
      throw new TypeError('Parameter "page" must be a valid Playwright Page instance.');
    }
    this.page = page;
    this.header = new Header(page);
    this.closeBannerButton = page.getByRole('button', { name: UI_BUTTONS.CLOSE_BANNER });
    this.dismissCookiesButton = page.getByRole('button', { name: UI_BUTTONS.DISMISS_COOKIES });
  }

  /**
   * Opens page by path.
   *
   * @param {string} [path='/'] - Target path.
   * @returns {Promise<void>} Resolves when navigation is complete.
   */
  async open(path = '/') {
    await this.page.goto(path);
  }

  /**
   * Closes initial Welcome and Cookie popups.
   *
   * @returns {Promise<void>} Resolves after both popups are clicked.
   */
  async dismissPopups() {
    await this.closeBannerButton.click();
    await this.dismissCookiesButton.click();
  }
}
