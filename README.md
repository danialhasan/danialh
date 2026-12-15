# danialh.com

Personal site and **Open Research Lab** stream for Danial Hasan, built with Vue 3, TypeScript, Vite, and Tailwind CSS, configured for Netlify Single-Page Application hosting (`netlify.toml`).

## Routes

- `/` — Profile, latest research, protocol video, and speaking highlights.
- `/research` (alias `/lab`) — JSON-driven **Live Open Research Stream** with field & verdict filters, Three-Layer Verification Stack tracker, embedded publication SVG plots, verified commit SHAs, raw JSON links, and 1-click Google Colab notebooks.
- `/writing`, `/speaking`, `/work`, `/about` — Personal notes, speaking, advisory, and biography.

## Designs

Liquid Metal is the default on every route. The interactive horizon uses a single WebGL2 pass in `src/graphics/horizon.frag`. `LiquidHorizon.vue` drives its damped pointer and scroll response, stops drawing when hidden or paused, and renders a still for reduced motion. Canvas2D handles browsers without WebGL2 and context loss. Interior pages use still frames from the same surface.

The earlier designs remain available at `/?look=signal`, `/?look=skyline` and `/?look=press`. Their appearance menu and color preferences stay local to those previews. Remove the query string to return to Liquid Metal.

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
