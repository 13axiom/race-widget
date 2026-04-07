/**
 * api.js — fetches races from races-api backend.
 *
 * The X-Internal-Key is passed as an HTTP header, not in the URL,
 * so it does not appear in server logs or the browser address bar.
 */

/**
 * @param {object} opts
 * @param {string} opts.apiUrl
 * @param {string} opts.apiKey
 * @param {string} opts.region
 * @param {string|number} opts.limit
 * @param {string} opts.upcoming  "true" | "false"
 * @param {AbortSignal} opts.signal
 * @returns {Promise<Race[]>}
 */
export async function fetchRaces({ apiUrl, apiKey, region, limit, upcoming, signal }) {
  const params = new URLSearchParams();
  if (region)   params.set('region',   region);
  if (limit)    params.set('limit',    String(limit));
  if (upcoming) params.set('upcoming', upcoming);

  const url = `${apiUrl.replace(/\/$/, '')}/api/v1/races?${params}`;

  const headers = { 'Accept': 'application/json' };
  if (apiKey) {
    headers['X-Internal-Key'] = apiKey;
  }

  const resp = await fetch(url, { headers, signal });

  if (!resp.ok) {
    throw new Error(`races-api error: HTTP ${resp.status}`);
  }

  return resp.json();
}
