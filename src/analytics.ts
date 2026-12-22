type PostHogClient = typeof import('posthog-js').default;

let clientPromise: Promise<PostHogClient | null> | null = null;

function isProductionHost(): boolean {
	if (typeof window === 'undefined') return false;
	const host = window.location.hostname;
	return host === 'danialh.com' || host === 'www.danialh.com';
}

export function initAnalytics(): Promise<PostHogClient | null> {
	if (clientPromise) return clientPromise;
	if (!isProductionHost()) {
		clientPromise = Promise.resolve(null);
		return clientPromise;
	}
	const key = import.meta.env.VITE_POSTHOG_KEY;
	if (!key || typeof key !== 'string' || !key.trim()) {
		clientPromise = Promise.resolve(null);
		return clientPromise;
	}
	const host =
		(typeof import.meta.env.VITE_POSTHOG_HOST === 'string' &&
			import.meta.env.VITE_POSTHOG_HOST.trim()) ||
		'https://us.i.posthog.com';

	clientPromise = import('posthog-js')
		.then((mod) => {
			const posthog = mod.default;
			posthog.init(key.trim(), {
				api_host: host,
				person_profiles: 'identified_only',
				capture_pageview: false,
				capture_pageleave: true,
				autocapture: true,
			});
			return posthog;
		})
		.catch(() => null);
	return clientPromise;
}

export function capturePageview(fullUrl?: string): void {
	const url = fullUrl ?? (typeof window !== 'undefined' ? window.location.href : undefined);
	if (!url) return;
	void initAnalytics().then((posthog) => {
		posthog?.capture('$pageview', { $current_url: url });
	});
}
