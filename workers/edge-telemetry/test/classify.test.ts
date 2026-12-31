import { describe, expect, it } from 'vitest';
import { Effect } from 'effect';
import { classifyClient, decideTelemetry, isIgnoredPath } from '../src/classify';
import {
	buildPostHogPayload,
	emitTelemetry,
	makePostHogClientLayer,
	type PostHogPayload,
} from '../src/telemetry';

describe('isIgnoredPath', () => {
	it('ignores static assets and scanner probes', () => {
		expect(isIgnoredPath('/assets/index-D92MYhC-.js')).toBe(true);
		expect(isIgnoredPath('/media/ai-science-protocol-poster.png')).toBe(true);
		expect(isIgnoredPath('/cdn-cgi/rum')).toBe(true);
		expect(isIgnoredPath('/wp-content/plugins/hellopress/wp_filemanager.php')).toBe(true);
		expect(isIgnoredPath('/k.php')).toBe(true);
		expect(isIgnoredPath('/.env')).toBe(true);
	});

	it('keeps agent surfaces, datasets, and pages', () => {
		expect(isIgnoredPath('/llms.txt')).toBe(false);
		expect(isIgnoredPath('/llms-full.txt')).toBe(false);
		expect(isIgnoredPath('/drops/physical-ai-capital-2026/index.md')).toBe(false);
		expect(
			isIgnoredPath('/drops/physical-ai-capital-2026/data/ontario_dual_winners_grants_plus_contracts.csv'),
		).toBe(false);
		expect(isIgnoredPath('/research')).toBe(false);
	});
});

describe('classifyClient', () => {
	it('identifies observed real-world AI bots and crawlers accurately', () => {
		expect(
			classifyClient(
				'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.4; +https://openai.com/gptbot)',
			),
		).toEqual({ clientType: 'ai_bot', botFamily: 'GPTBot', isBot: true });

		expect(
			classifyClient(
				'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36; compatible; OAI-SearchBot/1.4; robots.txt; +https://openai.com/searchbot',
			),
		).toEqual({ clientType: 'ai_bot', botFamily: 'OAI-SearchBot', isBot: true });

		expect(
			classifyClient(
				'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot',
			),
		).toEqual({ clientType: 'ai_bot', botFamily: 'ChatGPT-User', isBot: true });

		expect(
			classifyClient(
				'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)',
			),
		).toEqual({ clientType: 'ai_bot', botFamily: 'ClaudeBot', isBot: true });

		expect(
			classifyClient('Mozilla/5.0 (compatible; ElevenlabsCrawler/1.0; +https://elevenlabs.io/docs/bots)'),
		).toEqual({ clientType: 'ai_bot', botFamily: 'ElevenlabsCrawler', isBot: true });

		expect(classifyClient('MirendilBot/1.0 (+https://crawler.mirendil.dev/bot)')).toEqual({
			clientType: 'crawler',
			botFamily: 'MirendilBot',
			isBot: true,
		});

		expect(
			classifyClient('Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ShapBot/0.1.0'),
		).toEqual({ clientType: 'crawler', botFamily: 'ShapBot', isBot: true });

		expect(classifyClient('curl/8.7.1')).toEqual({
			clientType: 'cli_agent',
			botFamily: 'curl',
			isBot: true,
		});

		expect(
			classifyClient(
				'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
			),
		).toEqual({ clientType: 'browser', botFamily: 'browser', isBot: false });
	});
});

describe('decideTelemetry', () => {
	const chromeUa =
		'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
	const gptBotUa =
		'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.4; +https://openai.com/gptbot)';

	it('skips normal human browser HTML visits so posthog-js owns $pageview without duplication', () => {
		const res = decideTelemetry({
			method: 'GET',
			pathname: '/drops/physical-ai-capital-2026/',
			status: 200,
			userAgent: chromeUa,
			accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
			negotiatedHeader: null,
			selfEvalHeader: null,
		});
		expect(res).toBeNull();
	});

	it('skips 301 redirects to avoid double counting apex/trailing-slash hops', () => {
		const res = decideTelemetry({
			method: 'GET',
			pathname: '/drops/physical-ai-capital-2026',
			status: 301,
			userAgent: gptBotUa,
			accept: '*/*',
			negotiatedHeader: null,
			selfEvalHeader: null,
		});
		expect(res).toBeNull();
	});

	it('captures dataset_download for BOTH humans and AI bots on Drop #01 CSVs', () => {
		const humanCsv = decideTelemetry({
			method: 'GET',
			pathname: '/drops/physical-ai-capital-2026/data/ontario_dual_winners_grants_plus_contracts.csv',
			status: 200,
			userAgent: chromeUa,
			accept: '*/*',
			negotiatedHeader: null,
			selfEvalHeader: null,
		});
		expect(humanCsv?.event).toBe('dataset_download');
		expect(humanCsv?.dropSlug).toBe('physical-ai-capital-2026');
		expect(humanCsv?.datasetFile).toBe('ontario_dual_winners_grants_plus_contracts.csv');
		expect(humanCsv?.client.isBot).toBe(false);

		const botCsv = decideTelemetry({
			method: 'GET',
			pathname: '/drops/physical-ai-capital-2026/data/canada_2025_2026_robotics_sim_ai_contracts.csv',
			status: 200,
			userAgent: gptBotUa,
			accept: '*/*',
			negotiatedHeader: null,
			selfEvalHeader: null,
		});
		expect(botCsv?.event).toBe('dataset_download');
		expect(botCsv?.client.botFamily).toBe('GPTBot');
		expect(botCsv?.client.isBot).toBe(true);
	});

	it('captures dataset_download for Open Scientific Integrity Ledger JSONL, CSV, manifest JSON, and SHA256SUMS.txt', () => {
		const jsonl = decideTelemetry({
			method: 'GET',
			pathname: '/drops/science-integrity-ledger/data/ledger.jsonl',
			status: 200,
			userAgent: gptBotUa,
			accept: '*/*',
			contentType: 'application/x-ndjson; charset=utf-8',
			negotiatedHeader: null,
			selfEvalHeader: null,
		});
		expect(jsonl?.event).toBe('dataset_download');
		expect(jsonl?.surfaceType).toBe('dataset_jsonl');
		expect(jsonl?.dropSlug).toBe('science-integrity-ledger');
		expect(jsonl?.datasetFile).toBe('ledger.jsonl');
		expect(jsonl?.fileExt).toBe('jsonl');

		const checksums = decideTelemetry({
			method: 'GET',
			pathname: '/drops/science-integrity-ledger/SHA256SUMS.txt',
			status: 200,
			userAgent: chromeUa,
			accept: '*/*',
			contentType: 'text/plain; charset=utf-8',
			negotiatedHeader: null,
			selfEvalHeader: null,
		});
		expect(checksums?.event).toBe('dataset_download');
		expect(checksums?.surfaceType).toBe('dataset_checksums');
		expect(checksums?.dropSlug).toBe('science-integrity-ledger');
		expect(checksums?.datasetFile).toBe('sha256sums.txt');
		expect(checksums?.client.isBot).toBe(false);

		const md = decideTelemetry({
			method: 'GET',
			pathname: '/drops/science-integrity-ledger/',
			status: 200,
			userAgent: chromeUa,
			accept: 'text/markdown, text/html;q=0.8',
			contentType: 'text/markdown; charset=utf-8',
			negotiatedHeader: 'markdown',
			selfEvalHeader: null,
		});
		expect(md?.event).toBe('agent_fetch');
		expect(md?.surfaceType).toBe('markdown_negotiated');
	});

	it('captures agent_fetch for Accept: text/markdown negotiation and /llms.txt', () => {
		const negotiated = decideTelemetry({
			method: 'GET',
			pathname: '/research',
			status: 200,
			userAgent: chromeUa,
			accept: 'text/markdown, text/html;q=0.8',
			negotiatedHeader: 'markdown',
			selfEvalHeader: null,
		});
		expect(negotiated?.event).toBe('agent_fetch');
		expect(negotiated?.surfaceType).toBe('markdown_negotiated');
		expect(negotiated?.negotiatedMarkdown).toBe(true);
		expect(negotiated?.acceptMarkdown).toBe(true);

		const llms = decideTelemetry({
			method: 'GET',
			pathname: '/llms.txt',
			status: 200,
			userAgent: chromeUa,
			accept: 'text/html,*/*',
			negotiatedHeader: null,
			selfEvalHeader: null,
		});
		expect(llms?.event).toBe('agent_fetch');
		expect(llms?.surfaceType).toBe('llms_txt');
	});

	it('tags x-self-eval: 1 requests as isSelfTest=true', () => {
		const res = decideTelemetry({
			method: 'GET',
			pathname: '/llms.txt',
			status: 200,
			userAgent: gptBotUa,
			accept: '*/*',
			negotiatedHeader: null,
			selfEvalHeader: '1',
		});
		expect(res?.isSelfTest).toBe(true);
	});

	it('skips Netlify internal markdown negotiation loopback requests', () => {
		const res = decideTelemetry({
			method: 'GET',
			pathname: '/research.md',
			status: 200,
			userAgent: 'Deno/2.3.1',
			accept: '*/*',
			contentType: 'text/markdown; charset=utf-8',
			negotiatedHeader: null,
			internalNegotiationHeader: '1',
			selfEvalHeader: null,
		});
		expect(res).toBeNull();
	});

	it('skips SPA HTML fallback responses on nonexistent dataset URLs', () => {
		const res = decideTelemetry({
			method: 'GET',
			pathname: '/drops/physical-ai-capital-2026/data/does-not-exist.json',
			status: 200,
			userAgent: chromeUa,
			accept: '*/*',
			contentType: 'text/html; charset=UTF-8',
			negotiatedHeader: null,
			selfEvalHeader: null,
		});
		expect(res).toBeNull();
	});

	it('classifies both canonical /writing/:slug and legacy /blog/:slug essay fetches', () => {
		const canonical = decideTelemetry({
			method: 'GET',
			pathname: '/writing/five-years-to-twenty-minutes',
			status: 200,
			userAgent: gptBotUa,
			accept: 'text/html',
			negotiatedHeader: null,
			selfEvalHeader: null,
		});
		expect(canonical?.surfaceType).toBe('blog');

		const legacy = decideTelemetry({
			method: 'GET',
			pathname: '/blog/five-years-to-twenty-minutes',
			status: 200,
			userAgent: gptBotUa,
			accept: 'text/html',
			negotiatedHeader: null,
			selfEvalHeader: null,
		});
		expect(legacy?.surfaceType).toBe('blog');
	});
});

describe('PostHog payload hygiene & fail-open behavior', () => {
	it('never sends $user_agent, $raw_user_agent, or $pageview, and always sets $process_person_profile=false', async () => {
		const decision = decideTelemetry({
			method: 'GET',
			pathname: '/drops/physical-ai-capital-2026/index.md',
			status: 200,
			userAgent: 'Mozilla/5.0 (compatible; GPTBot/1.4; +https://openai.com/gptbot)',
			accept: 'text/markdown',
			negotiatedHeader: null,
			selfEvalHeader: null,
		});
		expect(decision).not.toBeNull();

		const payload = await Effect.runPromise(
			buildPostHogPayload({
				apiKey: 'phc_test_key',
				decision: decision!,
				url: new URL('https://www.danialh.com/drops/physical-ai-capital-2026/index.md'),
				method: 'GET',
				status: 200,
				userAgent: 'Mozilla/5.0 (compatible; GPTBot/1.4; +https://openai.com/gptbot)',
				contentType: 'text/markdown; charset=utf-8',
				contentLength: 18420,
				markdownTokens: 4605,
				country: 'US',
				colo: 'IAD',
				refererDomain: null,
				clientIp: '198.51.100.1',
				now: new Date('2026-12-26T08:00:00.000Z'),
			}),
		);

		expect(payload.event).toBe('agent_fetch');
		expect(payload.distinct_id).toBe('bot:gptbot');
		expect(payload.uuid).toMatch(/^[0-9a-f-]{36}$/i);
		expect(payload.properties.$process_person_profile).toBe(false);
		expect(payload.properties.bot_family).toBe('GPTBot');
		expect(payload.properties.is_self_test).toBe(false);
		expect('$user_agent' in payload.properties).toBe(false);
		expect('$raw_user_agent' in payload.properties).toBe(false);
		expect(JSON.stringify(payload)).not.toContain('198.51.100.1');
	});

	it('uses distinct_id=self_eval when x-self-eval=1 and fails open when PostHog returns 500', async () => {
		const decision = decideTelemetry({
			method: 'GET',
			pathname: '/llms.txt',
			status: 200,
			userAgent: 'Mozilla/5.0 (compatible; GPTBot/1.4; +https://openai.com/gptbot)',
			accept: '*/*',
			negotiatedHeader: null,
			selfEvalHeader: '1',
		})!;

		const captured: PostHogPayload[] = [];
		const okFetch: typeof fetch = async (_input, init) => {
			captured.push(JSON.parse(String(init?.body)) as PostHogPayload);
			return new Response(JSON.stringify({ status: 1 }), { status: 200 });
		};

		await Effect.runPromise(
			emitTelemetry({
				apiKey: 'phc_test_key',
				decision,
				url: new URL('https://www.danialh.com/llms.txt'),
				method: 'GET',
				status: 200,
				userAgent: 'Mozilla/5.0 (compatible; GPTBot/1.4; +https://openai.com/gptbot)',
				contentType: 'text/markdown; charset=utf-8',
				contentLength: 4233,
				markdownTokens: null,
				country: 'CA',
				colo: 'YYZ',
				refererDomain: null,
				clientIp: '203.0.113.5',
				now: new Date('2026-12-26T08:00:00.000Z'),
			}).pipe(Effect.provide(makePostHogClientLayer('https://us.i.posthog.com', okFetch))),
		);
		expect(captured).toHaveLength(1);
		expect(captured[0]?.distinct_id).toBe('self_eval');
		expect(captured[0]?.properties.is_self_test).toBe(true);

		// Fail-open check on PostHog HTTP 500
		const failFetch: typeof fetch = async () => new Response('down', { status: 500 });
		await expect(
			Effect.runPromise(
				emitTelemetry({
					apiKey: 'phc_test_key',
					decision,
					url: new URL('https://www.danialh.com/llms.txt'),
					method: 'GET',
					status: 200,
					userAgent: 'curl/8.7.1',
					contentType: 'text/markdown',
					contentLength: 4233,
					markdownTokens: null,
					country: 'CA',
					colo: 'YYZ',
					refererDomain: null,
					clientIp: '203.0.113.5',
					now: new Date('2026-12-26T08:00:00.000Z'),
				}).pipe(Effect.provide(makePostHogClientLayer('https://us.i.posthog.com', failFetch))),
			),
		).resolves.toBeUndefined();
	});
});
