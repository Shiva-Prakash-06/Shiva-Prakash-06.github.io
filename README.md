# Shiva Prakash’s portfolio

A React and Vite portfolio for business and financial analytics. The production site serves static HTML, including project pages. A small browser script plays one-time visual reveals on scroll. Content and navigation work with JavaScript disabled.

## Development

Use Node 22.12+ or Node 20.19+. Install dependencies with `npm ci` and start Vite with `npm run dev`.

## Build and verify

Run `npm run lint` followed by `npm run build` and `npm run check:routes`. To check direct entry without a single-page application fallback, run `python3 -m http.server 4178 --directory dist` and open a nested project URL.

The existing GitHub Actions workflow publishes `dist` on pushes to main. The build generates real directories for portfolio routes, static redirects for earlier URLs and a Pages-compatible 404 page.

## Edit the portfolio

- `src/data/portfolio.js` contains selected work, financial projections and contact details.
- `src/data/routes.js` lists public pages, sharing metadata and legacy destinations.
- `src/components/Profile.jsx` contains experience, education and credentials.
- `public/work` holds the public-facing visuals. Use redacted exports for client work.
- `public/resume.pdf` is the document served by the résumé links.
