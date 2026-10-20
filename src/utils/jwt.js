const JWT_PAYLOAD_INDEX = 1;
const JWT_PARTS_COUNT = 3;

/**
 * Decodes JWT token payload.
 *
 * @param {string} token - Raw JWT token string.
 * @returns {object} Parsed payload containing user credentials and basket id.
 * @throws {TypeError} If token format is invalid.
 */
export function parseJwt(token) {
  if (typeof token !== 'string') {
    throw new TypeError('JWT token must be a string');
  }

  const parts = token.split('.');
  if (parts.length !== JWT_PARTS_COUNT) {
    throw new TypeError('Invalid JWT token structure');
  }

  return JSON.parse(atob(parts[JWT_PAYLOAD_INDEX]));
}
