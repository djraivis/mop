# API Mapping Lab

This is a small Next.js learning repo built with TypeScript and the App Router. The goal is to practice a simple but important front-end pattern:

1. Fetch raw data from an API.
2. Map that raw payload into a UI-friendly model.
3. Render components from the mapped shape instead of the backend shape.

## What the repo demonstrates

- Server-side data fetching in `app/page.tsx`.
- A dedicated mapper in `lib/users.ts`.
- Flattening nested API fields into a simpler object for rendering.
- Normalizing values such as usernames and website URLs before the UI uses them.
- A local fallback payload so the learning example still works if the external API is unavailable.

## Run the project

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Key files

- `app/page.tsx`: fetches data and renders the learning page.
- `lib/users.ts`: contains the raw API type, mapped UI type, mapper function, and fetch helper.
- `app/globals.css`: holds the global styling for the demo UI.

## Mapping idea in one sentence

Instead of letting your components deal with nested backend fields like `address.city` or partial values like `website`, create one mapper function that converts them into clean properties such as `location` and `websiteUrl`.

## Useful commands

```bash
npm run lint
npm run build
```
