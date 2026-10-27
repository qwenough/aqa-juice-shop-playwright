import { API_ENDPOINTS, DEFAULT_PRODUCT_QUANTITY, HTTP_STATUS } from '../../config/constants.js';
import { httpClient } from '../utils/httpClient.js';

/**
 * Adds a product to the basket.
 *
 * @param {string} baseUrl - API base URL.
 * @param {string} token - Bearer JWT token.
 * @param {number} productId - Product ID.
 * @param {number} basketId - Basket ID.
 * @param {number} [quantity=DEFAULT_PRODUCT_QUANTITY] - Quantity of the product.
 * @returns  {Promise<object>} - Object containing status, parsed body, and basket item ID.
 */
export async function addToBasket(
  baseUrl,
  token,
  productId,
  basketId,
  quantity = DEFAULT_PRODUCT_QUANTITY,
) {
  const url = new URL(API_ENDPOINTS.BASKET_ITEMS, baseUrl).toString();

  const response = await httpClient(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ ProductId: productId, BasketId: String(basketId), quantity }),
  });

  if (response.status === HTTP_STATUS.OK) {
    return { ...response, basketItemId: response.body?.data?.id };
  }

  return response;
}

/**
 * Fetches basket content.
 *
 * @param {string} baseUrl - API base URL.
 * @param {string} [token] - Optional Bearer JWT token.
 * @param {string|number} basketId - Basket ID.
 * @returns {Promise<object>} - Object containing status, parsed body
 */
export async function getBasket(baseUrl, token, basketId) {
  const url = new URL(`${API_ENDPOINTS.BASKET}/${basketId}`, baseUrl).toString();
  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  return await httpClient(url, { headers });
}

/**
 * Deletes an item from the basket.
 *
 * @param {string} baseUrl - API base URL.
 * @param {string} token - Bearer JWT token.
 * @param {number} basketItemId - ID of the basket item record.
 * @returns {Promise<object>} - Object containing status, parsed body.
 */
export async function removeFromBasket(baseUrl, token, basketItemId) {
  const url = new URL(`${API_ENDPOINTS.BASKET_ITEMS}/${basketItemId}`, baseUrl).toString();

  return await httpClient(url, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
