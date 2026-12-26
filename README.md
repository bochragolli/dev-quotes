# Dev Quotes

One Chuck Norris joke at a time, from the [dev category](https://api.chucknorris.io/jokes/random?category=dev). Click **New quote** to get another one without reloading the page.

<a href="docs/desktop.png"><img src="docs/desktop.png" width="74%" alt="Desktop view with a retro terminal next to the quote"></a>
<a href="docs/mobile.png"><img src="docs/mobile.png" width="21%" alt="Phone view with the quote below the terminal"></a>

## Run it locally

Use Node.js 24 and npm. From the project folder, run

```sh
npm ci
npm run setup
npm run dev
```

Open [localhost:3000](http://localhost:3000). Setup generates the Prisma client and creates the SQLite database. You don't need an API key or a separate database server.

For a production build, run `npm run build` followed by `npm start` after setup. The server needs write access to `prisma/visitors.db` on persistent storage.

## What counts as a visitor?

Open the page, refresh it, then try a private window. Only the private window should add another visitor.

The [visitor endpoint](app/api/visitors/route.js) uses Prisma to increment a single counter and sets a one-year cookie. The count is approximate. Clearing cookies or switching browsers counts as another visit. Two tabs opened at the same time on a first visit can also count twice.

## How quotes load

Next.js builds the page as static HTML. The browser requests the first quote after the page opens, so the layout can appear immediately. You may see “Loading quote…” while the API responds.

If **New quote** draws the same joke, [Quote.jsx](app/Quote.jsx) asks once more. The second result stays on screen even if it repeats. This keeps a random draw from turning into an endless loop.

The [server route](app/api/quote/route.js) waits up to four seconds for the API. If a request fails, times out or returns unusable data, the page labels a saved quote and tries the API again on the next click.

## Database setup

This demo has one table. `prisma db push` creates it directly from the schema. For a shared production database, use Prisma Migrate so the team can review schema changes in Git and apply them in order.
