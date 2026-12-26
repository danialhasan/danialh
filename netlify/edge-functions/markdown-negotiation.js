const SITE_ORIGIN = 'https://www.danialh.com';
const LLMS_LINK = `<${SITE_ORIGIN}/llms.txt>; rel="describedby"; type="text/markdown"`;
const FILE_EXTENSION_RE = /\.[a-z0-9]{1,8}$/i;

// Parse an RFC 9110 Accept header and return true ONLY when the client
// explicitly requests text/markdown with positive quality and ranks it
// ahead of (or tied-first before) text/html.
// Browsers (text/html,...,*/*), Googlebot, and default curl (*/*)
// always return false so human rendering and SEO remain untouched.
export function prefersMarkdown(acceptHeader) {
	if (!acceptHeader || !acceptHeader.toLowerCase().includes('text/markdown')) {
		return false;
	}

	let md = { q: 0, pos: Number.POSITIVE_INFINITY };
	let html = { q: 0, pos: Number.POSITIVE_INFINITY };

	const parts = acceptHeader.split(',');
	for (let i = 0; i < parts.length; i++) {
		const raw = parts[i].trim();
		if (!raw) continue;
		const segments = raw.split(';').map((s) => s.trim());
		const mediaType = segments[0].toLowerCase();
		if (mediaType !== 'text/markdown' && mediaType !== 'text/html') continue;

		let q = 1;
		for (let j = 1; j < segments.length; j++) {
			const match = /^q\s*=\s*([0-9.]+)$/i.exec(segments[j]);
			if (match) {
				const parsed = Number.parseFloat(match[1]);
				q = Number.isFinite(parsed) ? Math.max(0, Math.min(1, parsed)) : 0;
				break;
			}
		}

		if (mediaType === 'text/markdown' && q > md.q) {
			md = { q, pos: i };
		} else if (mediaType === 'text/html' && q > html.q) {
			html = { q, pos: i };
		}
	}

	return md.q > 0 && (md.q > html.q || (md.q === html.q && md.pos < html.pos));
}

/**
 * Map a human page pathname to ordered candidate Markdown mirror paths
 * matching scripts/generate-agent-surface.mjs (`routeToMdPath`).
 */
export function candidateMarkdownPaths(pathname) {
	const clean = String(pathname || '/').replace(/^\/+/, '').replace(/\/+$/, '');
	if (!clean) return ['/index.md'];
	return [`/${clean}.md`, `/${clean}/index.md`];
}

export function appendVaryAccept(headers) {
	const existing = headers.get('vary');
	if (!existing) {
		headers.set('vary', 'Accept');
		return;
	}
	const tokens = existing
		.split(',')
		.map((s) => s.trim())
		.filter(Boolean);
	if (!tokens.some((t) => t.toLowerCase() === 'accept')) {
		tokens.push('Accept');
		headers.set('vary', tokens.join(', '));
	}
}

function appendLinkHeader(headers, value) {
	const existing = headers.get('link');
	if (!existing) {
		headers.set('link', value);
		return;
	}
	if (!existing.includes(value)) {
		headers.set('link', `${existing}, ${value}`);
	}
}

function looksLikeHtml(text) {
	return /^\s*(?:<!doctype\b|<html\b)/i.test(text.slice(0, 160));
}

export default async function handler(request, context) {
	const method = request.method.toUpperCase();
	if (method !== 'GET' && method !== 'HEAD') {
		return context.next();
	}

	if (request.headers.get('x-md-negotiation-internal') === '1') {
		return context.next();
	}

	const url = new URL(request.url);
	if (FILE_EXTENSION_RE.test(url.pathname)) {
		return context.next();
	}

	const accept = request.headers.get('accept') || '';
	if (prefersMarkdown(accept)) {
		for (const mdPath of candidateMarkdownPaths(url.pathname)) {
			try {
				const mdUrl = new URL(mdPath, url.origin);
				const mdRes = await fetch(mdUrl.toString(), {
					method: 'GET',
					headers: {
						'x-md-negotiation-internal': '1',
						accept: 'text/markdown, text/plain',
					},
				});
				if (!mdRes.ok) continue;

				const ct = mdRes.headers.get('content-type') || '';
				if (/^text\/html/i.test(ct)) continue;

				const body = await mdRes.text();
				if (!body.trim() || looksLikeHtml(body)) continue;

				const headers = new Headers();
				headers.set('content-type', 'text/markdown; charset=utf-8');
				headers.set('cache-control', 'public, max-age=0, must-revalidate');
				headers.set('content-location', mdPath);
				headers.set('x-content-negotiated', 'markdown');
				headers.set('x-markdown-tokens', String(Math.ceil(body.length / 4)));
				headers.set('x-robots-tag', 'index, follow');
				headers.set('x-content-type-options', 'nosniff');
				appendVaryAccept(headers);
				appendLinkHeader(headers, LLMS_LINK);
				appendLinkHeader(headers, `<${SITE_ORIGIN}${mdPath}>; rel="alternate"; type="text/markdown"`);

				return new Response(method === 'HEAD' ? null : body, {
					status: 200,
					headers,
				});
			} catch {
				// Fall through cleanly to normal HTML response on any unexpected fetch error
			}
		}
	}

	const response = await context.next();
	const resContentType = response.headers.get('content-type') || '';
	if (!/^text\/html/i.test(resContentType)) {
		return response;
	}

	const headers = new Headers(response.headers);
	appendVaryAccept(headers);
	appendLinkHeader(headers, LLMS_LINK);
	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers,
	});
}

export const config = {
	path: '/*',
	excludedPath: '/assets/*',
};
