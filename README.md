# Next.js Atomic Boilerplate

Beginner-friendly Next.js boilerplate using:

- App Router
- TypeScript
- CSS Modules
- Simple section-based component structure
- Reusable API + types + config layering

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- ESLint
- CSS Modules

## Project Structure

```text
.
├── .env.example
├── .env.local
├── .gitignore
├── README.md
├── app
│   ├── components
│   │   ├── StarField
│   │   │   ├── StarField.module.css
│   │   │   └── StarField.tsx
│   │   ├── cards
│   │   │   ├── DetailsCard
│   │   │   ├── RelatedFilmsCard
│   │   │   ├── RelatedStarshipsCard
│   │   │   ├── StarshipCard
│   │   │   └── VehicleCard
│   │   └── sections
│   │       ├── CategoryCards
│   │       ├── CategoryExplorer
│   │       ├── CategoryList
│   │       ├── DetailLayout
│   │       ├── Footer
│   │       ├── Header
│   │       └── Main
│   ├── films
│   │   ├── [id]
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── layout.tsx
│   ├── lib
│   │   ├── api.ts
│   │   ├── config.ts
│   │   ├── getResourceSubtitle.ts
│   │   └── types
│   │       ├── film.ts
│   │       ├── person.ts
│   │       ├── planet.ts
│   │       ├── species.ts
│   │       ├── starship.ts
│   │       └── vehicle.ts
│   ├── page.tsx
│   ├── people
│   │   ├── [id]
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── planets
│   │   ├── [id]
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── species
│   │   ├── [id]
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── starships
│   │   ├── [id]
│   │   │   └── page.tsx
│   │   ├── page.module.css
│   │   └── page.tsx
│   ├── styles
│   │   └── globals.css
│   └── vehicles
│       ├── [id]
│       │   └── page.tsx
│       └── page.tsx
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── public
│   └── favicon.ico
└── tsconfig.json
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create your local environment file:

```bash
cp .env.example .env.local
```

3. Run the app:

```bash
npm run dev
```

4. Open:

```text
http://localhost:3000
```

## Environment Variables

Set in `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://swapi.info/api
NEXT_PUBLIC_CACHE_MODE=no-store
```

## Available Scripts

- `npm run dev` - start development server
- `npm run build` - production build
- `npm run start` - run production server
- `npm run lint` - run ESLint

## Routes

- `/` - Home page, renders a vehicle card
- `/vehicles/[id]` - Dynamic vehicle page (example: `/vehicles/4`)

## Design Rules in This Boilerplate

- Keep presentational UI in components
- Keep API logic in `app/lib/api.ts`
- Keep constants in `app/lib/config.ts`
- Keep shared types in `app/lib/types/`
- Keep each styled component co-located with its CSS module

## Why This Boilerplate

- Easy to understand for beginners
- Scales cleanly as features grow
- Encourages reusable, testable components
- Keeps concerns separated from day one

## How To Add A New Feature

1. Define or extend types in `app/lib/types/`.
2. Add API function(s) in `app/lib/api.ts`.
3. Add reusable UI building blocks in `app/components/sections/`.

4. Compose feature UI in a route page (`app/page.tsx` or `app/your-route/page.tsx`).
5. Add or update CSS Modules next to each component.
6. Run `npm run lint` and verify the route in the browser.

Quick checklist:

- Type added/updated
- API call added
- UI component(s) created
- Route wired
- Styles added
- Lint passes

## Example: Add A Starship Card

1. Add a new type file:

- `app/lib/types/starship.ts`

2. Add an API helper in `app/lib/api.ts`:

```ts
export async function getStarship(id: number): Promise<Starship> {
  const response = await fetch(`${API_BASE_URL}/starships/${id}`, {
    cache: FETCH_CACHE,
  })
  return response.json()
}
```

3. Create UI components:

- `app/components/cards/StarshipCard.tsx`
- optional helper components if needed

4. Add route page:

- `app/starships/[id]/page.tsx`

5. Wire the route page:

```tsx
import { getStarship } from "../../lib/api"
import StarshipCard from "../../components/cards/StarshipCard"

type StarshipPageProps = {
  params: Promise<{ id: string }>
}

export default async function StarshipPage({ params }: StarshipPageProps) {
  const { id } = await params
  const starship = await getStarship(Number(id))

  return <StarshipCard starship={starship} />
}
```

6. Run `npm run lint` and test:

- `/starships/9`

## Example: Add A Starships List Page

1. Add a list API helper in `app/lib/api.ts`:

```ts
export async function getStarships(): Promise<Starship[]> {
  const response = await fetch(`${API_BASE_URL}/starships`, {
    cache: FETCH_CACHE,
  })
  return response.json()
}
```

2. Add a list route page:

- `app/starships/page.tsx`

3. Wire the list page:

```tsx
import { getStarships } from "../lib/api"
import StarshipCard from "../components/cards/StarshipCard"

export default async function StarshipsPage() {
  const starships = await getStarships()

  return (
    <div>
      {starships.map((starship) => (
        <StarshipCard key={starship.name} starship={starship} />
      ))}
    </div>
  )
}
```

4. Optional next step:

- Create a dedicated `StarshipList` section to keep page files thin.

5. Run `npm run lint` and test:

- `/starships`
