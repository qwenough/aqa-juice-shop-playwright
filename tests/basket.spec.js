import { test, expect } from '@playwright/test';
import { ProductsPage } from '../src/pages/ProductsPage.js';
import { BasketPage } from '../src/pages/BasketPage.js';

const PRODUCT_NAME = 'Apple Juice';
const EXPECTED_COUNT_AFTER_ADD = '1';

test.describe('Basket', () => {
  let productsPage;
  let basketPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    basketPage = new BasketPage(page);

    await productsPage.open();
    await productsPage.dismissPopups();
  });

  test('TC-008: Add "Apple Juice" to basket and verify dynamic feedback', async () => {
    await productsPage.addProductToBasket(PRODUCT_NAME);

    await expect(productsPage.snackbarMessage).toBeVisible();
    await expect(productsPage.header.basketButton).toContainText(EXPECTED_COUNT_AFTER_ADD);
  });

  test('TC-009: Open basket and verify added product details', async () => {
    await productsPage.addProductToBasket(PRODUCT_NAME);

    await basketPage.header.openBasket();
    await expect(basketPage.getBasketItem(PRODUCT_NAME)).toBeVisible();
  });
});
