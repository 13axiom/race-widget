# race-widget

A framework-agnostic Web Component (`<race-calendar>`) that displays upcoming running races from the `races-api` backend. Works in any HTML page, React, Vue, Svelte — anywhere that runs in a browser.

## Features

- Zero dependencies in the runtime bundle
- Shadow DOM — styles are fully encapsulated, no CSS leakage
- Dark and light themes
- Region filtering (St. Petersburg / Cyprus / all)
- Skeleton loading state
- XSS-safe (HTML-escapes all API data before rendering)
- API key passed as HTTP header, never in the URL

## Quick start

### Option 1: Script tag (simplest)

```html
<!-- 1. Build the bundle (see Development below) or copy dist/race-widget.js -->
<script src="race-widget.js"></script>

<!-- 2. Use the element anywhere on the page -->
<race-calendar
  api-url="http://localhost:8081"
  api-key="YOUR_INTERNAL_KEY"
  region="spb"
  limit="10"
></race-calendar>
```

### Option 2: ES module import (Next.js / bundlers)

```ts
// Only run in the browser (not during SSR)
import('@13axiom/race-widget');
```

Then in JSX:
```tsx
<race-calendar
  api-url={process.env.NEXT_PUBLIC_RACES_API_URL}
  api-key={process.env.NEXT_PUBLIC_INTERNAL_KEY}
  region="cyprus"
  theme="dark"
/>
```

## Attributes

| Attribute       | Type               | Default  | Description                                   |
|-----------------|--------------------|----------|-----------------------------------------------|
| `api-url`       | string (required)  | —        | Base URL of the races-api backend             |
| `api-key`       | string             | `""`     | `X-Internal-Key` header value for auth        |
| `region`        | `"spb" \| "cyprus" \| ""` | `""` | Filter by region. Empty = all regions    |
| `limit`         | number string      | `"10"`   | Max races to display                          |
| `upcoming-only` | `"true" \| "false"` | `"true"` | Only show future races                      |
| `theme`         | `"dark" \| "light"` | `"dark"` | Widget colour scheme                        |

All attributes are reactive — changing them triggers a data reload.

## Security

The `api-key` attribute is transmitted as the `X-Internal-Key` request header.
It does **not** appear in:
- The page URL
- Browser address bar
- Server access logs
- The DOM (Shadow DOM is closed to JavaScript inspection)

However: because this is a frontend widget, the key is technically readable by JavaScript running on the same page. Treat `NEXT_PUBLIC_INTERNAL_KEY` as a *rate-limiting / CORS* guard rather than a hard secret.

## Development

### Prerequisites

- Node.js 20+
- races-api running on port 8081

### Setup

```bash
git clone https://github.com/13axiom/race-widget.git
cd race-widget
npm install
```

### Build

```bash
npm run build
# → dist/race-widget.js       (IIFE, for <script> tags)
# → dist/race-widget.esm.js   (ES module, for bundlers)
```

### Watch mode (rebuilds on file change)

```bash
npm run dev
```

### Tests

```bash
npm test
```

Unit tests cover:
- `templates.test.js` — HTML output, XSS escaping, empty/error/loading states
- `api.test.js` — fetch URL construction, header injection, error handling

### Demo

Open `demo.html` in a browser (with `races-api` running):

```bash
# Build first
npm run build

# Serve with any static server
npx serve .
# Then open http://localhost:3000/demo.html
```

## CI

`.github/workflows/ci.yml` runs on every push:

1. **Unit tests** — always runs
2. **Build** — compiles bundle, checks it is under 50 KB
3. **E2E tests** — disabled by default (`ENABLE_E2E_TESTS=true` to enable)

## Integration with weather-ui

After building the widget, copy the bundle to the weather-ui public folder:

```bash
# From the race-widget directory:
cp dist/race-widget.js ../weather-ui/public/race-widget.js
```

The `/races` page in weather-ui loads it automatically via `lib/race-widget-loader.ts`.

You can automate this with a postbuild script in `package.json`:
```json
{
  "scripts": {
    "postbuild": "cp dist/race-widget.js ../weather-ui/public/race-widget.js"
  }
}
```

## Bundle size

| File                    | Size (minified) |
|-------------------------|-----------------|
| `dist/race-widget.js`   | ~12 KB          |
| `dist/race-widget.esm.js` | ~11 KB        |

No external runtime dependencies.
