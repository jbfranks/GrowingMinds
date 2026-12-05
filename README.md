# Growing Minds — Growing Knowledge Through Agriculture

*Big Ideas Start with Little Seeds!*

An elementary classroom agriculture & science resource library built for Kindergarten through Fourth Grade teachers by **Alexis Kilpatrick** (Columbia Central Collegiate Academy senior capstone project).

## Project Structure

- `src/app/` — Next.js App Router pages (statically exported into `out/`):
  - `/` (`src/app/page.tsx`) — Home page with Welcome Banner, Explore by Grade Level, About Growing Minds, and Closing Message.
  - `/about` (`src/app/about/page.tsx`) — Founder's story, Why Agriculture Education Matters, and Return to Resources CTA.
  - `/resources` (`src/app/resources/page.tsx`) — Resource Library with keyword/topic search, 5 grade-level resource portals, and 7 trusted agriculture teacher organizations.
  - `/resources/[grade]` (`src/app/resources/[grade]/page.tsx`) — 5 grade-level resource pages (`kindergarten` through `fourth-grade`) with Complete Lesson Bundles, More Activities, Books, Videos, and Downloadable Printables.
  - `/resources/[grade]/[lesson]` (`src/app/resources/[grade]/[lesson]/page.tsx`) — 31 individual lesson pages following a consistent 8-section layout (Overview, Tennessee Science Standards, Materials Needed, Lesson Instructions, Hands-On Activity, Matching Student Worksheet PDF, Assessment/Exit Ticket PDF, and Additional Resources).
- `src/data/` — Structured TypeScript curriculum content (`siteContent.ts`, `grades.ts`, and `lessons/`).
- `public/images/` — Cohesive farmhouse watercolor illustrations.
- `public/worksheets/` — 62 printable US Letter PDFs (31 tailored Student Worksheets + 31 Exit Tickets).
- `scripts/generate_worksheets.py` — ReportLab generator that produces all 62 PDFs from the lesson curriculum data.

## Replacing the About Page Portrait

To swap the illustrated founder portrait on the **About** page for a personal photograph of Alexis Kilpatrick, replace `public/images/about-portrait.png` with your chosen portrait image file (keeping the same filename `about-portrait.png`, or updating the `src` path in `src/app/about/page.tsx`).

## Development & Build

```bash
npm install
npm run dev      # Start local dev server at http://localhost:3000
npm run build    # Static export (all 39 routes) to out/
```
