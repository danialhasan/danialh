# Blog Publishing Template (ASD STE-100 Simplified Technical English)

Use this template to add new posts to [`src/data/blogs.ts`](../src/data/blogs.ts) or automate blog generation from field notes, transcripts, and research logs.

## Writing Rules (ASD STE-100)

1. **Short, active-voice sentences:** Put one clear idea in each sentence (`<= 20` words when possible).
2. **Concrete nouns and plain verbs:** Prefer *run, test, break, measure, cut, build* over vague business or academic jargon.
3. **Worked example before jargon:** When explaining a mechanism, show `Input -> Step -> Output` in a structured `example` block before naming formal terms.
4. **Honest receipts:** Separate measured results from estimates and failed predictions. Do not exaggerate outcomes.
5. **No decorative punctuation:** Avoid em dashes (`—`) and stacked filler phrases.

## Data Schema (`BlogPost` in `src/data/blogs.ts`)

Add the newest post to the **top** of `BLOG_POSTS` in `src/data/blogs.ts`. It automatically renders in:
- `/research#blogs` (Open Research Lab -> Blogs section)
- `/writing` (Writing -> Blogs section)
- `/blog/<slug>` and `/writing/<slug>` (`BlogPostView.vue`)

```ts
{
	slug: 'short-kebab-case-slug',
	date: 'YYYY-MM-DD',
	category: 'Field Log', // e.g., 'Field Log' | 'Systems Note' | 'Hardware Note' | 'Eval Note'
	readTime: '3 min read', // ~200 words per minute
	title: 'Plain title stating what happened or what you tested',
	summary: 'One active-voice sentence summarizing the outcome and lesson.',
	sections: [
		{
			heading: 'What I tried',
			paragraphs: [
				'State the concrete situation or problem in plain English.',
				'State the exact action you took and what you measured.',
			],
			example: {
				label: 'Worked example',
				steps: [
					'Input: Starting state or raw data.',
					'Step: Exact check, tool, or build step.',
					'Output: Observed result or decision.',
				],
			},
		},
		{
			heading: 'What I am keeping',
			paragraphs: ['Short lead-in sentence for key lessons:'],
			bullets: [
				'Rule 1 in one short active sentence.',
				'Rule 2 in one short active sentence.',
				'Rule 3 in one short active sentence.',
			],
		},
	],
}
```

## Pre-Publish Verification Checklist

1. Run `npm run build` (runs `vue-tsc --build --force` and `vite build`).
2. Open `/research#blogs`, `/writing`, and `/blog/<slug>` locally on desktop (`1440x900`) and mobile (`390x844`).
3. Confirm zero console errors, clean active-voice copy, and zero private or third-party proprietary leaks.
