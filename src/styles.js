/**
 * styles.js — scoped CSS for the <race-calendar> Shadow DOM.
 * All styles are self-contained — no external CSS leaks in or out.
 *
 * @param {'dark'|'light'} theme
 * @returns {string} CSS string
 */
export function styles(theme = 'dark') {
  const isDark = theme !== 'light';

  const colors = isDark
    ? {
        bg:         '#0f172a',
        surface:    '#1e293b',
        border:     '#334155',
        text:       '#f1f5f9',
        textMuted:  '#94a3b8',
        accent:     '#818cf8',
        accentGlow: 'rgba(129,140,248,0.3)',
        link:       '#a78bfa',
        skeleton:   '#334155',
        skeletonSh: '#475569',
        errorBg:    'rgba(239,68,68,0.1)',
        errorText:  '#fca5a5',
      }
    : {
        bg:         '#ffffff',
        surface:    '#f8fafc',
        border:     '#e2e8f0',
        text:       '#0f172a',
        textMuted:  '#64748b',
        accent:     '#6366f1',
        accentGlow: 'rgba(99,102,241,0.2)',
        link:       '#7c3aed',
        skeleton:   '#e2e8f0',
        skeletonSh: '#cbd5e1',
        errorBg:    'rgba(239,68,68,0.05)',
        errorText:  '#dc2626',
      };

  return `
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :host {
      display: block;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      font-size: 14px;
      color: ${colors.text};
    }

    /* ── Widget shell ── */
    .widget {
      background: ${colors.bg};
      border: 1px solid ${colors.border};
      border-radius: 16px;
      overflow: hidden;
    }

    .widget-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 16px 20px;
      border-bottom: 1px solid ${colors.border};
      background: ${colors.surface};
    }

    .widget-icon { font-size: 20px; }

    .widget-title {
      font-weight: 700;
      font-size: 15px;
      flex: 1;
    }

    .widget-subtitle {
      font-size: 12px;
      color: ${colors.textMuted};
    }

    .widget-footer {
      padding: 10px 20px;
      font-size: 11px;
      color: ${colors.textMuted};
      border-top: 1px solid ${colors.border};
      text-align: right;
    }

    .widget-footer a {
      color: ${colors.accent};
      text-decoration: none;
    }

    /* ── Race list ── */
    .race-list {
      display: flex;
      flex-direction: column;
      gap: 0;
    }

    /* ── Race card ── */
    .race-card {
      padding: 16px 20px;
      border-bottom: 1px solid ${colors.border};
      transition: background 0.15s ease;
    }

    .race-card:last-child { border-bottom: none; }

    .race-card:hover { background: ${colors.surface}; }

    .race-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 6px;
    }

    .race-date {
      font-size: 12px;
      color: ${colors.textMuted};
      flex: 1;
    }

    .badge {
      font-size: 11px;
      color: #fff;
      padding: 2px 8px;
      border-radius: 999px;
      font-weight: 600;
      white-space: nowrap;
    }

    .race-title {
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 6px;
      line-height: 1.4;
    }

    .race-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 8px;
    }

    .meta-item {
      font-size: 12px;
      color: ${colors.textMuted};
    }

    .race-link {
      display: inline-block;
      font-size: 12px;
      font-weight: 600;
      color: ${colors.link};
      text-decoration: none;
      padding: 4px 12px;
      border: 1px solid ${colors.link};
      border-radius: 999px;
      transition: background 0.15s ease, box-shadow 0.15s ease;
    }

    .race-link:hover {
      background: ${colors.accentGlow};
      box-shadow: 0 0 8px ${colors.accentGlow};
    }

    /* ── Skeleton loading ── */
    @keyframes shimmer {
      0%   { background-position: -200px 0; }
      100% { background-position: calc(200px + 100%) 0; }
    }

    .skeleton { pointer-events: none; }

    .sk-line {
      height: 12px;
      border-radius: 6px;
      margin-bottom: 10px;
      background: linear-gradient(
        90deg,
        ${colors.skeleton} 25%,
        ${colors.skeletonSh} 37%,
        ${colors.skeleton} 63%
      );
      background-size: 400px 100%;
      animation: shimmer 1.4s ease infinite;
    }

    .sk-short  { width: 40%; }
    .sk-long   { width: 80%; height: 14px; }
    .sk-medium { width: 60%; }

    /* ── Error state ── */
    .error-state {
      padding: 32px 20px;
      text-align: center;
      background: ${colors.errorBg};
    }

    .error-icon   { font-size: 28px; }
    .error-message { color: ${colors.errorText}; margin-top: 8px; font-size: 13px; }

    /* ── Empty state ── */
    .empty-state {
      padding: 32px 20px;
      text-align: center;
    }

    .empty-icon    { font-size: 28px; }
    .empty-message { color: ${colors.textMuted}; margin-top: 8px; font-size: 13px; }
  `;
}
