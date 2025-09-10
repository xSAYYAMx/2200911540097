# URL Shortener Frontend

React + Vite + Material UI interface for a URL shortener.

## Features
- Create short URLs with expiry and optional geo targeting (country code)
- List of links with copy/open/delete actions
- Expiry date & creation date visualization
- Statistics dashboard: totals, active/expired counts, geo distribution
- Graceful fallback demo data if backend not running

## Setup

Install dependencies and run the dev server (http://localhost:3000):

```
npm install
npm run dev
```

Adjust `BASE_URL` in `src/api/links.js` to point to your backend service.

## Expected Backend Endpoints
```
GET    /links          -> [{ id, shortCode, originalUrl, expiry, createdAt, clicks, geo }]
POST   /links          -> { id, shortCode, originalUrl, expiry, createdAt, clicks, geo }
DELETE /links/:id      -> 204
GET    /stats          -> { totalLinks, totalClicks, activeLinks, expiredLinks, geo: { CC: clicks } }
```

## Notes
- DataGrid used for efficient tabular UX (add @mui/x-data-grid if not already installed)
- Fallback demo objects let you preview UI without backend.
