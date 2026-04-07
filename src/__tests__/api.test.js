/**
 * Unit tests for the api.js fetchRaces function.
 * Uses the global fetch mock (jest-environment-jsdom provides it).
 */
import { fetchRaces } from '../api.js';

const MOCK_RACES = [
  { id: 1, title: 'SPb Marathon', region: 'spb', race_date: '2026-05-10T00:00:00Z' },
];

beforeEach(() => {
  global.fetch = jest.fn();
});

afterEach(() => {
  jest.resetAllMocks();
});

describe('fetchRaces', () => {
  it('builds the correct URL with region and limit params', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => MOCK_RACES,
    });

    await fetchRaces({
      apiUrl: 'http://localhost:8081',
      apiKey: 'test-key',
      region: 'spb',
      limit: '5',
      upcoming: 'true',
      signal: undefined,
    });

    const [calledUrl] = global.fetch.mock.calls[0];
    expect(calledUrl).toContain('region=spb');
    expect(calledUrl).toContain('limit=5');
    expect(calledUrl).toContain('upcoming=true');
    expect(calledUrl).toContain('/api/v1/races');
  });

  it('sends X-Internal-Key header', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => MOCK_RACES,
    });

    await fetchRaces({
      apiUrl: 'http://localhost:8081',
      apiKey: 'secret-abc',
      region: '',
      limit: '10',
      upcoming: 'true',
    });

    const [, options] = global.fetch.mock.calls[0];
    expect(options.headers['X-Internal-Key']).toBe('secret-abc');
  });

  it('does NOT send X-Internal-Key if apiKey is empty', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    });

    await fetchRaces({
      apiUrl: 'http://localhost:8081',
      apiKey: '',
      region: '',
      limit: '10',
      upcoming: 'true',
    });

    const [, options] = global.fetch.mock.calls[0];
    expect(options.headers['X-Internal-Key']).toBeUndefined();
  });

  it('throws on non-OK response', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 401,
    });

    await expect(fetchRaces({
      apiUrl: 'http://localhost:8081',
      apiKey: 'bad',
      region: '',
      limit: '10',
      upcoming: 'true',
    })).rejects.toThrow('HTTP 401');
  });

  it('returns parsed race array', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => MOCK_RACES,
    });

    const result = await fetchRaces({
      apiUrl: 'http://localhost:8081',
      apiKey: 'key',
      region: '',
      limit: '10',
      upcoming: 'true',
    });

    expect(result).toEqual(MOCK_RACES);
  });
});
