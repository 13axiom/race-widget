/**
 * Unit tests for template rendering functions.
 * No DOM / browser APIs needed — pure string output.
 */
import {
  renderRaceList,
  renderError,
  renderLoading,
  renderEmpty,
} from '../templates.js';

const SAMPLE_RACES = [
  {
    id: 1,
    title: 'SPb Marathon 2026',
    race_date: '2026-05-10T00:00:00Z',
    end_date: null,
    location: 'Saint Petersburg, Russia',
    region: 'spb',
    country: 'Russia',
    distances: '42km, 10km',
    url: 'https://example.com/spbmarathon',
  },
  {
    id: 2,
    title: 'Limassol Half Marathon',
    race_date: '2026-03-22T00:00:00Z',
    end_date: null,
    location: 'Limassol, Cyprus',
    region: 'cyprus',
    distances: '21km',
    url: 'https://example.com/limassol',
  },
];

describe('renderRaceList', () => {
  it('renders race titles', () => {
    const html = renderRaceList(SAMPLE_RACES, '');
    expect(html).toContain('SPb Marathon 2026');
    expect(html).toContain('Limassol Half Marathon');
  });

  it('renders race count in subtitle', () => {
    const html = renderRaceList(SAMPLE_RACES, '');
    expect(html).toContain('2 upcoming');
  });

  it('renders region badge for spb', () => {
    const html = renderRaceList(SAMPLE_RACES, 'spb');
    expect(html).toContain('St. Petersburg');
  });

  it('renders distances', () => {
    const html = renderRaceList(SAMPLE_RACES, '');
    expect(html).toContain('42km');
  });

  it('renders registration link', () => {
    const html = renderRaceList(SAMPLE_RACES, '');
    expect(html).toContain('https://example.com/spbmarathon');
  });

  it('escapes XSS in race title', () => {
    const xssRace = { ...SAMPLE_RACES[0], title: '<script>alert(1)</script>' };
    const html = renderRaceList([xssRace], '');
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });
});

describe('renderLoading', () => {
  it('renders skeleton elements', () => {
    const html = renderLoading();
    expect(html).toContain('skeleton');
    expect(html).toContain('sk-line');
  });
});

describe('renderError', () => {
  it('renders error message', () => {
    const html = renderError('Connection refused');
    expect(html).toContain('Connection refused');
    expect(html).toContain('error');
  });

  it('escapes XSS in error message', () => {
    const html = renderError('<script>bad()</script>');
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });
});

describe('renderEmpty', () => {
  it('renders empty state for a region', () => {
    const html = renderEmpty('spb');
    expect(html).toContain('No upcoming races');
  });

  it('renders empty state without region', () => {
    const html = renderEmpty('');
    expect(html).toContain('No upcoming races');
  });
});
