export type ClientType =
	| 'ai_bot'
	| 'search_bot'
	| 'crawler'
	| 'cli_agent'
	| 'browser'
	| 'unknown';

export type SurfaceType =
	| 'dataset_csv'
	| 'dataset_json'
	| 'dataset_jsonl'
	| 'dataset_checksums'
	| 'llms_txt'
	| 'markdown_mirror'
	| 'markdown_negotiated'
	| 'sitemap'
	| 'robots'
	| 'drop_page'
	| 'stack_guide'
	| 'blog'
	| 'page';

export interface ClientClassification {
	readonly clientType: ClientType;
	readonly botFamily: string;
	readonly isBot: boolean;
}

export interface TelemetryDecision {
	readonly event: 'agent_fetch' | 'dataset_download';
	readonly surfaceType: SurfaceType;
	readonly client: ClientClassification;
	readonly dropSlug: string | null;
	readonly datasetFile: string | null;
	readonly fileExt: string | null;
	readonly negotiatedMarkdown: boolean;
	readonly acceptMarkdown: boolean;
	readonly isSelfTest: boolean;
}

const STATIC_PREFIXES = ['/assets/', '/fonts/', '/media/', '/cdn-cgi/'] as const;

const STATIC_EXACT = new Set([
	'/favicon.ico',
	'/platinum.svg',
	'/mark.svg',
	'/manifest.webmanifest',
]);

const STATIC_EXT_RE =
	/\.(?:js|mjs|cjs|css|map|png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|otf|eot|mp4|webm|mov|mp3|wav)$/i;

const SCANNER_PATH_RE =
	/(?:^\/(?:wp-admin|wp-content|wp-includes|wp-login\.php|xmlrpc\.php|\.env|\.git|phpmyadmin|cgi-bin|k\.php)\b|\.(?:php|asp|aspx|jsp|cgi|sql|bak)$)/i;

const AI_BOT_RULES: ReadonlyArray<readonly [RegExp, string]> = [
	[/OAI-SearchBot/i, 'OAI-SearchBot'],
	[/ChatGPT-User/i, 'ChatGPT-User'],
	[/GPTBot/i, 'GPTBot'],
	[/Claude-SearchBot/i, 'Claude-SearchBot'],
	[/Claude-User/i, 'Claude-User'],
	[/ClaudeBot|Claude-Web|Anthropic/i, 'ClaudeBot'],
	[/Perplexity-User/i, 'Perplexity-User'],
	[/PerplexityBot/i, 'PerplexityBot'],
	[/Google-Extended/i, 'Google-Extended'],
	[/Applebot-Extended/i, 'Applebot-Extended'],
	[/Meta-ExternalAgent|Meta-ExternalFetcher/i, 'Meta-ExternalAgent'],
	[/Amazonbot/i, 'Amazonbot'],
	[/Bytespider/i, 'Bytespider'],
	[/ElevenlabsCrawler/i, 'ElevenlabsCrawler'],
	[/CCBot/i, 'CCBot'],
	[/cohere-ai/i, 'Cohere'],
	[/YouBot/i, 'YouBot'],
	[/MistralAI-User/i, 'MistralAI-User'],
	[/DuckAssistBot/i, 'DuckAssistBot'],
];

const SEARCH_BOT_RULES: ReadonlyArray<readonly [RegExp, string]> = [
	[/Googlebot/i, 'Googlebot'],
	[/Bingbot/i, 'Bingbot'],
	[/Applebot/i, 'Applebot'],
	[/DuckDuckBot/i, 'DuckDuckBot'],
	[/YandexBot/i, 'YandexBot'],
	[/Baiduspider/i, 'Baiduspider'],
];

const CRAWLER_RULES: ReadonlyArray<readonly [RegExp, string]> = [
	[/AhrefsBot/i, 'AhrefsBot'],
	[/SemrushBot/i, 'SemrushBot'],
	[/DataForSeoBot/i, 'DataForSeoBot'],
	[/MirendilBot/i, 'MirendilBot'],
	[/ShapBot/i, 'ShapBot'],
	[/tphotobot/i, 'tphotobot'],
	[/SellsForBot/i, 'SellsForBot'],
	[/InternetMeasurement/i, 'InternetMeasurement'],
	[/Twitterbot/i, 'Twitterbot'],
	[/LinkedInBot/i, 'LinkedInBot'],
	[/Slackbot/i, 'Slackbot'],
	[/Discordbot/i, 'Discordbot'],
	[/facebookexternalhit/i, 'FacebookBot'],
];

const CLI_AGENT_RULES: ReadonlyArray<readonly [RegExp, string]> = [
	[/^curl\//i, 'curl'],
	[/^Wget\//i, 'wget'],
	[/python-requests|python-httpx|aiohttp|Python-urllib/i, 'python'],
	[/^node(?:\b|\/)|undici/i, 'node'],
	[/^Go-http-client/i, 'go-http'],
	[/^Deno\//i, 'deno'],
	[/^Bun\//i, 'bun'],
	[/^axios\//i, 'axios'],
	[/^libwww-perl|HTTPie/i, 'cli'],
];

export function isIgnoredPath(pathname: string): boolean {
	if (STATIC_EXACT.has(pathname)) return true;
	for (const prefix of STATIC_PREFIXES) {
		if (pathname.startsWith(prefix)) return true;
	}
	if (STATIC_EXT_RE.test(pathname)) return true;
	if (SCANNER_PATH_RE.test(pathname)) return true;
	return false;
}

export function classifyClient(userAgent: string): ClientClassification {
	const ua = userAgent.trim();
	if (!ua) {
		return { clientType: 'unknown', botFamily: 'empty_ua', isBot: true };
	}

	for (const [re, family] of AI_BOT_RULES) {
		if (re.test(ua)) return { clientType: 'ai_bot', botFamily: family, isBot: true };
	}
	for (const [re, family] of SEARCH_BOT_RULES) {
		if (re.test(ua)) return { clientType: 'search_bot', botFamily: family, isBot: true };
	}
	for (const [re, family] of CRAWLER_RULES) {
		if (re.test(ua)) return { clientType: 'crawler', botFamily: family, isBot: true };
	}
	for (const [re, family] of CLI_AGENT_RULES) {
		if (re.test(ua)) return { clientType: 'cli_agent', botFamily: family, isBot: true };
	}
	if (/\b(?:bot|crawler|spider|scraper|headless|lighthouse)\b/i.test(ua)) {
		return { clientType: 'crawler', botFamily: 'other_bot', isBot: true };
	}
	if (/Mozilla\/5\.0/i.test(ua) && /(?:Chrome|Safari|Firefox|Edg)\//i.test(ua)) {
		return { clientType: 'browser', botFamily: 'browser', isBot: false };
	}
	return { clientType: 'unknown', botFamily: 'other_client', isBot: true };
}

export function parseDatasetPath(pathname: string): {
	readonly isDataset: boolean;
	readonly dropSlug: string | null;
	readonly datasetFile: string | null;
	readonly fileExt: string | null;
} {
	const dropMatch = /^\/drops\/([^/]+)\/data\/([^/]+)\.(csv|json|jsonl|ndjson)$/i.exec(pathname);
	if (dropMatch) {
		return {
			isDataset: true,
			dropSlug: dropMatch[1] ?? null,
			datasetFile: `${dropMatch[2]}.${dropMatch[3]}`.toLowerCase(),
			fileExt: (dropMatch[3] ?? '').toLowerCase(),
		};
	}
	const dropChecksumsMatch = /^\/drops\/([^/]+)\/(?:data\/)?(SHA256SUMS\.txt)$/i.exec(pathname);
	if (dropChecksumsMatch) {
		return {
			isDataset: true,
			dropSlug: dropChecksumsMatch[1] ?? null,
			datasetFile: (dropChecksumsMatch[2] ?? 'sha256sums.txt').toLowerCase(),
			fileExt: 'txt',
		};
	}
	const researchMatch = /^\/research\/([^/]+)\.(csv|json|jsonl|ndjson)$/i.exec(pathname);
	if (researchMatch) {
		return {
			isDataset: true,
			dropSlug: null,
			datasetFile: `${researchMatch[1]}.${researchMatch[2]}`.toLowerCase(),
			fileExt: (researchMatch[2] ?? '').toLowerCase(),
		};
	}
	if (/\.(?:csv|jsonl|ndjson)$/i.test(pathname)) {
		const parts = pathname.split('/');
		const ext = (pathname.split('.').pop() ?? 'csv').toLowerCase();
		return {
			isDataset: true,
			dropSlug: null,
			datasetFile: (parts[parts.length - 1] ?? pathname).toLowerCase(),
			fileExt: ext,
		};
	}
	return { isDataset: false, dropSlug: null, datasetFile: null, fileExt: null };
}

export function classifySurface(
	pathname: string,
	negotiatedMarkdown: boolean,
	dataset: ReturnType<typeof parseDatasetPath>,
): SurfaceType {
	if (dataset.isDataset) {
		if (dataset.fileExt === 'txt') return 'dataset_checksums';
		if (dataset.fileExt === 'jsonl' || dataset.fileExt === 'ndjson') return 'dataset_jsonl';
		return dataset.fileExt === 'json' ? 'dataset_json' : 'dataset_csv';
	}
	if (pathname === '/llms.txt' || pathname === '/llms-full.txt') return 'llms_txt';
	if (/\.md$/i.test(pathname)) return 'markdown_mirror';
	if (negotiatedMarkdown) return 'markdown_negotiated';
	if (pathname === '/sitemap.xml') return 'sitemap';
	if (pathname === '/robots.txt') return 'robots';
	if (pathname.startsWith('/drops/')) return 'drop_page';
	if (pathname.startsWith('/stack-2027')) return 'stack_guide';
	if (pathname.startsWith('/writing/') || pathname.startsWith('/blog/')) return 'blog';
	return 'page';
}

export interface ClassifyInput {
	readonly method: string;
	readonly pathname: string;
	readonly status: number;
	readonly userAgent: string;
	readonly accept: string;
	readonly contentType?: string | null;
	readonly negotiatedHeader: string | null;
	readonly internalNegotiationHeader?: string | null;
	readonly selfEvalHeader: string | null;
}

export function decideTelemetry(input: ClassifyInput): TelemetryDecision | null {
	const method = input.method.toUpperCase();
	if (method !== 'GET' && method !== 'HEAD') return null;

	// Skip internal Netlify markdown-negotiation loopback subrequests so negotiated fetches never double-count.
	if (input.internalNegotiationHeader === '1') return null;

	// Skip redirects (301/302/307/308) to avoid double-counting apex->www or trailing-slash hops.
	if (input.status >= 300 && input.status < 400 && input.status !== 304) return null;

	if (isIgnoredPath(input.pathname)) return null;

	const isSelfTest = input.selfEvalHeader === '1';
	const negotiatedMarkdown = (input.negotiatedHeader ?? '').toLowerCase() === 'markdown';
	const acceptMarkdown = input.accept.toLowerCase().includes('text/markdown');
	const client = classifyClient(input.userAgent);
	const dataset = parseDatasetPath(input.pathname);
	const surfaceType = classifySurface(input.pathname, negotiatedMarkdown, dataset);

	// 1. Always capture real dataset downloads (CSV/JSON) for BOTH humans and bots (raw downloads never run JS PostHog).
	// Ignore 4xx/5xx or SPA HTML fallback responses for nonexistent dataset URLs.
	if (dataset.isDataset) {
		const isHtmlFallback = (input.contentType ?? '').toLowerCase().includes('text/html');
		if (input.status >= 400 || isHtmlFallback) return null;
		return {
			event: 'dataset_download',
			surfaceType,
			client,
			dropSlug: dataset.dropSlug,
			datasetFile: dataset.datasetFile,
			fileExt: dataset.fileExt,
			negotiatedMarkdown,
			acceptMarkdown,
			isSelfTest,
		};
	}

	// 2. Always capture explicit agent-surface reads (/llms.txt, /llms-full.txt, *.md, Accept: text/markdown) even from browsers.
	const isExplicitAgentSurface =
		surfaceType === 'llms_txt' ||
		surfaceType === 'markdown_mirror' ||
		surfaceType === 'markdown_negotiated' ||
		acceptMarkdown;

	if (isExplicitAgentSurface) {
		return {
			event: 'agent_fetch',
			surfaceType,
			client,
			dropSlug: null,
			datasetFile: null,
			fileExt: null,
			negotiatedMarkdown,
			acceptMarkdown,
			isSelfTest,
		};
	}

	// 3. Capture all AI bots, search crawlers, and CLI/programmatic agents on HTML pages, sitemap, and robots.txt.
	// Skip normal human browser HTML pageviews (already captured by posthog-js $pageview).
	if (client.isBot || isSelfTest) {
		return {
			event: 'agent_fetch',
			surfaceType,
			client,
			dropSlug: null,
			datasetFile: null,
			fileExt: null,
			negotiatedMarkdown,
			acceptMarkdown,
			isSelfTest,
		};
	}

	return null;
}

export function extractRefererDomain(referer: string | null): string | null {
	if (!referer) return null;
	try {
		return new URL(referer).hostname.toLowerCase();
	} catch {
		return null;
	}
}
