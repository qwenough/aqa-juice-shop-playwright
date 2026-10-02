/** @typedef {import('@playwright/test').Page} Page */

import { UI_BUTTONS } from '../../config/constants.js';

/**
 * Dismisses the initial Welcome Banner and Cookie Consent popups.
 *
 * @param {Page} page - Playwright page instance.
 * @returns {Promise<void>} Resolves when popups are dismissed.
 */
export async function dismissPopups(page) {
  if (!page || typeof page.getByRole !== 'function') {
    throw new TypeError('Parameter "page" must be a valid Playwright Page instance.');
  }

  await page.getByRole('button', { name: UI_BUTTONS.CLOSE_BANNER }).click();
  await page.getByRole('button', { name: UI_BUTTONS.DISMISS_COOKIES }).click();
}
