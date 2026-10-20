import { API_ENDPOINTS, DEFAULT_SEARCH_QUERY } from '../../config/constants.js';
import { httpClient } from '../utils/httpClient.js';

/**
 * Searches products in the catalog by query string.
 *
 * @param {string} baseUrl - Target API base URL.
 * @param {string} [query=DEFAULT_SEARCH_QUERY] - Search term.
 * @returns {Promise<object>} Object containing status and response body.
 */
export async function searchProducts(baseUrl, query = DEFAULT_SEARCH_QUERY) {
  const url = new URL(API_ENDPOINTS.PRODUCTS_SEARCH, baseUrl);
  url.searchParams.set('q', query);

  return await httpClient(url.toString());
}
