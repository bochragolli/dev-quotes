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

## What happens if the API is down?

The [Next.js route](app/api/quote/route.js) gives the API four seconds to respond. If the request fails or returns the same joke twice, [Quote.jsx](app/Quote.jsx) picks a different saved joke and labels it. The next click tries the API again.

The [page layout](app/page.jsx) uses Tailwind to move the illustration above the quote on small screens.
