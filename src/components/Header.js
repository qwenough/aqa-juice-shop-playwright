/** @typedef {import('@playwright/test').Page} Page */

import { UI_BUTTONS } from '../../config/constants.js';

/**
 * Component object representing the top navigation bar.
 */
export class Header {
  /**
   * @param {Page} page - Playwright page.
   */
  constructor(page) {
    if (!page || typeof page.getByRole !== 'function') {
      throw new TypeError('Parameter "page" must be a valid Playwright Page instance.');
    }

    this.page = page;
    this.homeButton = page.getByRole('button', { name: UI_BUTTONS.NAV_HOME });
    this.accountButton = page.getByRole('button', { name: UI_BUTTONS.ACCOUNT });
    this.basketButton = page.getByRole('button', { name: UI_BUTTONS.NAV_BASKET });
    this.navLoginButton = page.getByRole('menuitem', { name: UI_BUTTONS.NAV_LOGIN });
    this.logoutButton = page.getByRole('menuitem', { name: UI_BUTTONS.LOGOUT });
  }

  /**
   * Opens the Account menu dropdown.
   *
   * @returns {Promise<void>}
   */
  async openAccountMenu() {
    await this.accountButton.click();
  }

  /**
   * Opens the Account menu and clicks Login.
   *
   * @returns {Promise<void>}
   */
  async navigateToLogin() {
    await this.openAccountMenu();
    await this.navLoginButton.click();
  }

  /**
   * Clicks the basket button to navigate to the cart.
   *
   * @returns {Promise<void>}
   */
  async openBasket() {
    await this.basketButton.click();
  }
}
