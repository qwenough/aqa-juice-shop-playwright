import { API_ENDPOINTS, HTTP_STATUS } from '../../config/constants.js';
import { parseJwt } from '../utils/jwt.js';
import { httpClient } from '../utils/httpClient.js';

/**
 * Sends login request and returns response data.
 *
 * @param {string} baseUrl - Target API base URL.
 * @param {string} email - User email.
 * @param {string} password - User password.
 * @returns {Promise<object>} - Object containing status, full body, token, and basketId.
 */
export async function login(baseUrl, email, password) {
  const url = new URL(API_ENDPOINTS.LOGIN, baseUrl).toString();

  const response = await httpClient(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (response.status === HTTP_STATUS.OK) {
    const token = response.body?.authentication?.token;

    if (!token) {
      throw new Error('API Error: Missing authentication token in response body');
    }

    const basketId = parseJwt(token).bid;
    return { ...response, token, basketId };
  }

  return response;
}
