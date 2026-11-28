<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { PROFILE } from '@/data/profile';
</script>

<template>
	<footer
		class="mt-20 border-t border-[#e2e5ea] bg-[#fafaf8] dark:border-[#242936] dark:bg-[#0b0d11]"
	>
		<div
			class="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between"
		>
			<div>
				<p class="text-sm font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
					Danial Hasan
					<span class="mx-2 font-normal text-slate-300 dark:text-[#333b4d]">/</span>
					<span class="font-mono text-xs font-normal text-[#64748b] dark:text-[#8b96a9]">
						Models are the engine. Verification is the science.
					</span>
				</p>
				<p class="mt-1 font-mono text-xs text-[#64748b] dark:text-[#8b96a9]">
					© 2026 Danial Hasan · {{ PROFILE.location }}
				</p>
			</div>

			<nav
				class="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#475569] dark:text-[#94a3b8]"
				aria-label="Footer navigation"
			>
				<RouterLink to="/" class="hover:text-[#0f172a] dark:hover:text-white">Home</RouterLink>
				<RouterLink to="/research" class="hover:text-[#0f172a] dark:hover:text-white">
					Research Lab
				</RouterLink>
				<RouterLink to="/writing" class="hover:text-[#0f172a] dark:hover:text-white">Writing</RouterLink>
				<RouterLink to="/speaking" class="hover:text-[#0f172a] dark:hover:text-white">
					Speaking
				</RouterLink>
				<RouterLink to="/work" class="hover:text-[#0f172a] dark:hover:text-white">
					Work with me
				</RouterLink>
				<RouterLink to="/about" class="hover:text-[#0f172a] dark:hover:text-white">About</RouterLink>
				<span class="hidden text-slate-300 dark:text-[#333b4d] sm:inline">|</span>
				<a
					:href="PROFILE.links.remedys"
					target="_blank"
					rel="noopener noreferrer"
					class="hover:text-[#0f172a] dark:hover:text-white"
				>
					Remedys.ai ↗
				</a>
				<a
					:href="PROFILE.links.squad"
					target="_blank"
					rel="noopener noreferrer"
					class="hover:text-[#0f172a] dark:hover:text-white"
				>
					Squad ↗
				</a>
				<a
					:href="PROFILE.links.github"
					target="_blank"
					rel="noopener noreferrer"
					class="hover:text-[#0f172a] dark:hover:text-white"
				>
					GitHub ↗
				</a>
				<a :href="`mailto:${PROFILE.email}`" class="hover:text-[#0f172a] dark:hover:text-white">
					{{ PROFILE.email }}
				</a>
			</nav>
		</div>
	</footer>
</template>
