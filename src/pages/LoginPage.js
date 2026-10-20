/** @typedef {import('@playwright/test').Page} Page */

import { BasePage } from './BasePage.js';
import { UI_BUTTONS, UI_LABELS, UI_MESSAGES } from '../../config/constants.js';

/**
 * Page object for the Login form.
 */
export class LoginPage extends BasePage {
  /**
   * @param {Page} page - Playwright page.
   */
  constructor(page) {
    super(page);
    this.emailInput = page.getByLabel(UI_LABELS.EMAIL);
    this.passwordInput = page.getByLabel(UI_LABELS.PASSWORD);
    this.loginButton = page.getByRole('button', { name: UI_BUTTONS.LOGIN, exact: true });
    this.errorMessage = page.getByText(UI_MESSAGES.INVALID_CREDENTIALS);
  }

  /**
   * Fills credentials and clicks the login button.
   *
   * @param {string} email - User email address.
   * @param {string} password - User password.
   * @returns {Promise<void>} Resolves when login action is submitted.
   */
  async login(email, password) {
    if (typeof email !== 'string' || typeof password !== 'string') {
      throw new TypeError('Parameters "email" and "password" must be strings.');
    }
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
