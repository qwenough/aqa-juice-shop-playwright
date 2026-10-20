/**
 * HTTP client to process fetch requests.
 *
 * @param {string} url - Target URL.
 * @param {object} [options={}] - Fetch configuration options.
 * @returns {Promise<{status: number, body: any}>} - Object containing HTTP status and parsed body or error text.
 */
export async function httpClient(url, options = {}) {
  const response = await fetch(url, options);

  if (response.ok) {
    const body = await response.json().catch(() => null);
    return { status: response.status, body };
  }

  const errorText = await response.text();
  return { status: response.status, body: errorText };
}
