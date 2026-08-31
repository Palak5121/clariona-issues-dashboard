# Submission notes

Use this when replying to Clariona.

---

## Email reply (copy/paste and fill in your details)

**Subject:** Clariona Frontend Take-home — [Your Name]

Hi,

Please find my submission for the Issues Dashboard take-home:

**Repo:** https://github.com/YOUR_USERNAME/clariona-issues-dashboard

**Run:**
```bash
npm install && npm run dev
```

It covers all the required items — issue list with sorting/filtering, detail panel with ground-truth styling, responsive layout, and empty/loading states. I also added search, URL-persisted filters, and a small velocity chart since I had a bit of extra time.

README has a short note on tradeoffs. Happy to do a walkthrough whenever works for you.

Thanks,
[Your Name]

---

## Walkthrough talking points (~2 min)

1. **Start on default view** — issues sorted by priority (Critical first). Point out badge colors.
2. **Filter** — set Sentiment to Negative, Ground truth to Disputed. Show count updating. URL should change.
3. **Search** — type `ISS-1042` or "Bank X" to narrow down.
4. **Detail panel** — click the bank freezing claim. Show circulating claim box — green/amber/grey based on status.
5. **Mobile** — resize browser: cards replace table, detail becomes bottom sheet.
6. **Empty state** — combine filters that match nothing (e.g. Positive + Disputed).
7. **Chart** — filtered issues reflected in the bar chart below the list.

## If they ask about code

- Types in `src/types/issue.ts` — no `any`
- Filter/sort logic isolated in `lib/issues.ts`, easy to swap mock JSON for an API later
- Components are mostly dumb — state lives in `IssuesDashboard`
