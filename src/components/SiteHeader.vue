<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { RESEARCH_STREAM } from '@/data/research-stream';
import { PROFILE } from '@/data/profile';
import { useTheme } from '@/composables/useTheme';

const route = useRoute();
const mobileOpen = ref(false);
const { themeMode, isDark, modeLabel, cycleTheme } = useTheme();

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
		class="sticky top-0 z-40 border-b border-[#e2e5ea] bg-[#fafaf8]/95 backdrop-blur-sm dark:border-[#242936] dark:bg-[#0b0d11]/95"
	>
		<div
			class="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8"
		>
			<RouterLink
				to="/"
				class="group inline-flex items-baseline gap-0.5 text-base font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9]"
			>
				<span>danialh</span>
				<span
					class="font-mono text-sm font-normal text-[#64748b] group-hover:text-[#1d4ed8] dark:text-[#8b96a9] dark:group-hover:text-[#60a5fa]"
				>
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
							? 'bg-[#0f172a] text-white dark:bg-[#f1f5f9] dark:text-[#0b0d11]'
							: 'text-[#334155] hover:bg-slate-200/60 hover:text-[#0f172a] dark:text-[#cbd5e1] dark:hover:bg-[#181c25] dark:hover:text-white'
					"
				>
					<span>{{ item.label }}</span>
					<span
						v-if="item.badge"
						class="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] leading-none"
						:class="
							isActive(item.to)
								? 'bg-white/15 text-emerald-300 dark:bg-[#0b0d11]/12 dark:text-emerald-800'
								: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-500/30'
						"
					>
						<span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
						{{ item.badge }}
					</span>
				</RouterLink>

				<!-- Minimal Theme Switcher (Auto / Light / Dark) -->
				<button
					type="button"
					class="ml-2 inline-flex items-center gap-1.5 rounded-md border border-[#e2e5ea] bg-white px-2.5 py-1.5 font-mono text-xs font-medium text-[#334155] transition-colors hover:border-slate-300 hover:text-[#0f172a] dark:border-[#242936] dark:bg-[#13161d] dark:text-[#cbd5e1] dark:hover:border-[#363e52] dark:hover:text-white"
					:aria-label="`Theme: ${modeLabel} (${isDark ? 'dark' : 'light'} active). Click to switch.`"
					:title="`Theme: ${modeLabel} (click to switch between Auto, Dark, and Light)`"
					@click="cycleTheme"
				>
					<!-- System / Auto icon -->
					<svg
						v-if="themeMode === 'system'"
						class="h-3.5 w-3.5 text-[#64748b] dark:text-[#94a3b8]"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<rect x="2" y="3" width="20" height="14" rx="2" />
						<path d="M8 21h8" />
						<path d="M12 17v4" />
					</svg>
					<!-- Moon icon -->
					<svg
						v-else-if="themeMode === 'dark'"
						class="h-3.5 w-3.5 text-[#60a5fa]"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
					</svg>
					<!-- Sun icon -->
					<svg
						v-else
						class="h-3.5 w-3.5 text-amber-600"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="4" />
						<path d="M12 2v2" />
						<path d="M12 20v2" />
						<path d="m4.93 4.93 1.41 1.41" />
						<path d="m17.66 17.66 1.41 1.41" />
						<path d="M2 12h2" />
						<path d="M20 12h2" />
						<path d="m6.34 17.66-1.41 1.41" />
						<path d="m19.07 4.93-1.41 1.41" />
					</svg>
					<span>{{ modeLabel }}</span>
				</button>

				<a
					:href="PROFILE.links.github"
					target="_blank"
					rel="noopener noreferrer"
					class="ml-1 inline-flex items-center gap-1 rounded-md border border-[#e2e5ea] bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#334155] transition-colors hover:border-slate-300 hover:text-[#0f172a] dark:border-[#242936] dark:bg-[#13161d] dark:text-[#cbd5e1] dark:hover:border-[#363e52] dark:hover:text-white"
				>
					<span>GitHub</span>
					<span aria-hidden="true">↗</span>
				</a>
			</nav>

			<!-- Mobile controls -->
			<div class="flex items-center gap-2 md:hidden">
				<button
					type="button"
					class="inline-flex items-center gap-1 rounded-md border border-[#e2e5ea] bg-white px-2.5 py-1.5 font-mono text-xs font-medium text-[#334155] dark:border-[#242936] dark:bg-[#13161d] dark:text-[#cbd5e1]"
					:aria-label="`Theme: ${modeLabel}. Click to switch.`"
					@click="cycleTheme"
				>
					<span>{{ modeLabel }}</span>
				</button>
				<button
					type="button"
					class="inline-flex items-center rounded-md border border-[#e2e5ea] bg-white px-2.5 py-1.5 text-xs font-medium text-[#334155] dark:border-[#242936] dark:bg-[#13161d] dark:text-[#cbd5e1]"
					:aria-expanded="mobileOpen"
					aria-label="Toggle navigation"
					@click="mobileOpen = !mobileOpen"
				>
					{{ mobileOpen ? 'Close' : 'Menu' }}
				</button>
			</div>
		</div>

		<!-- Mobile drawer -->
		<div
			v-if="mobileOpen"
			class="border-t border-[#e2e5ea] bg-white px-5 py-3 dark:border-[#242936] dark:bg-[#13161d] md:hidden"
		>
			<div class="flex flex-col gap-1">
				<RouterLink
					v-for="item in navLinks"
					:key="item.to"
					:to="item.to"
					class="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium"
					:class="
						isActive(item.to)
							? 'bg-[#0f172a] text-white dark:bg-[#f1f5f9] dark:text-[#0b0d11]'
							: 'text-[#334155] hover:bg-slate-100 dark:text-[#cbd5e1] dark:hover:bg-[#181c25]'
					"
					@click="mobileOpen = false"
				>
					<span>{{ item.label }}</span>
					<span
						v-if="item.badge"
						class="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[11px] text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
					>
						{{ item.badge }} live
					</span>
				</RouterLink>
				<a
					:href="PROFILE.links.github"
					target="_blank"
					rel="noopener noreferrer"
					class="mt-1 rounded-md border border-[#e2e5ea] px-3 py-2 font-mono text-xs text-[#334155] dark:border-[#242936] dark:text-[#cbd5e1]"
				>
					GitHub (danialhasan) ↗
				</a>
			</div>
		</div>
	</header>
</template>
