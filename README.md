# Clariona Issues Dashboard

A simplified issues dashboard for reviewing circulating claims and narrative spread — built as a Clariona frontend take-home assignment.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- **Issue list** — table on desktop, cards on mobile with title, priority, sentiment, velocity, mentions, and ground-truth status
- **Sorting** — by priority or velocity (asc/desc)
- **Filtering** — by sentiment and ground-truth match (Confirmed / Disputed / Unverified)
- **Detail panel** — click an issue to view the full circulating claim and metadata; ground-truth status is color-coded
- **Visual badges** — scannable priority, sentiment, and ground-truth indicators
- **Empty & loading states** — handled when filters return no results or on initial load
- **Bonus** — search by title/ID, URL-persisted filter/sort state, velocity comparison chart (Recharts)

## Project structure

```
src/
├── app/              # Next.js App Router pages & layout
├── components/       # UI components (list, filters, detail, chart)
├── data/             # mock-issues.json (static data source)
├── lib/              # filtering, sorting, URL state helpers
└── types/            # TypeScript interfaces
```

## Tradeoffs & shortcuts

Given the 3–4 hour time box, I kept state in React with URL sync rather than adding Zustand — the dashboard is small enough that local state plus `useSearchParams` stays readable. The loading state is a brief simulated delay (400ms) since there is no real API; in production this would be replaced by actual fetch/suspense boundaries. I used Recharts over ECharts for a lighter bundle and simpler React integration. No component library was added — custom Tailwind badges and layout keep dependencies minimal while still meeting the visual scannability requirement.
