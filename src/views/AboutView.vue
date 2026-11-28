<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { PROFILE } from '@/data/profile';
</script>

<template>
	<div>
		<section class="topo-backdrop border-b border-[#e2e5ea] dark:border-[#242936]">
			<div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
				<p
					class="font-mono text-xs font-semibold uppercase tracking-wider text-[#1e3a5f] dark:text-[#93c5fd]"
				>
					About · Toronto
				</p>
				<h1
					class="mt-3 text-3xl font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9] sm:text-4xl"
				>
					I show results, not slides.
				</h1>
				<p class="mt-4 text-base leading-relaxed text-[#475569] dark:text-[#94a3b8]">
					I am an applied AI engineer and independent open-science researcher in Toronto. I build verified AI software and publish reproducible empirical research on real silicon.
				</p>
			</div>
		</section>

		<div class="mx-auto max-w-4xl space-y-12 px-5 pt-12 sm:px-8">
			<section>
				<div
					class="flex items-baseline gap-3 border-b border-[#e2e5ea] pb-3 dark:border-[#242936]"
				>
					<span class="font-mono text-xs font-semibold text-[#64748b] dark:text-[#8b96a9]">
						01
					</span>
					<h2 class="text-xl font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
						The short version
					</h2>
				</div>
				<div
					class="editorial-card mt-5 space-y-4 p-6 text-sm leading-relaxed text-[#334155] dark:text-[#cbd5e1] sm:text-base"
				>
					<p>
						I co-founded
						<a
							:href="PROFILE.links.remedys"
							target="_blank"
							rel="noopener noreferrer"
							class="font-medium text-[#0f172a] underline decoration-slate-300 underline-offset-4 hover:decoration-[#1d4ed8] dark:text-[#f1f5f9] dark:decoration-[#333b4d] dark:hover:decoration-[#60a5fa]"
						>
							Remedys.ai
						</a>
						, an AI product studio. Our work starts with the real engineering or business workflow—finding the bottleneck, selecting the first measurable change, and building it end to end.
					</p>
					<p>
						At Remedys, I lead applied AI and engineering and build
						<a
							:href="PROFILE.links.squad"
							target="_blank"
							rel="noopener noreferrer"
							class="font-medium text-[#0f172a] underline decoration-slate-300 underline-offset-4 hover:decoration-[#1d4ed8] dark:text-[#f1f5f9] dark:decoration-[#333b4d] dark:hover:decoration-[#60a5fa]"
						>
							Squad
						</a>
						, our AI engineering product where people and agents deliver software together with verifiable evidence.
					</p>
					<p>
						In parallel, I maintain four public research repositories under the
						<RouterLink
							to="/research"
							class="font-medium text-[#1d4ed8] hover:underline dark:text-[#60a5fa]"
						>
							AI Science Protocol
						</RouterLink>
						spanning formal verification, GPU inference kernels, mechanistic interpretability, and anti-reward-hacking harnesses.
					</p>
				</div>
			</section>

			<section>
				<div
					class="flex items-baseline gap-3 border-b border-[#e2e5ea] pb-3 dark:border-[#242936]"
				>
					<span class="font-mono text-xs font-semibold text-[#64748b] dark:text-[#8b96a9]">
						02
					</span>
					<h2 class="text-xl font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
						In Toronto
					</h2>
				</div>
				<div
					class="editorial-card mt-5 p-6 text-sm leading-relaxed text-[#334155] dark:text-[#cbd5e1] sm:text-base"
				>
					<p>
						I host workshops, hackathons, and community sessions about practical AI engineering. Every session works with real repositories, working code, and explicit verification methods.
					</p>
				</div>
			</section>

			<section class="editorial-card flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center">
				<div>
					<h2 class="text-lg font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
						Want to collaborate?
					</h2>
					<p class="mt-1 text-sm text-[#475569] dark:text-[#94a3b8]">
						Email me about a project, fractional engineering work, speaking, or open research.
					</p>
				</div>
				<div class="flex shrink-0 gap-2.5">
					<a
						:href="`mailto:${PROFILE.email}`"
						class="rounded-md bg-[#0f172a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1e3a5f] dark:bg-[#f1f5f9] dark:text-[#0b0d11] dark:hover:bg-white"
					>
						Email me
					</a>
					<RouterLink
						to="/research"
						class="rounded-md border border-[#cbd5e1] bg-white px-4 py-2 text-sm font-medium text-[#0f172a] hover:border-slate-400 dark:border-[#333b4d] dark:bg-[#13161d] dark:text-[#f1f5f9] dark:hover:border-[#4b5563]"
					>
						Open Research Lab
					</RouterLink>
				</div>
			</section>
		</div>
	</div>
</template>
