import { test, expect } from '../../src/fixtures/authFixture.js';
import { ProductsPage } from '../../src/pages/ProductsPage.js';
import { BasketPage } from '../../src/pages/BasketPage.js';

const PRODUCT_NAME = 'Apple Juice';

test.describe('Basket', () => {
  test.describe.configure({ mode: 'serial' });

  test.afterEach(async ({ authenticatedPage }) => {
    const basketPage = new BasketPage(authenticatedPage);
    await basketPage.open();
    await basketPage.deleteItemIfExists(PRODUCT_NAME);
  });

  test('TC-008: Add "Apple Juice" to basket and verify dynamic feedback', async ({
    authenticatedPage,
  }) => {
    const productsPage = new ProductsPage(authenticatedPage);

    await productsPage.addProductToBasket(PRODUCT_NAME);

    await expect(productsPage.snackbarMessage).toBeVisible();
    await expect(productsPage.header.basketButton).toContainText(/[1-9]/);
  });

  test('TC-009: Open basket and verify added product details', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    const basketPage = new BasketPage(authenticatedPage);

    await productsPage.addProductToBasket(PRODUCT_NAME);
    await basketPage.header.openBasket();

    await expect(basketPage.getBasketItem(PRODUCT_NAME)).toBeVisible();
  });
});
