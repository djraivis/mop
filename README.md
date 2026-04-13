# Star Wars Explorer

A polished Star Wars data explorer built with Next.js, TypeScript, and CSS Modules.

The app uses the Star Wars API to present films, people, planets, species, starships, and vehicles through a consistent list-and-detail experience with an atmospheric sci-fi visual style.

## Features

- immersive landing page with category entry points
- sortable list views for all main Star Wars resources
- detail pages with related entities
- responsive layout for desktop and mobile
- reusable API layer and shared TypeScript types
- subtle holographic styling, stars, aurora, and depth effects

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- CSS Modules
- ESLint

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Start the development server

```bash
npm run dev
```

3. Open the app

```text
http://localhost:3000
```

## Optional Environment Variables

The project works out of the box, but you can override the API configuration with a local environment file.

Create a file named `.env.local` and add:

```env
NEXT_PUBLIC_API_URL=https://swapi.info/api
NEXT_PUBLIC_CACHE_MODE=no-store
```

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Main Routes

- `/` — homepage
- `/films` — films list
- `/people` — people list
- `/planets` — planets list
- `/species` — species list
- `/starships` — starships list
- `/vehicles` — vehicles list

Each list item links to a detail page with related entities.

## Project Structure

```text
app/
├── components/
│   ├── StarField/
│   ├── PlanetOrnaments/
│   ├── cards/
│   └── sections/
├── films/
├── people/
├── planets/
├── species/
├── starships/
├── vehicles/
├── lib/
│   ├── api.ts
│   ├── config.ts
│   └── types/
├── styles/
└── page.tsx
```

## Implementation Notes

- API fetching lives in `app/lib/api.ts`
- shared configuration lives in `app/lib/config.ts`
- resource typing lives in `app/lib/types/`
- UI is split into reusable cards and section components
- styling is co-located with CSS Modules

## Design Goals

This project focuses on:

- clean information hierarchy
- consistent spacing and layout across pages
- lightweight but polished interactions
- a cinematic Star Wars-inspired look without making the UI busy

## Future Improvements

Possible next steps include:

- search and filter across resources
- loading and error states polish
- unit or integration tests
- deployment configuration

## Data Source

Star Wars data is provided by the Star Wars API:

- https://swapi.info
