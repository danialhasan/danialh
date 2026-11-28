import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import ResearchLabView from '@/views/ResearchLabView.vue';

const router = createRouter({
	history: createWebHistory(),
	scrollBehavior(to, _from, savedPosition) {
		if (savedPosition) {
			return savedPosition;
		}
		if (to.hash) {
			return {
				el: to.hash,
				behavior: 'smooth',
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
				title: 'Danial Hasan | Applied AI engineering and Open Research Lab',
			},
		},
		{
			path: '/research',
			alias: ['/lab', '/research/'],
			name: 'ResearchLab',
			component: ResearchLabView,
			meta: {
				title: 'Open Research Lab | Danial Hasan',
			},
		},
		{
			path: '/writing',
			alias: ['/writing/'],
			name: 'Writing',
			component: () => import('@/views/WritingView.vue'),
			meta: {
				title: 'Writing | Danial Hasan',
			},
		},
		{
			path: '/speaking',
			alias: ['/speaking/'],
			name: 'Speaking',
			component: () => import('@/views/SpeakingView.vue'),
			meta: {
				title: 'Speaking | Danial Hasan',
			},
		},
		{
			path: '/work',
			alias: ['/work/'],
			name: 'Work',
			component: () => import('@/views/WorkView.vue'),
			meta: {
				title: 'Work with me | Danial Hasan',
			},
		},
		{
			path: '/about',
			alias: ['/about/'],
			name: 'About',
			component: () => import('@/views/AboutView.vue'),
			meta: {
				title: 'About | Danial Hasan',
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

router.afterEach((to) => {
	const pageTitle = to.meta?.title;
	if (typeof pageTitle === 'string') {
		document.title = pageTitle;
	}
});

export default router;
