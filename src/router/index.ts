import { createRouter, createWebHistory } from 'vue-router';
import { selectLook } from '@/composables/useTheme';
import { capturePageview } from '@/analytics';
import HomeView from '@/views/HomeView.vue';
import ResearchLabView from '@/views/ResearchLabView.vue';

const router = createRouter({
	history: createWebHistory(),
	scrollBehavior(to, _from, savedPosition) {
		if (savedPosition) {
			return savedPosition;
		}
		if (to.path === _from.path && !to.hash && _from.hash && to.name === 'ResearchLab') return false;
		if (to.hash) {
			return {
				el: to.hash,
				behavior: 'instant',
			};
		}
		return { top: 0 };
	},
	routes: [
		{
			path: '/',
			name: 'Home',
			component: HomeView,
			meta: {
				title: 'Danial Hasan | Applied AI Engineering and Open Research Lab',
				description:
					'Danial Hasan is a Toronto-based applied AI engineer and independent open-science researcher working on inference engineering, agentic systems, formal verification (TLA+/fasttlc), and evaluations.',
				canonicalPath: '/',
			},
		},
		{
			path: '/research',
			alias: ['/lab', '/research/'],
			name: 'ResearchLab',
			component: ResearchLabView,
			meta: {
				title: 'Open Research Lab | Danial Hasan',
				description:
					'Public empirical AI research on real silicon by Danial Hasan: formal verification (fasttlc), GPU inference kernels, mechanistic interpretability, and anti-reward-hacking harnesses.',
				canonicalPath: '/research',
			},
		},
		{
			path: '/writing',
			alias: ['/writing/', '/blog', '/blog/'],
			name: 'Writing',
			component: () => import('@/views/WritingView.vue'),
			meta: {
				title: 'Writing | Danial Hasan',
				description:
					'Essays, open data drops, and plain-English field notes by Danial Hasan on inference engineering, physical AI, formal verification, agentic workflows, and building in Toronto.',
				canonicalPath: '/writing',
			},
		},
		{
			path: '/writing/:slug',
			alias: ['/blog/:slug'],
			name: 'WritingPost',
			component: () => import('@/views/BlogPostView.vue'),
			meta: {
				title: 'Writing | Danial Hasan',
				description: 'Plain-English essays and technical field logs by Danial Hasan.',
			},
		},
		{
			path: '/speaking',
			alias: ['/speaking/'],
			name: 'Speaking',
			component: () => import('@/views/SpeakingView.vue'),
			meta: {
				title: 'Speaking & Workshops | Danial Hasan',
				description:
					'Talks and hands-on workshops led by Danial Hasan in Toronto on AI agents, context engineering, inference optimization, and production verification harnesses.',
				canonicalPath: '/speaking',
			},
		},
		{
			path: '/work',
			alias: ['/work/'],
			name: 'Work',
			component: () => import('@/views/WorkView.vue'),
			meta: {
				title: 'Work with me | Danial Hasan',
				description:
					'Applied AI platform strategy, MCP context architecture, evaluation harnesses, and verified agent delivery workflows with Danial Hasan.',
				canonicalPath: '/work',
			},
		},
		{
			path: '/about',
			alias: ['/about/'],
			name: 'About',
			component: () => import('@/views/AboutView.vue'),
			meta: {
				title: 'About | Danial Hasan',
				description:
					'About Danial Hasan, Toronto-based applied AI engineer at Appear, advisor through HasanLabs, independent open-science researcher, and organizer of Toronto AI and robotics events.',
				canonicalPath: '/about',
			},
		},
		{
			path: '/:pathMatch(.*)*',
			name: 'NotFound',
			component: () => import('@/views/PageNotFound.vue'),
			meta: {
				title: 'Page not found | Danial Hasan',
			},
		},
	],
});

const SITE_ORIGIN = 'https://www.danialh.com';

router.afterEach((to, _from, failure) => {
	if (failure) return;
	selectLook(to.query.look);
	const pageTitle = to.meta?.title;
	if (typeof pageTitle === 'string') {
		document.title = pageTitle;
	}
	const pageDesc = to.meta?.description;
	if (typeof pageDesc === 'string') {
		const metaDesc = document.querySelector('meta[name="description"]');
		if (metaDesc) metaDesc.setAttribute('content', pageDesc);
		const ogDesc = document.querySelector('meta[property="og:description"]');
		if (ogDesc) ogDesc.setAttribute('content', pageDesc);
	}
	const canonicalPath = to.meta?.canonicalPath;
	if (typeof canonicalPath === 'string') {
		const fullUrl = `${SITE_ORIGIN}${canonicalPath}`;
		const canonical = document.querySelector('link[rel="canonical"]');
		if (canonical) canonical.setAttribute('href', fullUrl);
		const ogUrl = document.querySelector('meta[property="og:url"]');
		if (ogUrl) ogUrl.setAttribute('content', fullUrl);
	}
	capturePageview(new URL(to.fullPath, window.location.origin).href);
});

export default router;
