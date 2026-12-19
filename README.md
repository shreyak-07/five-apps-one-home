# Five Apps, One Home

A unified React + Vite workspace prototype built with a shared design system across five apps (`Projects`, `Clients`, `Finance`, `Hiring`, `Sales`).

## Live Demo
- **Vercel:** https://five-apps-one-home.vercel.app

## Key Features
- **Design System (`/design-system`):** Shared tokens (colors, type scale, spacing) and 8 core reusable components (`Button`, `Input`, `Card`, `StatusTag`, `TableRow`, `Tabs`, `Alert`, `EmptyState`).
- **Role-Based Navigation:** Toggle between `Admin` (all 5 apps) and `Editor` (narrowed to `Projects` & `Clients`, including Home triage filtering).
- **Home (Today):** Cross-app attention list with clear `Waiting on Client` vs `Waiting on Us` badges, filter tabs, and search.
- **Before Client Call:** Pins the client's latest quote and channel metadata above the fold alongside open projects, invoices, deals, and hiring items.

## Run Locally
```bash
npm install
npm run dev

## Submission Links
- **Repository:** https://github.com/shreyak-07/five-apps-one-home
- **Live Demo:** https://five-apps-one-home.vercel.app

