/**
 * templates.js — pure functions that return HTML strings for the widget UI.
 * No framework dependencies — just template literals.
 */

/**
 * Formats a date string as "15 Oct 2025".
 * @param {string} dateStr
 */
function formatDate(dateStr) {
  if (!dateStr) return '—';
  try {
    return new Date(dateStr).toLocaleDateString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

/**
 * Region display names.
 */
const REGION_LABELS = {
  spb:    '🏙️ St. Petersburg',
  cyprus: '🌴 Cyprus',
};

function regionBadge(region) {
  const label = REGION_LABELS[region];
  if (!label) return '';
  const color = region === 'spb' ? '#7c3aed' : '#0891b2';
  return `<span class="badge" style="background:${color}">${label}</span>`;
}

/**
 * Single race card.
 */
function raceCard(race) {
  const dateStr = formatDate(race.race_date);
  const endStr  = race.end_date ? ` – ${formatDate(race.end_date)}` : '';

  return `
    <article class="race-card">
      <div class="race-header">
        <span class="race-date">${dateStr}${endStr}</span>
        ${regionBadge(race.region)}
      </div>
      <h3 class="race-title">${escapeHtml(race.title)}</h3>
      <div class="race-meta">
        ${race.location ? `<span class="meta-item">📍 ${escapeHtml(race.location)}</span>` : ''}
        ${race.distances ? `<span class="meta-item">🏃 ${escapeHtml(race.distances)}</span>` : ''}
      </div>
      ${race.url
        ? `<a class="race-link" href="${escapeHtml(race.url)}" target="_blank" rel="noopener noreferrer">
             Register →
           </a>`
        : ''}
    </article>
  `;
}

/** Render a list of races. */
export function renderRaceList(races, region) {
  const regionTitle = region ? (REGION_LABELS[region] ?? region) : 'All Regions';
  return `
    <div class="widget">
      <div class="widget-header">
        <span class="widget-icon">🏅</span>
        <span class="widget-title">Race Calendar</span>
        <span class="widget-subtitle">${regionTitle} · ${races.length} upcoming</span>
      </div>
      <div class="race-list">
        ${races.map(raceCard).join('')}
      </div>
      <div class="widget-footer">
        Powered by <a href="https://aims-worldrunning.org" target="_blank" rel="noopener">AIMS</a>
      </div>
    </div>
  `;
}

/** Render a loading skeleton. */
export function renderLoading() {
  return `
    <div class="widget">
      <div class="widget-header">
        <span class="widget-icon">⏳</span>
        <span class="widget-title">Race Calendar</span>
      </div>
      <div class="race-list">
        ${Array(3).fill(0).map(() => `
          <div class="race-card skeleton">
            <div class="sk-line sk-short"></div>
            <div class="sk-line sk-long"></div>
            <div class="sk-line sk-medium"></div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/** Render an error state. */
export function renderError(message) {
  return `
    <div class="widget">
      <div class="error-state">
        <span class="error-icon">⚠️</span>
        <p class="error-message">${escapeHtml(message)}</p>
      </div>
    </div>
  `;
}

/** Render an empty state. */
export function renderEmpty(region) {
  const label = region ? (REGION_LABELS[region] ?? region) : 'this region';
  return `
    <div class="widget">
      <div class="empty-state">
        <span class="empty-icon">🗓️</span>
        <p class="empty-message">No upcoming races found for ${label}.</p>
      </div>
    </div>
  `;
}

/** Simple HTML escaping to prevent XSS in race data from API. */
function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
