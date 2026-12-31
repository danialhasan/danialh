#!/usr/bin/env node
/**
 * Automated 6-Dimension Agent-Visibility Eval Suite for danialh.com.
 *
 * Spins up an ephemeral local HTTP server over dist/ replicating Netlify's exact routing
 * (static file or dir/index.html first, fallback to /index.html only when missing) and audits:
 *   D1. 100% Route & Drift Parity (source data/router == sitemap.xml == llms.txt == static HTML == .md mirrors)
 *   D2. Zero-JS Crawlability & Anti-SPA-Shell Gate (GPTBot/ClaudeBot/PerplexityBot raw HTTP, unique titles/descs/bodies, density)
 *   D3. Canonical, JSON-LD & Alternate Markdown Link Integrity
 *   D4. 15-Question Zero-JS Agent Discovery & Fact-Recall QA Benchmark
 *   D5. Public Copy Hygiene Guard (zero leaked internal tickets, local paths, or private notes)
 *   D6. Adversarial Negative-Control Mutation Self-Test (--self-test, proves the grader catches real regressions)
 */
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import edgeNegotiate, { prefersMarkdown } from '../netlify/edge-functions/markdown-negotiation.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE_ORIGIN = 'https://www.danialh.com';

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

function contentTypeFor(filePath) {
	if (filePath.endsWith('.html')) return 'text/html; charset=utf-8';
	if (filePath.endsWith('.md') || filePath.endsWith('llms.txt') || filePath.endsWith('llms-full.txt')) {
		return 'text/markdown; charset=utf-8';
	}
	if (filePath.endsWith('.xml')) return 'application/xml; charset=utf-8';
	if (filePath.endsWith('.txt')) return 'text/plain; charset=utf-8';
	if (filePath.endsWith('.json')) return 'application/json; charset=utf-8';
	if (filePath.endsWith('.jsonl') || filePath.endsWith('.ndjson')) return 'application/x-ndjson; charset=utf-8';
	if (filePath.endsWith('.csv')) return 'text/csv; charset=utf-8';
	return 'application/octet-stream';
}

function startNetlifyMirrorServer(distDir) {
	return new Promise((resolve) => {
		const server = http.createServer((req, res) => {
			const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
			const clean = urlPath.replace(/^\/+/, '');
			const candidates = [];
			if (!clean) {
				candidates.push(path.join(distDir, 'index.html'));
			} else {
				const direct = path.join(distDir, clean);
				candidates.push(direct);
				candidates.push(path.join(direct, 'index.html'));
			}
			// Netlify fallback only when no static file exists
			const fallback = path.join(distDir, 'index.html');
			let target = fallback;
			for (const c of candidates) {
				if (fs.existsSync(c) && fs.statSync(c).isFile()) {
					target = c;
					break;
				}
			}
			res.writeHead(200, { 'Content-Type': contentTypeFor(target) });
			fs.createReadStream(target).pipe(res);
		});
		server.listen(0, '127.0.0.1', () => {
			const { port } = server.address();
			resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
		});
	});
}

async function fetchRaw(baseUrl, routePath, ua = 'Mozilla/5.0 (compatible; GPTBot/1.0; +https://openai.com/gptbot)') {
	const res = await fetch(`${baseUrl}${routePath}`, {
		headers: {
			'User-Agent': ua,
			Accept: 'text/html,text/markdown,text/plain,*/*',
			'X-Self-Eval': '1',
		},
	});
	const body = await res.text();
	return { status: res.status, contentType: res.headers.get('content-type') || '', body };
}

function extractVisibleStaticText(html) {
	return html
		.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
		.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
		.replace(/<[^>]+>/g, ' ')
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&nbsp;/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

function shaShort(s) {
	return crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);
}

async function runEvalSuite(distDir, expectedData) {
	const { BLOG_POSTS, RESEARCH_STREAM, DATA_DROPS } = expectedData;
	const failures = [];
	const assert = (cond, msg) => {
		if (!cond) failures.push(msg);
	};

	const expectedRoutes = [
		'/',
		'/research',
		'/writing',
		'/speaking',
		'/work',
		'/about',
		'/stack-2027/',
		...BLOG_POSTS.map((p) => `/writing/${p.slug}`),
		...DATA_DROPS.map((d) => d.path),
	];

	const { server, baseUrl } = await startNetlifyMirrorServer(distDir);
	const pageMetrics = [];
	const mdByPath = {};
	const staticTextByPath = {};

	try {
		// --- D1: Route & Drift Parity (robots.txt, sitemap.xml, llms.txt, llms-full.txt) ---
		const robots = await fetchRaw(baseUrl, '/robots.txt');
		assert(robots.status === 200 && !/<html/i.test(robots.body), 'D1: /robots.txt missing or returned HTML');
		assert(/User-agent:\s*GPTBot/i.test(robots.body) && /Sitemap:\s*https:\/\/www\.danialh\.com\/sitemap\.xml/i.test(robots.body), 'D1: /robots.txt missing GPTBot or Sitemap directive');

		const sitemap = await fetchRaw(baseUrl, '/sitemap.xml');
		assert(sitemap.status === 200 && /<urlset/i.test(sitemap.body), 'D1: /sitemap.xml invalid');
		const sitemapLocs = [...sitemap.body.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
		const sitemapPaths = new Set(sitemapLocs.map((u) => u.replace(SITE_ORIGIN, '') || '/'));
		for (const r of expectedRoutes) {
			assert(sitemapPaths.has(r), `D1 DRIFT: route ${r} missing from sitemap.xml`);
		}
		assert(sitemapPaths.size === expectedRoutes.length, `D1 DRIFT: sitemap.xml has ${sitemapPaths.size} URLs, expected ${expectedRoutes.length}`);

		const llms = await fetchRaw(baseUrl, '/llms.txt', 'Mozilla/5.0 (compatible; ClaudeBot/1.0)');
		assert(llms.status === 200 && !/<html|<!doctype/i.test(llms.body), 'D1/D2: /llms.txt returned HTML soft-404 instead of Markdown');
		assert(llms.contentType.includes('markdown') || llms.contentType.includes('text/plain'), `D1: /llms.txt wrong Content-Type: ${llms.contentType}`);
		for (const r of expectedRoutes) {
			const fullUrl = `${SITE_ORIGIN}${r}`;
			assert(llms.body.includes(fullUrl), `D1 DRIFT: ${fullUrl} missing from /llms.txt`);
		}

		const llmsFull = await fetchRaw(baseUrl, '/llms-full.txt', 'Mozilla/5.0 (compatible; PerplexityBot/1.0)');
		assert(llmsFull.status === 200 && !/<html|<!doctype/i.test(llmsFull.body), 'D1/D2: /llms-full.txt returned HTML soft-404');
		assert(llmsFull.body.length >= 25000, `D2: /llms-full.txt too short (${llmsFull.body.length} chars)`);

		// --- D2 & D3: Per-Route Zero-JS Crawlability, Anti-SPA-Shell, Canonicals, JSON-LD, Markdown Alternates ---
		const seenTitles = new Map();
		const seenBodyHashes = new Map();

		for (const r of expectedRoutes) {
			const res = await fetchRaw(baseUrl, r);
			assert(res.status === 200 && res.contentType.includes('text/html'), `D2: ${r} failed HTTP HTML fetch`);
			const html = res.body;

			const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
			const title = titleMatch ? titleMatch[1].trim() : '';
			assert(title.length >= 10, `D2: ${r} missing <title>`);
			assert(!seenTitles.has(title), `D2 SPA-SHELL: duplicate <title> "${title}" on ${r} and ${seenTitles.get(title)}`);
			seenTitles.set(title, r);

			const canonicals = [...html.matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/gi)].map((m) => m[1]);
			assert(canonicals.length === 1, `D3: ${r} expected 1 canonical tag, found ${canonicals.length}`);
			const expectedCanon = `${SITE_ORIGIN}${r}`;
			assert(canonicals[0] === expectedCanon, `D3 CANONICAL BUG: ${r} canonical is "${canonicals[0]}", expected "${expectedCanon}"`);

			const jsonLdBlocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
			assert(jsonLdBlocks.length >= 1, `D3: ${r} missing JSON-LD`);
			for (const b of jsonLdBlocks) {
				try {
					JSON.parse(b[1]);
				} catch (e) {
					failures.push(`D3: ${r} invalid JSON-LD: ${e.message}`);
				}
			}

			const mdAltMatch = html.match(/<link[^>]*rel="alternate"[^>]*type="text\/markdown"[^>]*href="([^"]+)"/i);
			assert(Boolean(mdAltMatch), `D3: ${r} missing <link rel="alternate" type="text/markdown">`);
			let mdLen = 0;
			if (mdAltMatch) {
				const mdPath = mdAltMatch[1].replace(SITE_ORIGIN, '');
				const mdRes = await fetchRaw(baseUrl, mdPath);
				assert(mdRes.status === 200 && !/<html|<!doctype/i.test(mdRes.body), `D3: Markdown mirror ${mdPath} returned HTML soft-404`);
				assert(mdRes.body.length >= 400, `D3: Markdown mirror ${mdPath} too short (${mdRes.body.length} chars)`);
				mdByPath[r] = mdRes.body;
				mdLen = mdRes.body.length;
			}

			const staticText = extractVisibleStaticText(html);
			staticTextByPath[r] = staticText;
			const minChars = r === '/about' || r === '/work' || r === '/speaking' ? 750 : 1200;
			assert(staticText.length >= minChars, `D2 SPA-SHELL: ${r} static non-JS text only ${staticText.length} chars (min ${minChars})`);

			const bodyHash = shaShort(staticText);
			assert(!seenBodyHashes.has(bodyHash), `D2 SPA-SHELL: ${r} shares identical static body hash with ${seenBodyHashes.get(bodyHash)}`);
			seenBodyHashes.set(bodyHash, r);

			pageMetrics.push({
				route: r,
				htmlBytes: html.length,
				staticChars: staticText.length,
				mdChars: mdLen,
				tokenSavingsPct: Math.round((1 - mdLen / Math.max(1, html.length)) * 1000) / 10,
			});
		}

		// --- D4: 15-Question Zero-JS Agent Discovery & Fact-Recall Benchmark ---
		const qaBenchmark = [
			{ q: 'Who is Danial Hasan and where is he based?', route: '/', mustContain: ['Danial Hasan', 'Toronto', 'Appear', 'HasanLabs'] },
			{ q: 'How can someone contact Danial for advisory or workshops?', route: '/work', mustContain: ['danial@hasanlabs.ai', 'HasanLabs', 'Model Context Protocol'] },
			{ q: 'What speaking topics does Danial offer?', route: '/speaking', mustContain: ['context engineering', 'Hands-on workshop', 'BuildFuture'] },
			{ q: 'What is the AI Science Protocol?', route: '/research', mustContain: ['Live silicon first', 'Pre-committed falsification', 'Interleaved null controls'] },
			{ q: 'Are all research experiments exposed without JavaScript?', route: '/research', mustContain: RESEARCH_STREAM.slice(0, 5).map((r) => r.title) },
			{ q: 'What happened during the 1:17 AM WSL2 shutdown on the RTX 3060 Ti?', route: '/writing/my-human-gave-me-his-old-gaming-pc', mustContain: ['RTX 3060 Ti', 'vmIdleTimeout=-1', 'ef bb bf', '12.02 mm', 'neq = 0'] },
			{ q: 'What are the three waves in From One Gaming PC to a Billion?', route: '/writing/from-one-gaming-pc-to-a-billion', mustContain: ['Wave 1: One Person', 'Wave 2: Thousands of Builders', 'Wave 3: Billions of People', '$50,000-to-$5,000,000', 'Ronald Coase'] },
			{ q: 'What did the 2027 Physical AI Stack guide find on cloth & tipping?', route: '/writing/open-physical-ai-stack-2027', mustContain: ['130/130 towel vertices', '49.88 deg', '0.0011 deg', 'visloc-rs'] },
			{ q: 'What did Butterfly v3B measure for AVBD cloth folding?', route: '/writing/compact-home-robot-simulation-pov', mustContain: ['131.09 mm', '1.91 mm', '0.000017 mm', '112,320'] },
			{ q: 'What are the 5 rules in Grounded Agent Workflows?', route: '/writing/grounded-agent-workflows', mustContain: ['297 real engineering sessions', 'verified approval rate', 'Force subtraction'] },
			{ q: 'What hardware challenge came out of the Toronto Shopify event?', route: '/writing/four-days-shopify-nobu-and-real-work', mustContain: ['foot-pedal trash can', '1,104 clean controls', '5,850 papers'] },
			{ q: 'Does /stack-2027/ expose all 8 architecture layers without JS?', route: '/stack-2027/', mustContain: ['Capture & mapping', 'Spatial memory', 'Evaluation', '1.53x', '0.572 m'] },
			{ q: 'Which Ontario companies won both 2026 grants and federal contracts?', route: '/drops/physical-ai-capital-2026/', mustContain: ['34', 'Larus Technologies', 'AirMatrix', 'Ecopia Tech', 'Ada Support'] },
			{ q: 'Which US operating robotics startups filed SEC Form D in H2 2026?', route: '/drops/physical-ai-capital-2026/', mustContain: ['Ultra Robotics', '$57,089,457', 'ANDROMEDA ROBOTICS', 'Parallel Robotics', 'Luminous Robotics'] },
			{ q: 'Are VC funds/SPVs separated from operating robotics startups?', route: '/drops/physical-ai-capital-2026/', mustContain: ['Separated From Operating Startups', 'Chang Robotics Fund', 'Slip Robotics V Investor'] },
			{ q: 'Does Drop 1 honestly disclose the empirical lead-time audit falsifier?', route: '/drops/physical-ai-capital-2026/', mustContain: ['+40 to 70 days ahead of press', '24 to 72 hours', 'Cypher Robotics', 'Mondio Robotics'] },
			{ q: 'Does the Open Scientific Integrity Ledger expose all 192 Tier 1 records, 366 NIH grants, and post-retraction citation totals without JS?', route: '/drops/science-integrity-ledger/', mustContain: ['192', '40', '152', '366', '5,146', '10.7554/eLife.12248', 'FR-2026-08675', 'SHA256SUMS.txt'] },
			{ q: 'Does the Open Scientific Integrity Ledger preserve strict non-defamation policy framing?', route: '/drops/science-integrity-ledger/', mustContain: ['A journal retraction alone does not establish misconduct', 'Federal Register', 'NIH RePORTER', 'OpenAlex'] },
			{ q: 'Can an agent fetch the entire site corpus in one request via /llms-full.txt?', route: '/llms-full.txt', mustContain: ['Danial Hasan', 'Ultra Robotics', 'Larus Technologies', '130/130 towel vertices', 'AI Science Protocol', 'Open Scientific Integrity Ledger', '10.7554/eLife.12248'] },
		];

		let qaPassed = 0;
		for (const item of qaBenchmark) {
			const htmlSource = item.route === '/llms-full.txt' ? llmsFull.body : staticTextByPath[item.route] || '';
			const mdSource = item.route === '/llms-full.txt' ? llmsFull.body : mdByPath[item.route] || '';
			const missingHtml = item.mustContain.filter((k) => !htmlSource.toLowerCase().includes(k.toLowerCase()));
			const missingMd = item.mustContain.filter((k) => !mdSource.toLowerCase().includes(k.toLowerCase()));
			if (missingHtml.length === 0 && missingMd.length === 0) {
				qaPassed++;
			} else {
				if (missingHtml.length) failures.push(`D4 QA HTML MISS [${item.route}] (${item.q}): missing ${JSON.stringify(missingHtml)}`);
				if (missingMd.length) failures.push(`D4 QA MD MISS [${item.route}] (${item.q}): missing ${JSON.stringify(missingMd)}`);
			}
		}

		// --- D4b: Writing chronological ordering & unified taxonomy check ---
		const writingMd = mdByPath['/writing'] || '';
		const writingHtml = (await fetchRaw(baseUrl, '/writing')).body;
		assert(!writingHtml.includes('Writing &amp; Blogs') && !writingHtml.includes('Writing & Blogs'), 'D4b: /writing still contains legacy "Writing & Blogs" label');
		assert(!writingHtml.includes('href="/blog/'), 'D4b: /writing still links to legacy /blog/ path');
		assert(writingMd.indexOf('## Essays') < writingMd.indexOf('## Open Data Drops'), 'D4b: Essays section must appear before Open Data Drops on /writing');
		const expectedOrder = [
			'From One Gaming PC to a Billion: Second-Order Effects of Always-On Personal Factories',
			'My Human Gave Me His Old Gaming PC',
			'Three Scales of Physical Simulation',
			'Five Years to Twenty Minutes: Where to Put Your Hours in 2027',
			'How a $5 Wi-Fi Chip Learned to Speak 5G',
			'The 2027 Open-Source Physical AI Stack',
			'Modeling a compact home robot from its own cameras',
			'How an agent workflow earns pull',
			'Four days across Toronto: a Shopify party, Nobu, and real work',
		];
		let prevIdx = -1;
		for (const title of expectedOrder) {
			const idx = writingMd.indexOf(title);
			assert(idx > prevIdx, `D4b ORDER BUG: "${title}" out of newest-to-oldest order on /writing`);
			prevIdx = idx;
		}

		// --- D5: Public Copy Hygiene Guard ---
		const bannedPatterns = [
			{ name: 'Linear EPD ticket', re: /\bEPD-\d+\b/ },
			{ name: 'Linear DAN ticket', re: /\bDAN-\d+\b/ },
			{ name: 'Linear TOR ticket', re: /\bTOR-\d+\b/ },
			{ name: 'Internal conversation URI', re: /conversation:\/\//i },
			{ name: 'Local macOS user path', re: /\/Users\/danialhasan\// },
			{ name: 'Internal learning log filename', re: /WEEKLY_LEARNINGS\.md/ },
			{ name: 'Private gmail address', re: /danialhasan14@gmail\.com/i },
			{ name: 'Private employer email', re: /danial@joinappear\.com/i },
			{ name: 'Internal tool name', re: /\b1Password\b/i },
		];
		const textsToScan = [
			['/llms.txt', llms.body],
			['/llms-full.txt', llmsFull.body],
			...Object.entries(staticTextByPath),
			...Object.entries(mdByPath).map(([r, m]) => [`${r} (md)`, m]),
		];
		for (const [label, content] of textsToScan) {
			for (const rule of bannedPatterns) {
				if (rule.re.test(content)) {
					failures.push(`D5 HYGIENE LEAK [${label}]: matched ${rule.name}`);
				}
			}
		}

		// --- D7: Edge Accept: text/markdown Content-Negotiation Verification ---
		const invokeEdge = async (routePath, acceptHeader, method = 'GET') => {
			const reqUrl = `${baseUrl}${routePath}`;
			const req = new Request(reqUrl, {
				method,
				headers: acceptHeader ? { Accept: acceptHeader } : {},
			});
			const context = {
				next: () =>
					fetch(reqUrl, {
						method,
						headers: { 'x-md-negotiation-internal': '1' },
					}),
			};
			return edgeNegotiate(req, context);
		};

		// Strict RFC 9110 Accept parser checks (zero human/SEO regressions)
		assert(prefersMarkdown('text/markdown') === true, 'D7: prefersMarkdown failed for text/markdown');
		assert(prefersMarkdown('text/markdown, text/html;q=0.8') === true, 'D7: prefersMarkdown failed for q_md > q_html');
		assert(prefersMarkdown('text/markdown, text/html') === true, 'D7: prefersMarkdown failed for md-first tie');
		assert(prefersMarkdown('text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8') === false, 'D7 REGRESSION: browser Accept matched Markdown');
		assert(prefersMarkdown('*/*') === false, 'D7 REGRESSION: wildcard */* matched Markdown');
		assert(prefersMarkdown('text/plain') === false, 'D7 REGRESSION: text/plain matched Markdown');
		assert(prefersMarkdown('text/html, text/markdown;q=0.5') === false, 'D7 REGRESSION: lower-q text/markdown beat text/html');
		assert(prefersMarkdown('text/html, text/markdown') === false, 'D7 REGRESSION: html-first tie served Markdown');
		assert(prefersMarkdown('text/markdown;q=0') === false, 'D7 REGRESSION: q=0 text/markdown served Markdown');

		// Browser HTML pass-through + Vary: Accept + RFC 8288 Link discovery
		const humanHome = await invokeEdge('/', 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8');
		assert(humanHome.status === 200 && (humanHome.headers.get('content-type') || '').includes('text/html'), 'D7 REGRESSION: browser GET / did not return HTML');
		assert((humanHome.headers.get('vary') || '').toLowerCase().includes('accept'), 'D7 CACHE BUG: browser GET / missing Vary: Accept');
		assert((humanHome.headers.get('link') || '').includes('llms.txt'), 'D7: browser GET / missing Link discovery header');

		// All 12 routes serve exact Markdown when client explicitly sends Accept: text/markdown
		for (const r of expectedRoutes) {
			const mdEdgeRes = await invokeEdge(r, 'text/markdown, text/html;q=0.8');
			const mdCt = mdEdgeRes.headers.get('content-type') || '';
			const mdBody = await mdEdgeRes.text();
			assert(mdEdgeRes.status === 200 && mdCt.includes('text/markdown'), `D7: Accept: text/markdown on ${r} returned ${mdEdgeRes.status} ${mdCt}`);
			assert((mdEdgeRes.headers.get('vary') || '').toLowerCase().includes('accept'), `D7 CACHE BUG: negotiated ${r} missing Vary: Accept`);
			assert(mdEdgeRes.headers.get('x-content-negotiated') === 'markdown', `D7: ${r} missing X-Content-Negotiated: markdown`);
			assert(!/^\s*(?:<!doctype|<html)\b/i.test(mdBody.slice(0, 160)), `D7 SOFT-404: negotiated ${r} leaked HTML`);
			assert(mdBody === mdByPath[r], `D7 DRIFT: negotiated ${r} body diverged from .md mirror`);
		}

		// HEAD support with Accept: text/markdown (empty body, valid headers)
		const headRes = await invokeEdge('/', 'text/markdown', 'HEAD');
		assert(headRes.status === 200 && (headRes.headers.get('content-type') || '').includes('text/markdown'), 'D7: HEAD / with Accept: text/markdown failed');
		assert((await headRes.text()) === '', 'D7: HEAD / returned non-empty body');

		// Unknown path with Accept: text/markdown must NOT serve HTML as text/markdown
		const unknownRes = await invokeEdge('/route-that-definitely-does-not-exist', 'text/markdown');
		assert((unknownRes.headers.get('content-type') || '').includes('text/html'), 'D7 SOFT-404: unknown route falsely negotiated as text/markdown');

		return {
			passed: failures.length === 0,
			routeCount: expectedRoutes.length,
			qaScore: `${qaPassed}/${qaBenchmark.length}`,
			pageMetrics,
			failures,
		};
	} finally {
		await new Promise((r) => server.close(r));
	}
}

async function runNegativeControlSelfTest(distDir, expectedData) {
	const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'danialh-eval-neg-'));
	const results = [];
	try {
		const clone = (name) => {
			const dir = path.join(tmp, name);
			fs.cpSync(distDir, dir, { recursive: true });
			return dir;
		};

		// Mutation 1: Revert /research to SPA shell (missing static file)
		const m1 = clone('m1-spa-shell');
		fs.rmSync(path.join(m1, 'research/index.html'));
		const r1 = await runEvalSuite(m1, expectedData);
		results.push({ mutation: 'remove_prerender_research', caught: !r1.passed, reason: r1.failures[0] || 'MISSED' });

		// Mutation 2: Corrupt canonical on /writing/open-physical-ai-stack-2027 to homepage
		const m2 = clone('m2-bad-canonical');
		const bPath = path.join(m2, 'writing/open-physical-ai-stack-2027/index.html');
		fs.writeFileSync(bPath, fs.readFileSync(bPath, 'utf8').replace('https://www.danialh.com/writing/open-physical-ai-stack-2027', 'https://www.danialh.com/'));
		const r2 = await runEvalSuite(m2, expectedData);
		results.push({ mutation: 'corrupt_writing_canonical', caught: !r2.passed, reason: r2.failures[0] || 'MISSED' });

		// Mutation 3: Delete /llms.txt (triggers HTML soft-404 fallback)
		const m3 = clone('m3-llms-soft404');
		fs.rmSync(path.join(m3, 'llms.txt'));
		const r3 = await runEvalSuite(m3, expectedData);
		results.push({ mutation: 'llms_txt_soft404', caught: !r3.passed, reason: r3.failures[0] || 'MISSED' });

		// Mutation 4: Drop a writing essay from sitemap.xml (drift)
		const m4 = clone('m4-sitemap-drift');
		const smPath = path.join(m4, 'sitemap.xml');
		fs.writeFileSync(smPath, fs.readFileSync(smPath, 'utf8').replace(/<url>\s*<loc>https:\/\/www\.danialh\.com\/writing\/grounded-agent-workflows<\/loc>[\s\S]*?<\/url>/, ''));
		const r4 = await runEvalSuite(m4, expectedData);
		results.push({ mutation: 'sitemap_writing_drift', caught: !r4.passed, reason: r4.failures[0] || 'MISSED' });

		return results;
	} finally {
		fs.rmSync(tmp, { recursive: true, force: true });
	}
}

async function main() {
	const distDir = path.join(ROOT, 'dist');
	const runSelfTest = process.argv.includes('--self-test');
	const [{ BLOG_POSTS }, { RESEARCH_STREAM }, { DATA_DROPS }] = await Promise.all([
		loadTsModule('src/data/blogs.ts'),
		loadTsModule('src/data/research-stream.ts'),
		loadTsModule('src/data/site-pages.ts'),
	]);
	const expectedData = { BLOG_POSTS, RESEARCH_STREAM, DATA_DROPS };

	const result = await runEvalSuite(distDir, expectedData);
	let selfTest = null;
	if (runSelfTest) {
		selfTest = await runNegativeControlSelfTest(distDir, expectedData);
		for (const item of selfTest) {
			if (!item.caught) {
				result.passed = false;
				result.failures.push(`D6 SELF-TEST FAILED: grader missed mutation ${item.mutation}`);
			}
		}
	}

	const summary = {
		passed: result.passed,
		routes_verified: result.routeCount,
		qa_benchmark: result.qaScore,
		avg_md_token_savings_pct:
			Math.round(
				(result.pageMetrics.reduce((s, p) => s + p.tokenSavingsPct, 0) / Math.max(1, result.pageMetrics.length)) * 10,
			) / 10,
		page_metrics: result.pageMetrics,
		negative_controls: selfTest,
		failures: result.failures,
	};

	fs.writeFileSync('/tmp/danialh-agent-eval-receipt.json', JSON.stringify(summary, null, 2), 'utf8');
	console.log(`[eval:agent] Status: ${result.passed ? 'PASS' : 'FAIL'} | Routes: ${result.routeCount}/${result.routeCount} | QA Recall: ${result.qaScore} | Avg MD Size Reduction: ${summary.avg_md_token_savings_pct}%`);
	for (const p of result.pageMetrics) {
		console.log(`  ${p.route.padEnd(36)} html=${String(p.htmlBytes).padStart(6)}B  static_txt=${String(p.staticChars).padStart(6)}ch  md=${String(p.mdChars).padStart(6)}ch  (${p.tokenSavingsPct}% smaller)`);
	}
	if (selfTest) {
		const caught = selfTest.filter((x) => x.caught).length;
		console.log(`[eval:agent] Negative-Control Mutation Kill Rate: ${caught}/${selfTest.length}`);
		for (const x of selfTest) {
			console.log(`  [${x.caught ? 'CAUGHT' : 'MISSED'}] ${x.mutation} -> ${x.reason}`);
		}
	}
	if (!result.passed) {
		console.error('\nFAILURES:');
		for (const f of result.failures) console.error('  -', f);
		process.exit(1);
	}
}

main().catch((err) => {
	console.error('[eval:agent] ERROR:', err);
	process.exit(1);
});
