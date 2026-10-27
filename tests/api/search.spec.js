import { test, expect } from '@playwright/test';
import { searchProducts } from '../../src/api/products.js';
import { HTTP_STATUS, STATUS_SUCCESS } from '../../config/constants.js';
import { SEARCH_QUERIES } from '../../config/testData.js';

test.describe('Products Search API', () => {
  test('TC-008: Search product by exact keyword', async ({ baseURL }) => {
    const response = await searchProducts(baseURL, SEARCH_QUERIES.APPLE_JUICE);

    expect(response.status).toBe(HTTP_STATUS.OK);
    expect(response.body).toMatchObject({
      status: STATUS_SUCCESS,
      data: expect.arrayContaining([
        expect.objectContaining({
          id: expect.any(Number),
          name: expect.stringContaining(SEARCH_QUERIES.APPLE_JUICE),
          price: expect.any(Number),
        }),
      ]),
    });
  });

  test('TC-010: Search with no matching items returns empty array', async ({ baseURL }) => {
    const response = await searchProducts(baseURL, SEARCH_QUERIES.NON_EXISTENT);

    expect(response.status).toBe(HTTP_STATUS.OK);
    expect(response.body).toEqual({
      status: STATUS_SUCCESS,
      data: [],
    });
  });

  test('TC-011: Search with empty query returns full catalog', async ({ baseURL }) => {
    const response = await searchProducts(baseURL, SEARCH_QUERIES.EMPTY);

    expect(response.status).toBe(HTTP_STATUS.OK);
    expect(response.body.status).toBe(STATUS_SUCCESS);
    expect(Array.isArray(response.body.data)).toBeTruthy();
    expect(response.body.data.length).toBeGreaterThan(0);
  });
});
