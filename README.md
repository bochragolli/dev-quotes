# Dev Quotes

A responsive Next.js page with a hand-drawn SVG terminal, random developer jokes and a persistent visitor counter. Styled with Tailwind CSS.

## Run locally

Use Node.js 24 LTS and npm. No API key or database server is required.

```sh
npm ci
npm run setup
npm run dev
```

Open http://localhost:3000. Setup creates the SQLite file if needed, generates Prisma Client and syncs the schema. For production, run `npm run build` and then `npm start` after setup. Use a single server with writable, persistent storage for `prisma/visitors.db`.

## How it works

- `app/api/quote/route.js` requests [a random dev joke](https://api.chucknorris.io/jokes/random?category=dev) without caching. If the service fails or repeats the current joke, the client shows a different saved dev joke and labels it. The next click retries the API.
- `app/Visitors.jsx` sends a POST on mount so prefetches and builds do not record visits. Prisma increments one SQLite counter atomically. A first-party HTTP-only cookie marks a browser for one year. Clearing cookies or opening a new browser profile counts again. This is an approximate count, and simultaneous first visits in multiple tabs can count twice.
- The client keeps the previous quote visible while loading and announces changes through a live region.

## Quick checks

1. Open the page and click New quote. The text should change while the visitor count stays the same.
2. Reload, then open a private window. Only the private window should increase the count.
3. Block `/api/quote` in browser developer tools. Check that a saved quote appears and the button still works.
4. At phone width, check that the illustration sits above the quote and the footer stays within the viewport.
