import { test, expect } from '@playwright/test';
import { login } from '../../src/api/auth.js';
import { addToBasket, getBasket, removeFromBasket } from '../../src/api/basket.js';
import { USERS, BASKET_TEST_DATA } from '../../config/testData.js';
import { HTTP_STATUS, DEFAULT_PRODUCT_QUANTITY, STATUS_SUCCESS } from '../../config/constants.js';
import { parseJwt } from '../../src/utils/jwt.js';

test.describe('Basket API', () => {
  test('TC-013: Add product to basket', async ({ baseURL }) => {
    const auth = await login(baseURL, USERS.VALID.EMAIL, USERS.VALID.PASSWORD);
    const authToken = auth.token;
    const userBasketId = parseJwt(authToken).bid;

    let createdBasketItemId = null;

    try {
      const currentBasket = await getBasket(baseURL, authToken, userBasketId);
      const existingProduct = currentBasket.body?.data?.Products?.find(
        (p) => p.id === BASKET_TEST_DATA.TEST_PRODUCT_ID,
      );
      if (existingProduct) {
        await removeFromBasket(baseURL, authToken, existingProduct.BasketItem.id);
      }

      const response = await addToBasket(
        baseURL,
        authToken,
        BASKET_TEST_DATA.TEST_PRODUCT_ID,
        userBasketId,
        DEFAULT_PRODUCT_QUANTITY,
      );

      expect(response.status).toBe(HTTP_STATUS.OK);
      expect(response.body.status).toBe(STATUS_SUCCESS);
      expect(response.body.data.ProductId).toBe(BASKET_TEST_DATA.TEST_PRODUCT_ID);
      expect(response.body.data.quantity).toBe(DEFAULT_PRODUCT_QUANTITY);

      createdBasketItemId = response.basketItemId;
    } finally {
      if (createdBasketItemId) {
        const deleteResponse = await removeFromBasket(baseURL, authToken, createdBasketItemId);
        expect(deleteResponse.status).toBe(HTTP_STATUS.OK);
      }
    }
  });

  test("TC-021: Access another user's basket", async ({ baseURL }) => {
    test.fail(true, 'Known Juice Shop BOLA vulnerability: server returns 200 instead of 403');

    const userA = await login(baseURL, USERS.VALID.EMAIL, USERS.VALID.PASSWORD);
    const userB = await login(baseURL, USERS.OTHER_USER.EMAIL, USERS.OTHER_USER.PASSWORD);

    const userBBasketId = parseJwt(userB.token).bid;

    const response = await getBasket(baseURL, userA.token, userBBasketId);

    expect(response.status).toBe(HTTP_STATUS.FORBIDDEN);
  });
});
