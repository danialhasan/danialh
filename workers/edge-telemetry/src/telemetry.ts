import * as Context from 'effect/Context';
import * as Data from 'effect/Data';
import * as Duration from 'effect/Duration';
import * as Effect from 'effect/Effect';
import * as Layer from 'effect/Layer';
import type { TelemetryDecision } from './classify';

export class PostHogCaptureError extends Data.TaggedError('PostHogCaptureError')<{
	readonly reason: string;
	readonly status?: number;
}> {}

export interface PostHogPayload {
	readonly api_key: string;
	readonly event: 'agent_fetch' | 'dataset_download';
	readonly distinct_id: string;
	readonly uuid: string;
	readonly timestamp: string;
	readonly properties: Readonly<Record<string, string | number | boolean | null>>;
}

export class PostHogClient extends Context.Tag('danialh/PostHogClient')<
	PostHogClient,
	{
		readonly capture: (payload: PostHogPayload) => Effect.Effect<void, PostHogCaptureError>;
	}
>() {}

export const makePostHogClientLayer = (host: string, fetcher: typeof fetch = fetch) => {
	const endpoint = `${host.replace(/\/+$/, '')}/capture/`;
	return Layer.succeed(PostHogClient, {
		capture: (payload) =>
			Effect.tryPromise({
				try: async () => {
					const res = await fetcher(endpoint, {
						method: 'POST',
						headers: { 'content-type': 'application/json' },
						body: JSON.stringify(payload),
						signal: AbortSignal.timeout(3000),
					});
					if (!res.ok) {
						throw new PostHogCaptureError({
							reason: `PostHog capture HTTP ${res.status}`,
							status: res.status,
						});
					}
				},
				catch: (err) =>
					err instanceof PostHogCaptureError
						? err
						: new PostHogCaptureError({ reason: String(err) }),
			}).pipe(
				Effect.timeoutFail({
					duration: Duration.seconds(3.5),
					onTimeout: () => new PostHogCaptureError({ reason: 'PostHog capture timeout' }),
				}),
			),
	});
};

export const hashAnonId = (
	ip: string,
	dayStamp: string,
): Effect.Effect<string> =>
	Effect.promise(async () => {
		const data = new TextEncoder().encode(`danialh-anon:${dayStamp}:${ip}`);
		const digest = await crypto.subtle.digest('SHA-256', data);
		const hex = Array.from(new Uint8Array(digest))
			.slice(0, 8)
			.map((b) => b.toString(16).padStart(2, '0'))
			.join('');
		return `anon:${hex}`;
	});

export interface BuildPayloadArgs {
	readonly apiKey: string;
	readonly decision: TelemetryDecision;
	readonly url: URL;
	readonly method: string;
	readonly status: number;
	readonly userAgent: string;
	readonly contentType: string | null;
	readonly contentLength: number | null;
	readonly markdownTokens: number | null;
	readonly country: string;
	readonly colo: string;
	readonly refererDomain: string | null;
	readonly clientIp: string;
	readonly now: Date;
}

export const buildPostHogPayload = (
	args: BuildPayloadArgs,
): Effect.Effect<PostHogPayload> =>
	Effect.gen(function* () {
		const timestamp = args.now.toISOString();
		const dayStamp = timestamp.slice(0, 10);

		const distinctId = args.decision.isSelfTest
			? 'self_eval'
			: args.decision.client.isBot
				? `bot:${args.decision.client.botFamily.toLowerCase()}`
				: yield* hashAnonId(args.clientIp, dayStamp);

		// IMPORTANT PostHog hygiene:
		// 1. NEVER send $user_agent or $raw_user_agent (PostHog's bot filter drops crawler strings).
		// 2. ALWAYS set $process_person_profile: false so bots/anonymous fetches never create person profiles.
		// 3. NEVER emit $pageview from edge (keeps browser JS human traffic cleanly separated).
		const properties: Record<string, string | number | boolean | null> = {
			$process_person_profile: false,
			$current_url: `${args.url.origin}${args.url.pathname}`,
			path: args.url.pathname,
			host: args.url.hostname.toLowerCase(),
			method: args.method.toUpperCase(),
			status: args.status,
			surface_type: args.decision.surfaceType,
			client_type: args.decision.client.clientType,
			bot_family: args.decision.client.botFamily,
			bot_ua: args.userAgent.trim().slice(0, 240),
			is_bot: args.decision.client.isBot,
			is_self_test: args.decision.isSelfTest,
			negotiated_markdown: args.decision.negotiatedMarkdown,
			accept_markdown: args.decision.acceptMarkdown,
			content_type: args.contentType ? args.contentType.split(';')[0]?.trim() ?? null : null,
			content_length: args.contentLength,
			markdown_tokens: args.markdownTokens,
			drop_slug: args.decision.dropSlug,
			dataset_file: args.decision.datasetFile,
			file_ext: args.decision.fileExt,
			country: args.country,
			colo: args.colo,
			referer_domain: args.refererDomain,
			source: 'cloudflare_edge_worker',
		};

		return {
			api_key: args.apiKey,
			event: args.decision.event,
			distinct_id: distinctId,
			uuid: crypto.randomUUID(),
			timestamp,
			properties,
		};
	});

export const emitTelemetry = (args: BuildPayloadArgs) =>
	Effect.gen(function* () {
		const client = yield* PostHogClient;
		const payload = yield* buildPostHogPayload(args);
		yield* client.capture(payload);
		return payload;
	}).pipe(
		Effect.catchAll((err) =>
			Effect.sync(() => {
				console.warn(
					JSON.stringify({
						level: 'warn',
						msg: 'edge_telemetry_capture_failed',
						reason: err.reason,
						status: err.status ?? null,
						path: args.url.pathname,
					}),
				);
			}),
		),
	);
