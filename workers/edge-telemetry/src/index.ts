import * as Effect from 'effect/Effect';
import { decideTelemetry, extractRefererDomain, isIgnoredPath } from './classify';
import { emitTelemetry, makePostHogClientLayer } from './telemetry';

export interface Env {
	readonly POSTHOG_PROJECT_KEY?: string;
	readonly POSTHOG_HOST?: string;
}

function parseIntHeader(value: string | null): number | null {
	if (!value) return null;
	const parsed = Number.parseInt(value, 10);
	return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export default {
	async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
		const url = new URL(request.url);
		const method = request.method.toUpperCase();

		// Fast path: static assets, scanners, internal markdown loopback, and non-GET/HEAD pass directly to origin.
		if (
			(method !== 'GET' && method !== 'HEAD') ||
			request.headers.get('x-md-negotiation-internal') === '1' ||
			isIgnoredPath(url.pathname)
		) {
			return fetch(request);
		}

		// Stream origin response unmodified; NEVER buffer response body.
		const response = await fetch(request);

		const apiKey = (env.POSTHOG_PROJECT_KEY ?? '').trim();
		if (!apiKey) {
			return response;
		}

		const decision = decideTelemetry({
			method,
			pathname: url.pathname,
			status: response.status,
			userAgent: request.headers.get('user-agent') ?? '',
			accept: request.headers.get('accept') ?? '',
			contentType: response.headers.get('content-type'),
			negotiatedHeader: response.headers.get('x-content-negotiated'),
			internalNegotiationHeader: request.headers.get('x-md-negotiation-internal'),
			selfEvalHeader: request.headers.get('x-self-eval'),
		});

		if (!decision) {
			return response;
		}

		const cf = (request as Request & { cf?: { country?: string; colo?: string } }).cf;
		const country = cf?.country ?? request.headers.get('cf-ipcountry') ?? 'UNKNOWN';
		const colo = cf?.colo ?? '';
		const clientIp = request.headers.get('cf-connecting-ip') ?? '0.0.0.0';
		const host = (env.POSTHOG_HOST ?? 'https://us.i.posthog.com').trim();

		const program = emitTelemetry({
			apiKey,
			decision,
			url,
			method,
			status: response.status,
			userAgent: request.headers.get('user-agent') ?? '',
			contentType: response.headers.get('content-type'),
			contentLength: parseIntHeader(response.headers.get('content-length')),
			markdownTokens: parseIntHeader(response.headers.get('x-markdown-tokens')),
			country,
			colo,
			refererDomain: extractRefererDomain(request.headers.get('referer')),
			clientIp,
			now: new Date(),
		}).pipe(Effect.provide(makePostHogClientLayer(host)));

		ctx.waitUntil(Effect.runPromise(program));

		return response;
	},
} satisfies ExportedHandler<Env>;
