# danialh.com

Personal site and **Open Research Lab** stream for Danial Hasan, built with Vue 3, TypeScript, Vite, and Tailwind CSS, configured for Netlify Single-Page Application hosting (`netlify.toml`).

## Routes

- `/` — Personal editorial hero, **AI Science Protocol** five-pillar manifesto card, featured live research receipts, and production AI engineering proof.
- `/research` (alias `/lab`) — JSON-driven **Live Open Research Stream** with field & verdict filters, Three-Layer Verification Stack tracker, embedded publication SVG plots, verified commit SHAs, raw JSON links, and 1-click Google Colab notebooks.
- `/writing`, `/speaking`, `/work`, `/about` — Personal notes, speaking, advisory, and biography.

## Appending a New Research Receipt

1. Copy verified SVG plots into `public/research/`.
2. Prepend one structured `ResearchReceipt` object to `RESEARCH_STREAM` in `src/data/research-stream.ts`.
3. Run `npm run build` to verify TypeScript types and the production bundle.

## Development

```bash
npm install
npm run dev
npm run build
npm run preview
```
