/**
 * <race-calendar> Web Component
 *
 * Attributes:
 *   api-url       — base URL of races-api  (required)
 *                   e.g. "http://localhost:8081"
 *   api-key       — X-Internal-Key header value (required for protected endpoint)
 *   region        — "spb" | "cyprus" | "" (all)  default: ""
 *   limit         — max races to show            default: 10
 *   upcoming-only — "true" | "false"             default: "true"
 *   theme         — "dark" | "light"             default: "dark"
 *
 * Usage:
 *   <race-calendar
 *     api-url="http://localhost:8081"
 *     api-key="YOUR_INTERNAL_KEY"
 *     region="spb"
 *     limit="5"
 *   ></race-calendar>
 *
 * The API key is passed as an HTTP header — it is never embedded in the URL
 * and is not visible in the DOM once set.
 */

import { styles } from './styles.js';
import { renderRaceList, renderError, renderLoading, renderEmpty } from './templates.js';
import { fetchRaces } from './api.js';

export class RaceCalendar extends HTMLElement {
  // Watched attributes — triggers attributeChangedCallback on change
  static get observedAttributes() {
    return ['api-url', 'api-key', 'region', 'limit', 'upcoming-only', 'theme'];
  }

  constructor() {
    super();
    this._shadow = this.attachShadow({ mode: 'open' });
    this._abortController = null;
  }

  connectedCallback() {
    this._render();
    this._load();
  }

  disconnectedCallback() {
    this._abort();
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (oldVal !== newVal && this.isConnected) {
      this._load();
    }
  }

  // ── Private ─────────────────────────────────────────────────────────────

  _attr(name, fallback = '') {
    return this.getAttribute(name) ?? fallback;
  }

  _render(content = '') {
    this._shadow.innerHTML = `<style>${styles(this._attr('theme', 'dark'))}</style>${content}`;
  }

  _abort() {
    if (this._abortController) {
      this._abortController.abort();
      this._abortController = null;
    }
  }

  async _load() {
    this._abort();
    this._abortController = new AbortController();
    const signal = this._abortController.signal;

    this._render(renderLoading());

    const apiUrl    = this._attr('api-url');
    const apiKey    = this._attr('api-key');
    const region    = this._attr('region');
    const limit     = this._attr('limit', '10');
    const upcoming  = this._attr('upcoming-only', 'true');

    if (!apiUrl) {
      this._render(renderError('api-url attribute is required'));
      return;
    }

    try {
      const races = await fetchRaces({ apiUrl, apiKey, region, limit, upcoming, signal });
      if (races.length === 0) {
        this._render(renderEmpty(region));
      } else {
        this._render(renderRaceList(races, region));
      }
    } catch (err) {
      if (err.name === 'AbortError') return; // component was disconnected — ok
      this._render(renderError(err.message));
    }
  }
}
