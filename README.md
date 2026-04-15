# Star Wars Explorer

A personal project built to deepen my understanding of TypeScript and Next.js while enjoying the creative side of building. The app lets you explore Star Wars universe data — people, films, planets, species, starships, and vehicles — fetched from the [SWAPI](https://swapi.info) public API.

This project has been a meaningful journey for me. It strengthened my understanding of TypeScript and Next.js while allowing me to enjoy the creative side of building. I enjoy exploring how things work behind the scenes — learning, refining, and improving. With a background in music and sport, I bring rhythm, discipline, and creativity into my work. Above all, this project reflects my curiosity, dedication to craft, and where I aim to grow next.

## Features

- Browse all six Star Wars resource categories from the home page
- List view for each category with paginated or full results
- Detail view for every resource with a holographic card design
- Related entities panel — cross-links to films, people, planets, species, starships, and vehicles from each detail page
- Pointer-driven card tilt effect on desktop (max 5°, mouse-only)
- Animated starfield background with slow parallax drift
- Planet ornament scene (aurora horizon + orb) rendered in pure CSS/SVG
- Back-navigation leave transition: breadcrumb fades, heading slides left
- Viewport-locked detail layout on desktop — only the related entities panel scrolls
- Mobile-first responsive layout: detail card stacks above related entities, full-page natural scroll
- Consistent breadcrumb alignment across home, list, and detail pages
- Custom scrollbar styling on the related entities panel

## Tech Stack

- **Next.js 16** — App Router, server components for data fetching
- **React 19**
- **TypeScript**
- **CSS Modules** — all component styles co-located
- **ESLint**

## Project Structure

```text
app/
├── components/
│   ├── PlanetOrnaments/     # CSS/SVG planet scene with aurora horizon
│   ├── StarField/           # Animated starfield background
│   ├── cards/
│   │   ├── DetailsCard/     # Holographic detail card with tilt effect
│   │   ├── RelatedEntitiesPanel/  # Scrollable cross-linked related resources
│   │   ├── FilmRelatedEntities/
│   │   ├── RelatedFilmsCard/
│   │   ├── RelatedStarshipsCard/
│   │   ├── StarshipCard/
│   │   └── VehicleCard/
│   └── sections/
│       ├── CategoryCards/   # Home page resource grid
│       ├── CategoryExplorer/
│       ├── CategoryList/    # Per-category list view
│       ├── DetailLayout/    # Split layout: sticky card + scrollable aside
│       ├── Footer/
│       ├── Header/
│       └── Main/            # Page wrapper with viewport-lock support
├── films/[id]/              # Film detail page
├── people/[id]/             # Person detail page
├── planets/[id]/            # Planet detail page
├── species/[id]/            # Species detail page
├── starships/[id]/          # Starship detail page
├── vehicles/[id]/           # Vehicle detail page
├── lib/
│   ├── api.ts               # Cached fetch helpers for all SWAPI resources
│   ├── config.ts            # API base URL + cache mode constants
│   ├── tilt.ts              # Pointer-driven tilt handlers (CSS variables)
│   └── types/               # TypeScript interfaces for all 6 resource types
└── styles/
    └── globals.css          # CSS custom properties, resets, global tokens
```

## Routes

| Route             | Description                                         |
| ----------------- | --------------------------------------------------- |
| `/`               | Home — category grid with "About this project" note |
| `/films`          | All films                                           |
| `/films/[id]`     | Film detail + related resources                     |
| `/people`         | All people                                          |
| `/people/[id]`    | Person detail + related resources                   |
| `/planets`        | All planets                                         |
| `/planets/[id]`   | Planet detail + related resources                   |
| `/species`        | All species                                         |
| `/species/[id]`   | Species detail + related resources                  |
| `/starships`      | All starships                                       |
| `/starships/[id]` | Starship detail + related resources                 |
| `/vehicles`       | All vehicles                                        |
| `/vehicles/[id]`  | Vehicle detail + related resources                  |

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

4. Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

```env
NEXT_PUBLIC_API_URL=https://swapi.info/api
NEXT_PUBLIC_CACHE_MODE=no-store
```

## Available Scripts

- `npm run dev` — start development server
- `npm run build` — production build
- `npm run start` — run production server
- `npm run lint` — run ESLint

## Design Notes

- **Depth layers**: StarField at `z-index: -2`, planet scene at `z-index: -1`, UI at `z-index: 1`
- **Tilt effect**: pointer position mapped to CSS `--tilt-x` / `--tilt-y` variables, applied as a perspective transform on the detail card. Mouse-only (no touch). See `TILT-EFFECT-README.md` for full implementation guide.
- **Viewport lock**: detail pages use `lockToViewport` on `<Main>` so only the related entities panel scrolls on desktop
- **Mobile breakpoint**: 820px — layout switches to natural full-page scroll with stacked card + panel
- **Leave transition**: clicking the breadcrumb back-link triggers an `isLeaving` state; breadcrumb fades and heading slides 6px left before navigation fires (170ms delay)

## Data Source

All data comes from the public [SWAPI](https://swapi.info/api) — no API key required.
