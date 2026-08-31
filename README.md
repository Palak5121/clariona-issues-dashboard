# Clariona — Issues Dashboard (Take-home)

**Palak** · [@Palak5121](https://github.com/Palak5121)

Hey! This is my submission for the Clariona frontend take-home.

It's a single-page dashboard that loads issues from `src/data/mock-issues.json` — no API, no auth, just the mock data you provided.

## Run it locally

```bash
npm install
npm run dev
```

Then open **http://localhost:3000**

Build check: `npm run build`

## What's implemented

**Required**
- Issue list (table on desktop, cards on mobile) — title, priority, sentiment, velocity, mentions, ground truth
- Sort by priority or velocity
- Filter by sentiment + ground truth status
- Detail panel on click — shows circulating claim with color-coded ground truth (green / amber / grey)
- Badge colors for priority and sentiment so you can scan the list quickly
- Responsive layout
- Empty state when filters match nothing
- Loading spinner on first mount (simulated — there's no real fetch)

**Bonus (had a bit of extra time)**
- Search by title or issue ID
- Filters/sort persisted in the URL so you can share or refresh without losing state
- Small velocity bar chart at the bottom (Recharts)

## How I structured it

```
src/
  app/           → page + layout
  components/    → list, filters, detail panel, chart, badges
  data/          → mock-issues.json
  lib/           → filter/sort helpers + URL sync
  types/         → Issue types
```

I split badges into their own file since priority/sentiment/ground-truth styling gets reused in the list and detail panel. Filter logic lives in `lib/issues.ts` so the components stay mostly presentational.

## Tradeoffs / things I'd do differently with more time

- **No component library** — went with plain Tailwind + native `<select>` inputs to stay fast. shadcn would look nicer but felt like overkill for ~8 rows of data.
- **URL state** — kept it simple with `useSearchParams` + `router.replace`. Works fine here; wouldn't scale to dozens of filter params without a small hook abstraction.
- **Loading state** — faked with a 400ms timeout since the JSON is static. Real app would use Suspense or a fetch hook.
- **Detail panel on mobile** — bottom sheet instead of a separate route. Good enough for the assignment; a dedicated `/issues/[id]` page might be cleaner long-term.
- **Chart** — only shows velocity for the currently filtered set. Didn't add mentions as a second series to keep the tooltip simple.

Happy to walk through any of this on a call.
