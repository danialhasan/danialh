<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { RESEARCH_STREAM } from '@/data/research-stream';
import { PROFILE } from '@/data/profile';

const route = useRoute();
const mobileOpen = ref(false);

const navLinks = [
	{ label: 'Research Lab', to: '/research', badge: String(RESEARCH_STREAM.length) },
	{ label: 'Writing', to: '/writing' },
	{ label: 'Speaking', to: '/speaking' },
	{ label: 'Work with me', to: '/work' },
	{ label: 'About', to: '/about' },
];

const isActive = (path: string) => {
	if (path === '/research') {
		return route.path === '/research' || route.path === '/lab';
	}
	return route.path === path;
};
</script>

<template>
	<header
		class="sticky top-0 z-40 border-b border-[#e2e5ea] bg-[#fafaf8]/95 backdrop-blur-sm"
	>
		<div
			class="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8"
		>
			<RouterLink
				to="/"
				class="group inline-flex items-baseline gap-0.5 text-base font-semibold tracking-tight text-[#0f172a]"
			>
				<span>danialh</span>
				<span class="font-mono text-sm font-normal text-[#64748b] group-hover:text-[#1d4ed8]">
					.com
				</span>
			</RouterLink>

			<!-- Desktop navigation -->
			<nav class="hidden items-center gap-1 md:flex" aria-label="Main navigation">
				<RouterLink
					v-for="item in navLinks"
					:key="item.to"
					:to="item.to"
					class="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors"
					:class="
						isActive(item.to)
							? 'bg-[#0f172a] text-white'
							: 'text-[#334155] hover:bg-slate-200/60 hover:text-[#0f172a]'
					"
				>
					<span>{{ item.label }}</span>
					<span
						v-if="item.badge"
						class="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] leading-none"
						:class="
							isActive(item.to)
								? 'bg-white/15 text-emerald-300'
								: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20'
						"
					>
						<span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
						{{ item.badge }}
					</span>
				</RouterLink>

				<a
					:href="PROFILE.links.github"
					target="_blank"
					rel="noopener noreferrer"
					class="ml-2 inline-flex items-center gap-1 rounded-md border border-[#e2e5ea] bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#334155] transition-colors hover:border-slate-300 hover:text-[#0f172a]"
				>
					<span>GitHub</span>
					<span aria-hidden="true">↗</span>
				</a>
			</nav>

			<!-- Mobile menu button -->
			<button
				type="button"
				class="inline-flex items-center rounded-md border border-[#e2e5ea] bg-white px-2.5 py-1.5 text-xs font-medium text-[#334155] md:hidden"
				:aria-expanded="mobileOpen"
				aria-label="Toggle navigation"
				@click="mobileOpen = !mobileOpen"
			>
				{{ mobileOpen ? 'Close' : 'Menu' }}
			</button>
		</div>

		<!-- Mobile drawer -->
		<div
			v-if="mobileOpen"
			class="border-t border-[#e2e5ea] bg-white px-5 py-3 md:hidden"
		>
			<div class="flex flex-col gap-1">
				<RouterLink
					v-for="item in navLinks"
					:key="item.to"
					:to="item.to"
					class="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium"
					:class="
						isActive(item.to)
							? 'bg-[#0f172a] text-white'
							: 'text-[#334155] hover:bg-slate-100'
					"
					@click="mobileOpen = false"
				>
					<span>{{ item.label }}</span>
					<span
						v-if="item.badge"
						class="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[11px] text-emerald-700"
					>
						{{ item.badge }} live
					</span>
				</RouterLink>
				<a
					:href="PROFILE.links.github"
					target="_blank"
					rel="noopener noreferrer"
					class="mt-1 rounded-md border border-[#e2e5ea] px-3 py-2 font-mono text-xs text-[#334155]"
				>
					GitHub (danialhasan) ↗
				</a>
			</div>
		</div>
	</header>
</template>
