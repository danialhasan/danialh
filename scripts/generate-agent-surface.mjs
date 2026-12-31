#!/usr/bin/env node
/**
 * Zero-drift build-time Agent-Surface Generator for danialh.com.
 *
 * Reads the single-source-of-truth TypeScript data modules + standalone static guides/drops,
 * then writes into dist/:
 *   1. Pre-rendered static HTML for every SPA route (/ + /research + /writing + /speaking + /work + /about + /writing/:slug)
 *      with unique <title>, <meta description>, self-referencing <link rel="canonical">,
 *      <link rel="alternate" type="text/markdown">, per-route JSON-LD, and full semantic HTML inside #app.
 *   2. Enhanced standalone HTML for /stack-2027/ and /drops/:slug/ (canonical, JSON-LD, Markdown alternate,
 *      and zero-JS static digest for /stack-2027/).
 *   3. Clean per-route Markdown mirrors (*.md), /llms.txt, /llms-full.txt, and auto-synced /sitemap.xml.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SITE_ORIGIN = 'https://www.danialh.com';
const BUILD_DATE = new Date().toISOString().slice(0, 10);

async function loadTsModule(relPath) {
	const abs = path.join(ROOT, relPath);
	try {
		return await import(pathToFileURL(abs).href);
	} catch {
		const { createServer } = await import('vite');
		const server = await createServer({
			root: ROOT,
			server: { middlewareMode: true },
			appType: 'custom',
			logLevel: 'error',
		});
		try {
			return await server.ssrLoadModule(relPath);
		} finally {
			await server.close();
		}
	}
}

function escHtml(value) {
	return String(value ?? '')
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

function ensureDir(filePath) {
	fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function writeFile(relToDist, content) {
	const full = path.join(DIST, relToDist);
	ensureDir(full);
	fs.writeFileSync(full, content, 'utf8');
}

function formatMoney(n) {
	return '$' + Math.round(Number(n || 0)).toLocaleString('en-US');
}

function sortByDateDesc(items) {
	return [...items].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

function routeToDistHtml(routePath) {
	if (routePath === '/') return 'index.html';
	const clean = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
	return `${clean}/index.html`;
}

function routeToMdPath(routePath) {
	if (routePath === '/') return '/index.md';
	if (routePath.endsWith('/')) return `${routePath}index.md`;
	return `${routePath}.md`;
}

function replaceMetaAndHead(baseHtml, { title, description, canonicalUrl, mdAltUrl, ogType = 'website', ogImage, jsonLd, staticBodyHtml }) {
	let out = baseHtml;
	const safeTitle = escHtml(title);
	const safeDesc = escHtml(description);
	const safeCanon = escHtml(canonicalUrl);
	const safeMd = escHtml(mdAltUrl);

	out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
	out = out.replace(
		/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
		`<link rel="canonical" href="${safeCanon}" />\n\t\t<link rel="alternate" type="text/markdown" href="${safeMd}" title="${safeTitle} (Markdown)" />`,
	);
	out = out.replace(
		/<meta\s+name="description"[\s\S]*?\/>/i,
		`<meta name="description" content="${safeDesc}" />`,
	);
	out = out.replace(
		/<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/i,
		`<meta property="og:type" content="${escHtml(ogType)}" />`,
	);
	out = out.replace(
		/<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
		`<meta property="og:url" content="${safeCanon}" />`,
	);
	out = out.replace(
		/<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/i,
		`<meta property="og:title" content="${safeTitle}" />`,
	);
	out = out.replace(
		/<meta\s+property="og:description"[\s\S]*?\/>/i,
		`<meta property="og:description" content="${safeDesc}" />`,
	);
	out = out.replace(
		/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/i,
		`<meta name="twitter:title" content="${safeTitle}" />`,
	);
	out = out.replace(
		/<meta\s+name="twitter:description"[\s\S]*?\/>/i,
		`<meta name="twitter:description" content="${safeDesc}" />`,
	);
	if (ogImage) {
		const fullImg = escHtml(ogImage.startsWith('http') ? ogImage : `${SITE_ORIGIN}${ogImage}`);
		out = out.replace(
			/<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/i,
			`<meta property="og:image" content="${fullImg}" />`,
		);
		out = out.replace(
			/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/i,
			`<meta name="twitter:image" content="${fullImg}" />`,
		);
	}

	if (jsonLd) {
		const ldScript = `<script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n\t\t</script>`;
		out = out.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i, ldScript);
	}

	// Inject semantic pre-rendered HTML directly inside #app so non-JS crawlers (GPTBot, ClaudeBot, PerplexityBot)
	// read the full page content. Vue's client createApp(App).mount('#app') replaces #app cleanly on hydration.
	const prerenderBlock = `<div id="app"><main data-static-prerender="true" style="max-width:860px;margin:48px auto;padding:0 24px;font-family:system-ui,sans-serif;line-height:1.6;color:#eef0f4">${staticBodyHtml}</main></div>`;
	out = out.replace(/<div\s+id="app"><\/div>/i, prerenderBlock);
	// Remove redundant homepage-only <noscript> so subpages do not duplicate homepage bio text
	out = out.replace(/<noscript>[\s\S]*?<\/noscript>/i, '');
	return out;
}

function buildNavHtml() {
	return `<nav aria-label="Main"><a href="/">Home</a> · <a href="/research">Research</a> · <a href="/writing">Writing</a> · <a href="/speaking">Speaking</a> · <a href="/work">Work with me</a> · <a href="/about">About</a> · <a href="/stack-2027/">2027 Physical AI Stack</a> · <a href="/drops/science-integrity-ledger/">Open Scientific Integrity Ledger</a> · <a href="/drops/physical-ai-capital-2026/">Physical AI Capital Map</a> · <a href="/llms.txt">llms.txt</a></nav>`;
}

function buildHomeContent({ PROFILE, PROOF_ITEMS, RESEARCH_STREAM, BLOG_POSTS, DATA_DROPS }) {
	const topResearch = RESEARCH_STREAM.slice(0, 6);
	const html = `
		${buildNavHtml()}
		<h1>${escHtml(PROFILE.name)}</h1>
		<p>I build AI systems at <a href="${escHtml(PROFILE.links.appear)}">Appear</a> and test models on real hardware. Outside work, I advise founders at <a href="${escHtml(PROFILE.links.hasanlabs)}">HasanLabs</a> and co-organize <a href="${escHtml(PROFILE.links.tpi)}">Toronto Physical Intelligence</a> events.</p>
		<h2>Open Research Lab Highlights</h2>
		<ul>
			${topResearch.map((r) => `<li><a href="/research#${escHtml(r.id)}"><strong>${escHtml(r.title)}</strong></a> [${escHtml(r.verdict)} · ${escHtml(r.field)} · ${escHtml(r.date)}] — ${escHtml(r.headlineTakeaway)}</li>`).join('\n')}
		</ul>
		<h2>Featured Interactive Guides &amp; Open Data Drops</h2>
		<ul>
			<li><a href="/stack-2027/"><strong>The 2027 Open-Source Physical AI Stack</strong></a>: Trace frontier home and factory robot chores across 8 open-source layers, 72 substeps, and 7 lab receipts.</li>
			${DATA_DROPS.map((d) => `<li><a href="${escHtml(d.path)}"><strong>${escHtml(d.title)}</strong></a>: ${escHtml(d.summary)}</li>`).join('\n')}
		</ul>
		<h2>Recent Writing</h2>
		<ul>
			${sortByDateDesc(BLOG_POSTS).map((p) => `<li><a href="/writing/${escHtml(p.slug)}"><strong>${escHtml(p.title)}</strong></a> (${escHtml(p.date)}): ${escHtml(p.summary)}</li>`).join('\n')}
		</ul>
		<h2>How I Test AI Systems (AI Science Protocol)</h2>
		<p>Before I run an experiment, I write down what would prove me wrong. I publish the code, measurements, and failed predictions so you can check the results yourself.</p>
		<h2>Talks &amp; Workshops in Toronto</h2>
		<ul>
			${PROOF_ITEMS.map((item) => `<li><strong>${escHtml(item.org)} (${escHtml(item.tag)}):</strong> ${escHtml(item.title)} ${escHtml(item.body)}</li>`).join('\n')}
		</ul>
		<h2>Profiles &amp; Contact</h2>
		<ul>
			<li>Email: <a href="mailto:${escHtml(PROFILE.email)}">${escHtml(PROFILE.email)}</a></li>
			<li>GitHub: <a href="${escHtml(PROFILE.links.github)}" rel="me">@danialhasan</a></li>
			<li>X: <a href="${escHtml(PROFILE.links.x)}" rel="me">@danialhasan</a></li>
			<li>LinkedIn: <a href="${escHtml(PROFILE.links.linkedin)}" rel="me">dhasandev</a></li>
			<li>Advisory: <a href="${escHtml(PROFILE.links.hasanlabs)}">HasanLabs</a></li>
			<li>Community Events: <a href="${escHtml(PROFILE.links.tpi)}">Toronto Physical Intelligence (Luma)</a></li>
		</ul>
	`;
	const md = [
		`# ${PROFILE.name}`,
		`> Canonical URL: ${SITE_ORIGIN}/`,
		'',
		`Toronto-based applied AI engineer and independent open-science researcher. I build AI systems at [Appear](${PROFILE.links.appear}) and test models on real hardware. Outside work, I advise founders through [HasanLabs](${PROFILE.links.hasanlabs}) and co-organize [Toronto Physical Intelligence](${PROFILE.links.tpi}) events.`,
		'',
		'## Featured Interactive Guides & Open Data Drops',
		`- [The 2027 Open-Source Physical AI Stack](${SITE_ORIGIN}/stack-2027/): 8-layer architecture map across 3 physical robot workloads with 7 verified lab receipts.`,
		...DATA_DROPS.map((d) => `- [${d.title}](${SITE_ORIGIN}${d.path}): ${d.summary}`),
		'',
		'## Recent Experiments (Open Research Lab)',
		...topResearch.map((r) => `- **${r.title}** (${r.verdict}, ${r.field}, ${r.date}): ${r.headlineTakeaway} [Details](${SITE_ORIGIN}/research#${r.id})`),
		'',
		'## Recent Writing',
		...sortByDateDesc(BLOG_POSTS).map((p) => `- [${p.title}](${SITE_ORIGIN}/writing/${p.slug}) (${p.date}): ${p.summary}`),
		'',
		'## Talks & Workshops',
		...PROOF_ITEMS.map((item) => `- **${item.org} (${item.tag}):** ${item.title} ${item.body}`),
		'',
		'## Contact & Verified Profiles',
		`- Email: ${PROFILE.email}`,
		`- GitHub: ${PROFILE.links.github}`,
		`- X: ${PROFILE.links.x}`,
		`- LinkedIn: ${PROFILE.links.linkedin}`,
		`- HasanLabs: ${PROFILE.links.hasanlabs}`,
		`- Toronto Physical Intelligence (Luma): ${PROFILE.links.tpi}`,
		'',
	].join('\n');
	return { html, md };
}

function buildResearchContent({ RESEARCH_STREAM, AI_SCIENCE_PROTOCOL_PILLARS, DATA_DROPS }) {
	const html = `
		${buildNavHtml()}
		<h1>Open Research Lab</h1>
		<p>I test AI claims on real hardware and write plain notes about what happens. Each experiment lists the pre-committed prediction, the measured result, raw JSON receipts, and open code.</p>
		<h2>Featured Interactive Architecture &amp; Open Data Drops</h2>
		<ul>
			<li><a href="/stack-2027/"><strong>The 2027 Open-Source Physical AI Stack</strong></a>: Trace three frontier robotics workloads end to end across 8 layers, 72 substeps, Reuse Open-Source vs. Build From Scratch paths, and verified lab receipts.</li>
			${DATA_DROPS.map((d) => `<li><a href="${escHtml(d.path)}"><strong>${escHtml(d.title)}</strong></a> (${escHtml(d.date)}): ${escHtml(d.summary)}</li>`).join('\n')}
		</ul>
		<h2>All Published Experiments (${RESEARCH_STREAM.length} runs)</h2>
		${RESEARCH_STREAM.map((r) => `
			<article id="${escHtml(r.id)}">
				<h3>${escHtml(r.title)}</h3>
				<p><strong>Field:</strong> ${escHtml(r.field)} | <strong>Verdict:</strong> ${escHtml(r.verdict)} | <strong>Date:</strong> ${escHtml(r.date)} | <strong>Hardware:</strong> ${escHtml(r.hardware.join(', '))}</p>
				<p><strong>Takeaway:</strong> ${escHtml(r.headlineTakeaway)}</p>
				<p><strong>Pre-committed claim:</strong> ${escHtml(r.preCommittedClaim)}</p>
				<p><strong>Measured reality:</strong> ${escHtml(r.measuredReality)}</p>
				<ul>
					${r.metrics.map((m) => `<li><strong>${escHtml(m.label)}:</strong> ${escHtml(m.value)} (${escHtml(m.sublabel)})</li>`).join('\n')}
				</ul>
				<p>Repository: <a href="${escHtml(r.repoUrl)}">${escHtml(r.repoName)}</a> (commit ${escHtml(r.commitShort)})</p>
			</article>
		`).join('\n')}
		<h2>AI Science Protocol</h2>
		<ol>
			${AI_SCIENCE_PROTOCOL_PILLARS.map((p) => `<li><strong>${escHtml(p.title)}:</strong> ${escHtml(p.summary)} Evidence: ${escHtml(p.evidence)}</li>`).join('\n')}
		</ol>
		<p>Essays and plain-English field notes live in <a href="/writing">Writing</a>.</p>
	`;
	const md = [
		'# Open Research Lab | Danial Hasan',
		`> Canonical URL: ${SITE_ORIGIN}/research`,
		'',
		'Public empirical AI and physical-AI research on real hardware. Every experiment records a pre-committed falsification threshold, interleaved null controls, raw JSON receipts, and open code.',
		'',
		'## Interactive Guides & Data Drops',
		`- [The 2027 Open-Source Physical AI Stack](${SITE_ORIGIN}/stack-2027/)`,
		...DATA_DROPS.map((d) => `- [${d.title}](${SITE_ORIGIN}${d.path}) (${d.date}): ${d.summary}`),
		'',
		`## Experiments (${RESEARCH_STREAM.length} runs)`,
		...RESEARCH_STREAM.flatMap((r) => [
			`### ${r.title}`,
			`- **ID:** \`${r.id}\` | **Date:** ${r.date} | **Field:** ${r.field} | **Verdict:** ${r.verdict}`,
			`- **Hardware:** ${r.hardware.join(', ')}`,
			`- **Takeaway:** ${r.headlineTakeaway}`,
			`- **Pre-committed claim:** ${r.preCommittedClaim}`,
			`- **Measured reality:** ${r.measuredReality}`,
			`- **Key metrics:** ${r.metrics.map((m) => `${m.label}: ${m.value} (${m.sublabel})`).join(' | ')}`,
			`- **Repo:** [${r.repoName}](${r.repoUrl}) (commit \`${r.commitShort}\`)`,
			'',
		]),
		'## AI Science Protocol Pillars',
		...AI_SCIENCE_PROTOCOL_PILLARS.map((p) => `${p.number}. **${p.title}:** ${p.summary} (${p.evidence})`),
		'',
	].join('\n');
	return { html, md };
}

function buildWritingContent({ BLOG_POSTS, EXTERNAL_POSTS, WRITING_EXPERIMENT_NOTES, DATA_DROPS }) {
	const essays = sortByDateDesc([
		...BLOG_POSTS.map((p) => ({
			kind: 'internal',
			title: p.title,
			summary: p.summary,
			date: p.date,
			slug: p.slug,
			meta: `${p.category} · ${p.readTime}`,
			mdMeta: `${p.category}, ${p.readTime}`,
		})),
		...EXTERNAL_POSTS.map((e) => ({
			kind: 'external',
			title: e.title,
			summary: e.summary,
			date: e.date,
			href: e.href,
			meta: e.eyeline,
			mdMeta: e.eyeline,
		})),
	]);
	const drops = sortByDateDesc(DATA_DROPS);
	const html = `
		${buildNavHtml()}
		<h1>Writing</h1>
		<p>Essays, short field notes, and open data drops on AI systems, real hardware, robotics, and building in Toronto. Written in plain English.</p>
		<h2>Essays</h2>
		<ul>
			${essays
				.map((item) =>
					item.kind === 'internal'
						? `<li><a href="/writing/${escHtml(item.slug)}"><strong>${escHtml(item.title)}</strong></a> (${escHtml(item.date)} · ${escHtml(item.meta)}): ${escHtml(item.summary)}</li>`
						: `<li><a href="${escHtml(item.href)}"><strong>${escHtml(item.title)}</strong></a> (${escHtml(item.date)} · ${escHtml(item.meta)}): ${escHtml(item.summary)}</li>`,
				)
				.join('\n')}
		</ul>
		<h2>Open Data Drops</h2>
		<ul>
			${drops.map((d) => `<li><a href="${escHtml(d.path)}"><strong>${escHtml(d.title)}</strong></a> (${escHtml(d.date)} · ${escHtml(d.category)}): ${escHtml(d.summary)}</li>`).join('\n')}
		</ul>
		<h2>Experiment Notes</h2>
		<ul>
			${WRITING_EXPERIMENT_NOTES.map((n) => `<li><a href="/research#${escHtml(n.id)}"><strong>${escHtml(n.title)}</strong></a>: ${escHtml(n.body)}</li>`).join('\n')}
		</ul>
	`;
	const md = [
		'# Writing | Danial Hasan',
		`> Canonical URL: ${SITE_ORIGIN}/writing`,
		'',
		'Essays, short field notes, and open data drops on AI systems, robotics, real hardware, and building in Toronto.',
		'',
		'## Essays',
		...essays.map((item) =>
			item.kind === 'internal'
				? `- [${item.title}](${SITE_ORIGIN}/writing/${item.slug}) (${item.date}, ${item.mdMeta}): ${item.summary} ([Markdown](${SITE_ORIGIN}/writing/${item.slug}.md))`
				: `- [${item.title}](${item.href}) (${item.date}, ${item.mdMeta}): ${item.summary}`,
		),
		'',
		'## Open Data Drops',
		...drops.map((d) => `- [${d.title}](${SITE_ORIGIN}${d.path}) (${d.date}): ${d.summary}`),
		'',
		'## Experiment Notes',
		...WRITING_EXPERIMENT_NOTES.map((n) => `- **${n.title}** ([/research#${n.id}](${SITE_ORIGIN}/research#${n.id})): ${n.body}`),
		'',
	].join('\n');
	return { html, md };
}

function renderFiguresHtml(figureGroups) {
	if (!figureGroups?.length) return '';
	return figureGroups
		.flatMap((g) => g.items)
		.map(
			(f) =>
				`<figure><img src="${escHtml(f.src)}" alt="${escHtml(f.alt)}" /><figcaption>${escHtml(f.caption)}</figcaption></figure>`,
		)
		.join('\n');
}

function renderFiguresMd(figureGroups) {
	if (!figureGroups?.length) return [];
	return figureGroups
		.flatMap((g) => g.items)
		.flatMap((f) => [`![${f.alt}](${SITE_ORIGIN}${f.src})`, `*${f.caption}*`, '']);
}

function renderTableHtml(table) {
	if (!table) return '';
	return `<table><thead><tr>${table.headers.map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr></thead><tbody>${table.rows.map((r) => `<tr>${r.map((c) => `<td>${escHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

function renderTableMd(table) {
	if (!table) return [];
	const sep = table.headers.map(() => '---');
	return [
		`| ${table.headers.join(' | ')} |`,
		`| ${sep.join(' | ')} |`,
		...table.rows.map((r) => `| ${r.join(' | ')} |`),
		'',
	];
}

function buildBlogPostContent(post) {
	const html = `
		${buildNavHtml()}
		<article>
			<p>${escHtml(post.category)} · ${escHtml(post.date)} · ${escHtml(post.readTime)}</p>
			<h1>${escHtml(post.title)}</h1>
			<p>${escHtml(post.summary)}</p>
			${
				post.heroFigure
					? `<figure><img src="${escHtml(post.heroFigure.src)}" alt="${escHtml(post.heroFigure.alt)}"${post.heroFigure.width ? ` width="${escHtml(post.heroFigure.width)}"` : ''}${post.heroFigure.height ? ` height="${escHtml(post.heroFigure.height)}"` : ''} /><figcaption>${escHtml(post.heroFigure.caption)}</figcaption></figure>`
					: ''
			}
			${post.media ? `<p>Media: ${escHtml(post.media.caption)}${post.media.ctaHref ? ` <a href="${escHtml(post.media.ctaHref)}">${escHtml(post.media.ctaLabel || post.media.ctaHref)}</a>` : ''}</p>` : ''}
			${post.sections.map((s) => `
				<section>
					${s.heading ? `<h2>${escHtml(s.heading)}</h2>` : ''}
					${s.paragraphs.map((p) => `<p>${escHtml(p)}</p>`).join('\n')}
					${s.quote ? `<blockquote><p>${escHtml(s.quote)}</p></blockquote>` : ''}
					${renderTableHtml(s.table)}
					${s.ordered ? `<ol>${s.ordered.map((o) => `<li>${escHtml(o)}</li>`).join('')}</ol>` : ''}
					${renderFiguresHtml(s.figureGroups)}
					${s.example ? `<h3>${escHtml(s.example.label)}</h3><ol>${s.example.steps.map((st) => `<li>${escHtml(st)}</li>`).join('')}</ol>` : ''}
					${s.bullets ? `<ul>${s.bullets.map((b) => `<li>${escHtml(b)}</li>`).join('')}</ul>` : ''}
					${(s.afterParagraphs || []).map((p) => `<p>${escHtml(p)}</p>`).join('\n')}
					${(s.subsections || [])
						.map(
							(sub) => `
						<h3>${escHtml(sub.heading)}</h3>
						${(sub.paragraphs || []).map((p) => `<p>${escHtml(p)}</p>`).join('\n')}
						${renderFiguresHtml(sub.figureGroups)}
						${sub.ordered ? `<ol>${sub.ordered.map((o) => `<li>${escHtml(o)}</li>`).join('')}</ol>` : ''}
						${sub.bullets ? `<ul>${sub.bullets.map((b) => `<li>${escHtml(b)}</li>`).join('')}</ul>` : ''}
						${(sub.afterParagraphs || []).map((p) => `<p>${escHtml(p)}</p>`).join('\n')}
					`,
						)
						.join('\n')}
				</section>
			`).join('\n')}
		</article>
	`;
	const md = [
		`# ${post.title}`,
		`> Canonical URL: ${SITE_ORIGIN}/writing/${post.slug}`,
		`> Date: ${post.date} | Category: ${post.category} | Read time: ${post.readTime}`,
		'',
		post.summary,
		'',
		...(post.heroFigure
			? [`![${post.heroFigure.alt}](${SITE_ORIGIN}${post.heroFigure.src})`, `*${post.heroFigure.caption}*`, '']
			: []),
		...(post.media
			? [
					`**Media:** ${post.media.caption}${post.media.ctaHref ? ` (${SITE_ORIGIN}${post.media.ctaHref})` : ''}`,
					'',
				]
			: []),
		...post.sections.flatMap((s) => [
			...(s.heading ? [`## ${s.heading}`, ''] : []),
			...s.paragraphs.flatMap((p) => [p, '']),
			...(s.quote ? [`> ${s.quote}`, ''] : []),
			...renderTableMd(s.table),
			...(s.ordered ? [...s.ordered.map((o, i) => `${i + 1}. ${o}`), ''] : []),
			...renderFiguresMd(s.figureGroups),
			...(s.example ? [`### ${s.example.label}`, ...s.example.steps.map((st, i) => `${i + 1}. ${st}`), ''] : []),
			...(s.bullets ? [...s.bullets.map((b) => `- ${b}`), ''] : []),
			...(s.afterParagraphs || []).flatMap((p) => [p, '']),
			...(s.subsections || []).flatMap((sub) => [
				`### ${sub.heading}`,
				'',
				...(sub.paragraphs || []).flatMap((p) => [p, '']),
				...renderFiguresMd(sub.figureGroups),
				...(sub.ordered ? [...sub.ordered.map((o, i) => `${i + 1}. ${o}`), ''] : []),
				...(sub.bullets ? [...sub.bullets.map((b) => `- ${b}`), ''] : []),
				...(sub.afterParagraphs || []).flatMap((p) => [p, '']),
			]),
		]),
	].join('\n');
	return { html, md };
}

function buildSpeakingContent({ PROFILE, PROOF_ITEMS, SPEAKING_TOPICS, SPEAKING_FORMATS }) {
	const html = `
		${buildNavHtml()}
		<h1>Speaking &amp; Workshops</h1>
		<p>I give talks and lead hands-on workshops on building, testing, and reviewing AI agents with engineering teams and researchers. Contact: <a href="mailto:${escHtml(PROFILE.email)}">${escHtml(PROFILE.email)}</a>.</p>
		<h2>Topics</h2>
		<ul>${SPEAKING_TOPICS.map((t) => `<li><strong>${escHtml(t.title)}:</strong> ${escHtml(t.body)}</li>`).join('\n')}</ul>
		<h2>Formats</h2>
		<ul>${SPEAKING_FORMATS.map((f) => `<li><strong>${escHtml(f.title)}:</strong> ${escHtml(f.body)}</li>`).join('\n')}</ul>
		<h2>Past Sessions</h2>
		<ul>${PROOF_ITEMS.map((e) => `<li><strong>${escHtml(e.org)} (${escHtml(e.tag)}):</strong> ${escHtml(e.title)} ${escHtml(e.body)}</li>`).join('\n')}</ul>
		<p>Community events: <a href="${escHtml(PROFILE.links.tpi)}">Toronto Physical Intelligence on Luma</a> · <a href="${escHtml(PROFILE.links.workshop)}">Intro to Harness Engineering on Luma</a>.</p>
	`;
	const md = [
		'# Speaking & Workshops | Danial Hasan',
		`> Canonical URL: ${SITE_ORIGIN}/speaking`,
		'',
		`Talks and hands-on workshops in Toronto and online on building, testing, and reviewing AI agents. Invite: ${PROFILE.email}`,
		'',
		'## Topics',
		...SPEAKING_TOPICS.map((t) => `- **${t.title}:** ${t.body}`),
		'',
		'## Formats',
		...SPEAKING_FORMATS.map((f) => `- **${f.title}:** ${f.body}`),
		'',
		'## Past Sessions',
		...PROOF_ITEMS.map((e) => `- **${e.org} (${e.tag}):** ${e.title} ${e.body}`),
		'',
		`- Toronto Physical Intelligence (Luma): ${PROFILE.links.tpi}`,
		`- Workshop link: ${PROFILE.links.workshop}`,
		'',
	].join('\n');
	return { html, md };
}

function buildWorkContent({ PROFILE, WORK_HELP_AREAS, WORK_PRINCIPLES }) {
	const html = `
		${buildNavHtml()}
		<h1>Work with me</h1>
		<p>Through <a href="${escHtml(PROFILE.links.hasanlabs)}">HasanLabs</a>, I advise founders and engineering teams on AI architecture, real-world evaluations, and verified delivery workflows. Contact: <a href="mailto:${escHtml(PROFILE.consultingEmail)}">${escHtml(PROFILE.consultingEmail)}</a>.</p>
		<h2>What I help with</h2>
		<ul>${WORK_HELP_AREAS.map((a) => `<li><strong>${escHtml(a.title)}:</strong> ${escHtml(a.body)}</li>`).join('\n')}</ul>
		<h2>How I work</h2>
		<ul>${WORK_PRINCIPLES.map((p) => `<li><strong>${escHtml(p.title)}:</strong> ${escHtml(p.body)}</li>`).join('\n')}</ul>
		<p>For team workshops and talks, see <a href="/speaking">/speaking</a>.</p>
	`;
	const md = [
		'# Work with me | Danial Hasan',
		`> Canonical URL: ${SITE_ORIGIN}/work`,
		'',
		`Through [HasanLabs](${PROFILE.links.hasanlabs}), I advise founders and engineering teams on AI architecture, real-world evaluations, and verified delivery workflows. Email: ${PROFILE.consultingEmail}`,
		'',
		'## What I help with',
		...WORK_HELP_AREAS.map((a) => `- **${a.title}:** ${a.body}`),
		'',
		'## How I work',
		...WORK_PRINCIPLES.map((p) => `- **${p.title}:** ${p.body}`),
		'',
	].join('\n');
	return { html, md };
}

function buildAboutContent({ PROFILE }) {
	const html = `
		${buildNavHtml()}
		<h1>About Danial Hasan</h1>
		<p>I am Danial Hasan, an applied AI engineer and independent researcher based in Toronto, Ontario, Canada. I work on AI systems at <a href="${escHtml(PROFILE.links.appear)}">Appear</a> and advise founders through <a href="${escHtml(PROFILE.links.hasanlabs)}">HasanLabs</a>.</p>
		<h2>Advisory &amp; Engineering</h2>
		<p>Through <a href="${escHtml(PROFILE.links.hasanlabs)}">HasanLabs</a>, I advise founders and engineering teams on AI architecture, real-world evaluations, and verified delivery workflows. Previously, I co-founded <a href="${escHtml(PROFILE.links.remedys)}">Remedys.ai</a> and built <a href="${escHtml(PROFILE.links.squad)}">Squad</a>. See <a href="/work">/work</a>.</p>
		<h2>Open Research</h2>
		<p>I study how models behave, how to run them faster on GPUs, how to build photoreal physics simulation environments for physical AI and robotics, and how to tell when a coding agent has found a shortcut in a benchmark. I publish experiments, including failed predictions, in the <a href="/research">Open Research Lab</a>.</p>
		<h2>In Toronto</h2>
		<p>I co-organize <a href="${escHtml(PROFILE.links.tpi)}">Toronto Physical Intelligence</a> and host hands-on <a href="/speaking">AI and robotics events and workshops</a> in Toronto where engineers build on real hardware and test systems in the open.</p>
		<h2>Verified Links</h2>
		<ul>
			<li>Email: <a href="mailto:${escHtml(PROFILE.email)}">${escHtml(PROFILE.email)}</a></li>
			<li>GitHub: <a href="${escHtml(PROFILE.links.github)}">${escHtml(PROFILE.links.github)}</a></li>
			<li>X: <a href="${escHtml(PROFILE.links.x)}">${escHtml(PROFILE.links.x)}</a></li>
			<li>LinkedIn: <a href="${escHtml(PROFILE.links.linkedin)}">${escHtml(PROFILE.links.linkedin)}</a></li>
		</ul>
	`;
	const md = [
		'# About Danial Hasan',
		`> Canonical URL: ${SITE_ORIGIN}/about`,
		'',
		`Applied AI engineer and independent open-science researcher based in Toronto, Ontario, Canada. Works on AI systems at [Appear](${PROFILE.links.appear}) and advises founders through [HasanLabs](${PROFILE.links.hasanlabs}). Previously co-founded [Remedys.ai](${PROFILE.links.remedys}) and built [Squad](${PROFILE.links.squad}).`,
		'',
		'## Focus Areas',
		'- **Advisory & Engineering:** AI platform architecture, real-world evaluations, Model Context Protocol (MCP) context engineering, and verified delivery workflows (`/work`).',
		'- **Open Research:** GPU inference kernels, formal verification (TLA+/fasttlc), mechanistic interpretability, anti-reward-hacking harnesses, and physical AI / robotics simulation (`/research`, `/stack-2027/`).',
		'- **Toronto Community:** Organizes hands-on AI and robotics build nights, hackathons, and engineering workshops in Toronto (`/speaking`).',
		'',
		'## Contact & Profiles',
		`- Email: ${PROFILE.email}`,
		`- GitHub: ${PROFILE.links.github}`,
		`- X: ${PROFILE.links.x}`,
		`- LinkedIn: ${PROFILE.links.linkedin}`,
		`- Toronto Physical Intelligence (Luma): ${PROFILE.links.tpi}`,
		'',
	].join('\n');
	return { html, md };
}

function enhanceStack2027() {
	const distHtmlPath = path.join(DIST, 'stack-2027/index.html');
	const raw = fs.readFileSync(distHtmlPath, 'utf8');
	const m = raw.match(/<script\s+type="application\/json"\s+id="guide-data">([\s\S]*?)<\/script>/i);
	if (!m) throw new Error('Could not find #guide-data JSON inside dist/stack-2027/index.html');
	const guide = JSON.parse(m[1]);
	const canonicalUrl = `${SITE_ORIGIN}/stack-2027/`;
	const mdUrl = `${SITE_ORIGIN}/stack-2027/index.md`;

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'TechArticle',
		headline: guide.title,
		description: guide.thesis,
		datePublished: guide.date,
		dateModified: guide.date,
		url: canonicalUrl,
		author: { '@type': 'Person', name: 'Danial Hasan', url: `${SITE_ORIGIN}/` },
	};

	const headInsert = [
		`<link rel="canonical" href="${canonicalUrl}">`,
		`<link rel="alternate" type="text/markdown" href="${mdUrl}" title="${escHtml(guide.title)} (Markdown)">`,
		`<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
	].join('\n');

	const digestHtml = `
<noscript>
<section data-agent-digest="true" style="max-width:960px;margin:32px auto;padding:0 24px;line-height:1.6">
  <h2>8-Layer Open-Source Physical AI Architecture</h2>
  <ol>
    ${guide.layers.map((l, i) => `<li><strong>Layer ${i} — ${escHtml(l.name)} (${escHtml(l.status)}):</strong> ${escHtml(l.purpose)} Input: ${escHtml(l.input)} -> Output: ${escHtml(l.output)}. Steps: ${escHtml(l.steps)}.</li>`).join('\n')}
  </ol>
  <h2>Three Traced Physical Workloads</h2>
  <ul>
    ${guide.workloads.map((w) => `<li><strong>${escHtml(w.name)}:</strong> ${escHtml(w.summary)} Stages: ${escHtml(w.stages.join(' -> '))}.</li>`).join('\n')}
  </ul>
  <h2>Verified Local Lab Proof (${guide.proofs.length} receipts)</h2>
  <ul>
    ${guide.proofs.map((p) => `<li><strong>${escHtml(p.name)} ${escHtml(p.label)} (${escHtml(p.stat)} — ${escHtml(p.caption)}):</strong> ${escHtml(p.summary)}</li>`).join('\n')}
  </ul>
</section>
</noscript>`;

	let updated = raw;
	if (!/rel="canonical"/i.test(updated)) {
		updated = updated.replace(/<\/head>/i, `${headInsert}\n</head>`);
	}
	if (!/data-agent-digest/i.test(updated)) {
		updated = updated.replace(/<\/main>/i, `${digestHtml}\n</main>`);
	}
	fs.writeFileSync(distHtmlPath, updated, 'utf8');

	const md = [
		`# ${guide.title}`,
		`> Canonical URL: ${canonicalUrl}`,
		`> Date: ${guide.date}`,
		'',
		guide.thesis,
		'',
		'## The 8 Layers',
		...guide.layers.map((l, i) => `${i}. **${l.name}** (${l.status}) — ${l.purpose} (${l.input} -> ${l.output}; ${l.steps})`),
		'',
		'## Three Frontier Physical Workloads',
		...guide.workloads.flatMap((w) => [
			`### ${w.name}`,
			w.summary,
			`- Stages: ${w.stages.join(' -> ')}`,
			...w.cells.map((c, idx) => `  - **L${idx} ${c.title}:** ${c.input} -> ${c.step} -> ${c.output}`),
			'',
		]),
		'## Verified Local Lab Proof',
		...guide.proofs.map((p) => `- **${p.name} ${p.label} (${p.stat} ${p.caption}):** ${p.summary}`),
		'',
	].join('\n');
	writeFile('stack-2027/index.md', md);
	return { canonicalUrl, mdUrl, title: guide.title, date: guide.date, md };
}

function enhanceDataDrop(dropEntry) {
	const dropDistHtml = path.join(DIST, dropEntry.path.replace(/^\/+/, ''), 'index.html');
	const dataJsonPath = path.join(ROOT, dropEntry.dataJsonRelative);
	const drop = JSON.parse(fs.readFileSync(dataJsonPath, 'utf8'));
	const canonicalUrl = `${SITE_ORIGIN}${dropEntry.path}`;
	const mdRel = `${dropEntry.path.replace(/^\/+/, '')}index.md`;
	const mdUrl = `${SITE_ORIGIN}/${mdRel}`;

	// Static-markdown drops (e.g., Open Scientific Integrity Ledger) carry pre-verified HTML + index.md + SHA256SUMS.txt
	if (dropEntry.staticMarkdownRelative) {
		const staticMdPath = path.join(ROOT, dropEntry.staticMarkdownRelative);
		const md = fs.readFileSync(staticMdPath, 'utf8');
		writeFile(mdRel, md);

		let raw = fs.readFileSync(dropDistHtml, 'utf8');
		if (!/rel="canonical"/i.test(raw)) {
			const distList = Object.entries(drop.files || {})
				.filter(([, meta]) => meta.encodingFormat && meta.encodingFormat !== 'text/markdown')
				.map(([name, meta]) => ({
					'@type': 'DataDownload',
					name,
					encodingFormat: meta.encodingFormat,
					contentUrl: meta.url || `${SITE_ORIGIN}${meta.href}`,
				}));
			const jsonLd = {
				'@context': 'https://schema.org',
				'@type': 'Dataset',
				name: drop.title,
				description: drop.summary,
				url: canonicalUrl,
				datePublished: drop.date,
				dateModified: drop.date,
				creator: { '@type': 'Person', name: 'Danial Hasan', url: `${SITE_ORIGIN}/` },
				distribution: distList,
			};
			const headInsert = [
				`<link rel="canonical" href="${canonicalUrl}">`,
				`<link rel="alternate" type="text/markdown" href="${mdUrl}" title="${escHtml(drop.title)} (Markdown)">`,
				`<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
			].join('\n');
			raw = raw.replace(/<\/head>/i, `${headInsert}\n</head>`);
			fs.writeFileSync(dropDistHtml, raw, 'utf8');
		}
		return { canonicalUrl, mdUrl, title: drop.title, date: drop.date, md };
	}

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Dataset',
		name: drop.title,
		description: drop.summary,
		url: canonicalUrl,
		datePublished: drop.date,
		dateModified: drop.date,
		creator: { '@type': 'Person', name: 'Danial Hasan', url: `${SITE_ORIGIN}/` },
		distribution: Object.entries(drop.csv_files).map(([name, meta]) => ({
			'@type': 'DataDownload',
			name,
			encodingFormat: 'text/csv',
			contentUrl: `${SITE_ORIGIN}${meta.href}`,
		})),
	};

	const headInsert = [
		`<link rel="canonical" href="${canonicalUrl}">`,
		`<link rel="alternate" type="text/markdown" href="${mdUrl}" title="${escHtml(drop.title)} (Markdown)">`,
		`<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
	].join('\n');

	let raw = fs.readFileSync(dropDistHtml, 'utf8');
	if (!/rel="canonical"/i.test(raw)) {
		raw = raw.replace(/<\/head>/i, `${headInsert}\n</head>`);
	}
	fs.writeFileSync(dropDistHtml, raw, 'utf8');

	const s = drop.stats;
	const md = [
		`# ${drop.title}`,
		`> Canonical URL: ${canonicalUrl}`,
		`> Published: ${drop.date} | Zero CAPTCHA bypasses | Official public registries only`,
		'',
		drop.summary,
		'',
		'## Key Verified Totals',
		`- **Ontario Dual-Winners (Grant + Federal Contract):** ${s.ontario_dual_winners} organizations (${formatMoney(s.ontario_dual_contract_cad)} CAD across 288 federal contracts; scanned ${s.ca_contracts_scanned.toLocaleString('en-US')} total rows in Open Government Canada contracts.csv)`,
		`- **US H2 2026 Operating Robotics Startups (SEC EDGAR Form D):** ${s.sec_operating_count} operating companies (${formatMoney(s.sec_operating_sold_usd)} USD sold), cleanly separated from ${s.sec_funds_count} VC funds and SPVs (${formatMoney(s.sec_funds_sold_usd)} USD sold)`,
		`- **Canada 2025-2026 Robotics / Simulation / AI Contracts:** ${s.ca_matched_contracts} contracts totaling ${formatMoney(s.ca_matched_total_cad)} CAD (${s.ca_matched_ontario} in Ontario)`,
		`- **US FY2026 Robotics / Simulation / AI-Eval Federal Awards (USAspending.gov):** ${s.us_awards_count} unique awards totaling ${formatMoney(s.us_awards_total_usd)} USD`,
		'',
		'## Top 15 Ontario Dual-Winners (Grants + Federal Contracts)',
		'| Company | Track | 2026 Grants (CAD) | Federal Contracts (CAD) | Contracts | Buying Agencies |',
		'|---|---|---:|---:|---:|---|',
		...drop.dual_winners.slice(0, 15).map((r) => `| ${r.company} | ${r.track} | ${formatMoney(r.grant_cad)} | ${formatMoney(r.contract_cad)} | ${r.contracts} | ${r.agencies} |`),
		'',
		'## US H2 2026 Operating Robotics Startups (SEC EDGAR Form D)',
		'| Filed | Startup | Location | Sold (USD) | Target Offering (USD) | Named Officers / Directors |',
		'|---|---|---|---:|---:|---|',
		...drop.sec_operating.map((r) => `| ${r.date} | [${r.issuer}](${r.url}) | ${r.location} | ${formatMoney(r.sold_usd)} | ${formatMoney(r.offering_usd)} | ${r.people} |`),
		'',
		'## US H2 2026 Robotics VC Funds & SPVs (Separated From Operating Startups)',
		'| Filed | Fund / SPV | Location | Sold (USD) | Target Offering (USD) | Managing Persons |',
		'|---|---|---|---:|---:|---|',
		...drop.sec_funds.map((r) => `| ${r.date} | [${r.issuer}](${r.url}) | ${r.location} | ${formatMoney(r.sold_usd)} | ${formatMoney(r.offering_usd)} | ${r.people} |`),
		'',
		'## Top 15 Canada 2025-2026 Robotics & Simulation Federal Contracts',
		'| Date | Vendor | Domain | ON | Value (CAD) | Agency |',
		'|---|---|---|---|---:|---|',
		...drop.ca_contracts.slice(0, 15).map((r) => `| ${r.date} | ${r.vendor} | ${r.bucket} | ${r.ontario} | ${formatMoney(r.value_cad)} | ${r.agency} |`),
		'',
		'## Top 15 US FY2026 Robotics, Simulation & AI-Eval Federal Awards',
		'| Start | Recipient | State | Slice | Award (USD) | Agency |',
		'|---|---|---|---|---:|---|',
		...drop.us_awards.slice(0, 15).map((r) => `| ${r.date} | ${r.recipient} | ${r.state} | ${r.slice} | ${formatMoney(r.value_usd)} | ${r.agency} |`),
		'',
		'## Empirical Lead-Time Audit (Falsifying Our Own Claims)',
		'Raw public filings do not automatically beat paywalled VC databases. On raw US Form D filings alone, PitchBook, Dealroom, and Form-D trackers ingest the XML within 24 to 72 hours (so open SEC XML matches them at $0 instead of $25,000/yr). The real lead time appears against public press cycles (40 to 70 days on Ultra Robotics; permanent stealth on Cypher Robotics and Mondio Robotics) and in non-VC cross-joins (Canada grants x federal contracts and US simulation contract scopes).',
		'',
		...drop.lead_time_audit.map((a) => `- **${a.company}:** ${a.registry} | Coverage: ${a.press} | **Verdict:** ${a.verdict}`),
		'',
		'## Verified CSV Downloads (SHA-256)',
		...Object.entries(drop.csv_files).map(([fn, meta]) => `- [${fn}](${SITE_ORIGIN}${meta.href}) (${meta.bytes.toLocaleString('en-US')} bytes, SHA-256 \`${meta.sha256}\`)`),
		'',
	].join('\n');
	writeFile(mdRel, md);
	return { canonicalUrl, mdUrl, title: drop.title, date: drop.date, md };
}

async function main() {
	if (!fs.existsSync(path.join(DIST, 'index.html'))) {
		throw new Error('dist/index.html not found. Run vite build before generate-agent-surface.mjs.');
	}
	const baseHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

	const [{ PROFILE, PROOF_ITEMS }, { BLOG_POSTS }, { RESEARCH_STREAM, AI_SCIENCE_PROTOCOL_PILLARS }, sitePages] =
		await Promise.all([
			loadTsModule('src/data/profile.ts'),
			loadTsModule('src/data/blogs.ts'),
			loadTsModule('src/data/research-stream.ts'),
			loadTsModule('src/data/site-pages.ts'),
		]);

	const {
		SPEAKING_TOPICS,
		SPEAKING_FORMATS,
		WORK_HELP_AREAS,
		WORK_PRINCIPLES,
		EXTERNAL_POSTS,
		WRITING_EXPERIMENT_NOTES,
		DATA_DROPS,
	} = sitePages;

	const sitemapEntries = [];
	const llmsFullSections = [];
	const routeManifest = [];

	function emitSpaRoute({ routePath, title, description, ogType = 'website', ogImage, lastmod = BUILD_DATE, priority = '0.8', jsonLd, content }) {
		const canonicalUrl = `${SITE_ORIGIN}${routePath}`;
		const mdPath = routeToMdPath(routePath);
		const mdUrl = `${SITE_ORIGIN}${mdPath}`;
		const html = replaceMetaAndHead(baseHtml, {
			title,
			description,
			canonicalUrl,
			mdAltUrl: mdUrl,
			ogType,
			ogImage,
			jsonLd,
			staticBodyHtml: content.html,
		});
		writeFile(routeToDistHtml(routePath), html);
		writeFile(mdPath.replace(/^\/+/, ''), content.md);
		sitemapEntries.push({ loc: canonicalUrl, lastmod, priority });
		llmsFullSections.push(content.md);
		routeManifest.push({ routePath, canonicalUrl, mdPath, title, kind: 'spa-prerendered' });
	}

	// 1. Home (keep original rich Person/ProfilePage JSON-LD from baseHtml, only update body + alternate link)
	const homeContent = buildHomeContent({ PROFILE, PROOF_ITEMS, RESEARCH_STREAM, BLOG_POSTS, DATA_DROPS });
	emitSpaRoute({
		routePath: '/',
		title: 'Danial Hasan | Applied AI Engineering and Open Research Lab',
		description:
			'Danial Hasan is a Toronto-based applied AI engineer and independent open-science researcher working on AI systems at Appear, advising founders through HasanLabs, testing models on real hardware, and hosting AI and robotics events in Toronto.',
		ogType: 'profile',
		priority: '1.0',
		jsonLd: null,
		content: homeContent,
	});

	// 2. Research Lab
	emitSpaRoute({
		routePath: '/research',
		title: 'Open Research Lab | Danial Hasan',
		description:
			'Public empirical AI and physical-AI research on real hardware by Danial Hasan: formal verification (fasttlc), GPU inference kernels, mechanistic interpretability, robotics simulation, and anti-reward-hacking harnesses.',
		priority: '0.9',
		jsonLd: {
			'@context': 'https://schema.org',
			'@type': 'CollectionPage',
			name: 'Open Research Lab | Danial Hasan',
			url: `${SITE_ORIGIN}/research`,
			author: { '@type': 'Person', name: 'Danial Hasan', url: `${SITE_ORIGIN}/` },
			mainEntity: {
				'@type': 'ItemList',
				numberOfItems: RESEARCH_STREAM.length,
				itemListElement: RESEARCH_STREAM.map((r, i) => ({
					'@type': 'ListItem',
					position: i + 1,
					name: r.title,
					url: `${SITE_ORIGIN}/research#${r.id}`,
				})),
			},
		},
		content: buildResearchContent({ RESEARCH_STREAM, AI_SCIENCE_PROTOCOL_PILLARS, DATA_DROPS }),
	});

	// 3. Writing
	emitSpaRoute({
		routePath: '/writing',
		title: 'Writing | Danial Hasan',
		description:
			'Essays, open data drops, and plain-English field notes by Danial Hasan on inference engineering, physical AI, formal verification, agentic workflows, and building in Toronto.',
		priority: '0.85',
		jsonLd: {
			'@context': 'https://schema.org',
			'@type': 'CollectionPage',
			name: 'Writing | Danial Hasan',
			url: `${SITE_ORIGIN}/writing`,
			author: { '@type': 'Person', name: 'Danial Hasan', url: `${SITE_ORIGIN}/` },
		},
		content: buildWritingContent({ BLOG_POSTS, EXTERNAL_POSTS, WRITING_EXPERIMENT_NOTES, DATA_DROPS }),
	});

	// 4. Every Essay from BLOG_POSTS (sorted newest-to-oldest, canonical /writing/:slug)
	const sortedPosts = sortByDateDesc(BLOG_POSTS);
	for (const post of sortedPosts) {
		const routePath = `/writing/${post.slug}`;
		const resolvedOgImage = post.ogImage || post.heroFigure?.src;
		emitSpaRoute({
			routePath,
			title: `${post.title} | Writing | Danial Hasan`,
			description: post.summary,
			ogType: 'article',
			ogImage: resolvedOgImage,
			lastmod: post.date,
			priority: '0.85',
			jsonLd: {
				'@context': 'https://schema.org',
				'@type': 'Article',
				headline: post.title,
				description: post.summary,
				datePublished: post.date,
				dateModified: post.date,
				url: `${SITE_ORIGIN}${routePath}`,
				...(resolvedOgImage ? { image: `${SITE_ORIGIN}${resolvedOgImage}` } : {}),
				author: { '@type': 'Person', name: 'Danial Hasan', url: `${SITE_ORIGIN}/` },
			},
			content: buildBlogPostContent(post),
		});
	}

	// 5. Speaking
	emitSpaRoute({
		routePath: '/speaking',
		title: 'Speaking & Workshops | Danial Hasan',
		description:
			'Talks and hands-on workshops led by Danial Hasan in Toronto on AI agents, context engineering, inference optimization, and production verification harnesses.',
		priority: '0.8',
		jsonLd: {
			'@context': 'https://schema.org',
			'@type': 'WebPage',
			name: 'Speaking & Workshops | Danial Hasan',
			url: `${SITE_ORIGIN}/speaking`,
		},
		content: buildSpeakingContent({ PROFILE, PROOF_ITEMS, SPEAKING_TOPICS, SPEAKING_FORMATS }),
	});

	// 6. Work
	emitSpaRoute({
		routePath: '/work',
		title: 'Work with me | Danial Hasan',
		description:
			'Applied AI platform strategy, MCP context architecture, evaluation harnesses, and verified agent delivery workflows with Danial Hasan through HasanLabs.',
		priority: '0.8',
		jsonLd: {
			'@context': 'https://schema.org',
			'@type': 'WebPage',
			name: 'Work with me | Danial Hasan',
			url: `${SITE_ORIGIN}/work`,
		},
		content: buildWorkContent({ PROFILE, WORK_HELP_AREAS, WORK_PRINCIPLES }),
	});

	// 7. About
	emitSpaRoute({
		routePath: '/about',
		title: 'About | Danial Hasan',
		description:
			'About Danial Hasan, Toronto-based applied AI engineer at Appear, advisor through HasanLabs, independent open-science researcher, and organizer of Toronto AI and robotics events.',
		priority: '0.8',
		jsonLd: {
			'@context': 'https://schema.org',
			'@type': 'AboutPage',
			name: 'About | Danial Hasan',
			url: `${SITE_ORIGIN}/about`,
			mainEntity: { '@type': 'Person', name: 'Danial Hasan', url: `${SITE_ORIGIN}/` },
		},
		content: buildAboutContent({ PROFILE }),
	});

	// 8. Standalone Interactive Guide (/stack-2027/)
	const stackInfo = enhanceStack2027();
	sitemapEntries.push({ loc: stackInfo.canonicalUrl, lastmod: stackInfo.date, priority: '0.9' });
	llmsFullSections.push(stackInfo.md);
	routeManifest.push({
		routePath: '/stack-2027/',
		canonicalUrl: stackInfo.canonicalUrl,
		mdPath: '/stack-2027/index.md',
		title: stackInfo.title,
		kind: 'standalone-interactive',
	});

	// 9. Standalone Open Data Drops (/drops/:slug/)
	const dropInfos = [];
	for (const dropEntry of DATA_DROPS) {
		const info = enhanceDataDrop(dropEntry);
		dropInfos.push({ entry: dropEntry, info });
		sitemapEntries.push({ loc: info.canonicalUrl, lastmod: info.date, priority: '0.9' });
		llmsFullSections.push(info.md);
		routeManifest.push({
			routePath: dropEntry.path,
			canonicalUrl: info.canonicalUrl,
			mdPath: `${dropEntry.path}index.md`,
			title: info.title,
			kind: 'standalone-data-drop',
		});
	}

	// 10. Auto-generated sitemap.xml (also keep public/sitemap.xml synced for repo visibility)
	const sitemapXml = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...sitemapEntries.map(
			(u) =>
				`  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`,
		),
		'</urlset>',
		'',
	].join('\n');
	writeFile('sitemap.xml', sitemapXml);
	fs.writeFileSync(path.join(ROOT, 'public/sitemap.xml'), sitemapXml, 'utf8');

	// 11. Auto-generated /llms.txt (following llmstxt.org spec)
	const llmsTxt = [
		'# Danial Hasan',
		'',
		'> Toronto-based applied AI engineer and independent open-science researcher building AI systems at Appear, advising founders through HasanLabs (danial@hasanlabs.ai), publishing empirical hardware and robotics benchmarks, and organizing AI and robotics events in Toronto.',
		'',
		'Every page on danialh.com is pre-rendered as static HTML with zero JavaScript required and has a matching plain-Markdown mirror linked below. For a single-file dump of the entire site, fetch `/llms-full.txt`.',
		'',
		'## Core Pages',
		`- [Home](${SITE_ORIGIN}/) ([Markdown](${SITE_ORIGIN}/index.md)): Overview, featured physical AI guides, open research highlights, and verified profiles.`,
		`- [Open Research Lab](${SITE_ORIGIN}/research) ([Markdown](${SITE_ORIGIN}/research.md)): ${RESEARCH_STREAM.length} empirical hardware experiments across Physical AI & Robotics, Inference Engineering, Post-Training, Mechanistic Interpretability, Harness Engineering, and Formal Verification.`,
		`- [Writing](${SITE_ORIGIN}/writing) ([Markdown](${SITE_ORIGIN}/writing.md)): Plain-English technical essays, field logs, and open data drops.`,
		`- [Speaking & Workshops](${SITE_ORIGIN}/speaking) ([Markdown](${SITE_ORIGIN}/speaking.md)): Talks and hands-on workshops in Toronto on AI agents, context engineering, and verification harnesses.`,
		`- [Work with me (HasanLabs)](${SITE_ORIGIN}/work) ([Markdown](${SITE_ORIGIN}/work.md)): Advisory on AI platform strategy, MCP context design, evaluations, and verified delivery workflows.`,
		`- [About](${SITE_ORIGIN}/about) ([Markdown](${SITE_ORIGIN}/about.md)): Bio, background (Appear, HasanLabs, Remedys.ai, Squad), Toronto community work, and contact.`,
		'',
		'## Interactive Guides & Open Data Drops',
		`- [The 2027 Open-Source Physical AI Stack](${SITE_ORIGIN}/stack-2027/) ([Markdown](${SITE_ORIGIN}/stack-2027/index.md)): 8-layer architecture map tracing 3 frontier robot workloads across 72 substeps and 7 verified lab receipts.`,
		...dropInfos.map(
			({ entry, info }) =>
				`- [${info.title}](${info.canonicalUrl}) ([Markdown](${info.mdUrl})): ${entry.summary}`,
		),
		'',
		'## Essays',
		...sortedPosts.map(
			(p) =>
				`- [${p.title}](${SITE_ORIGIN}/writing/${p.slug}) ([Markdown](${SITE_ORIGIN}/writing/${p.slug}.md)) (${p.date}): ${p.summary}`,
		),
		'',
		'## Full Corpus & Machine Feeds',
		`- [Complete Markdown Corpus](${SITE_ORIGIN}/llms-full.txt): Single-file plain-Markdown bundle of every page, experiment, essay, guide, and open data drop on danialh.com.`,
		`- [XML Sitemap](${SITE_ORIGIN}/sitemap.xml): Complete canonical URL inventory (${sitemapEntries.length} URLs).`,
		'',
	].join('\n');
	writeFile('llms.txt', llmsTxt);
	fs.writeFileSync(path.join(ROOT, 'public/llms.txt'), llmsTxt, 'utf8');

	// 12. Auto-generated /llms-full.txt
	const llmsFull = [
		`# Danial Hasan (danialh.com) — Complete Machine-Readable Corpus`,
		`> Generated automatically at build time (${BUILD_DATE}) from source data. Canonical index: ${SITE_ORIGIN}/llms.txt`,
		'',
		...llmsFullSections.map((sec) => `---\n\n${sec.trim()}\n`),
	].join('\n');
	writeFile('llms-full.txt', llmsFull);

	// 13. Emit build manifest used by eval-agent-visibility.mjs
	writeFile(
		'.agent-surface-manifest.json',
		JSON.stringify({ generated: BUILD_DATE, siteOrigin: SITE_ORIGIN, routes: routeManifest }, null, 2),
	);

	console.log(
		`[agent-surface] Generated ${routeManifest.length} pre-rendered HTML routes, ${routeManifest.length} .md mirrors, sitemap.xml (${sitemapEntries.length} URLs), llms.txt (${llmsTxt.length} B), and llms-full.txt (${llmsFull.length} B).`,
	);
}

main().catch((err) => {
	console.error('[agent-surface] FAILED:', err);
	process.exit(1);
});
