<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import {
	AI_SCIENCE_PROTOCOL_PILLARS,
	RESEARCH_STREAM,
} from '@/data/research-stream';
import { PROFILE, PROOF_ITEMS, WHAT_I_DO } from '@/data/profile';
import VerdictBadge from '@/components/VerdictBadge.vue';

const falsifiedCount = computed(
	() => RESEARCH_STREAM.filter((r) => r.verdict === 'FALSIFIED').length
);
</script>

<template>
	<div>
		<!-- Hero -->
		<section class="topo-backdrop border-b border-[#e2e5ea] dark:border-[#242936]">
			<div class="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
				<div class="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
					<!-- Left Column -->
					<div class="lg:col-span-7">
						<h1
							class="text-4xl font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
						>
							{{ PROFILE.name }}
						</h1>

						<p
							class="mt-4 text-xl font-medium leading-snug tracking-tight text-[#1e293b] dark:text-[#e2e8f0] sm:text-2xl"
						>
							{{ PROFILE.headline }}
						</p>

						<p class="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] dark:text-[#94a3b8]">
							{{ PROFILE.subheadline }}
						</p>

						<div
							class="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs text-[#64748b] dark:text-[#8b96a9]"
						>
							<template v-for="(role, idx) in PROFILE.roles" :key="role">
								<span>{{ role }}</span>
								<span
									v-if="idx < PROFILE.roles.length - 1"
									class="text-slate-300 dark:text-[#333b4d]"
								>
									·
								</span>
							</template>
						</div>

						<div class="mt-7 flex flex-wrap items-center gap-2.5">
							<RouterLink
								to="/research"
								class="inline-flex items-center gap-2 rounded-md bg-[#0f172a] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a5f] dark:bg-[#f1f5f9] dark:text-[#0b0d11] dark:hover:bg-white"
							>
								<span>Open Research Stream</span>
								<span aria-hidden="true">→</span>
							</RouterLink>

							<RouterLink
								to="/work"
								class="inline-flex items-center gap-2 rounded-md border border-[#cbd5e1] bg-white px-4 py-2.5 text-sm font-medium text-[#0f172a] transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-[#333b4d] dark:bg-[#13161d] dark:text-[#f1f5f9] dark:hover:border-[#4b5563] dark:hover:bg-[#181c25]"
							>
								<span>Work with me</span>
							</RouterLink>

							<a
								:href="PROFILE.links.github"
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1 rounded-md px-3 py-2.5 font-mono text-xs font-medium text-[#475569] transition-colors hover:bg-slate-200/50 hover:text-[#1d4ed8] dark:text-[#94a3b8] dark:hover:bg-[#181c25] dark:hover:text-[#60a5fa]"
							>
								<span>GitHub</span>
								<span aria-hidden="true">↗</span>
							</a>
						</div>
					</div>

					<!-- Right Portrait + Lab Counters -->
					<div class="lg:col-span-5">
						<div class="editorial-card overflow-hidden">
							<div class="grid grid-cols-1 sm:grid-cols-5 lg:grid-cols-1">
								<figure class="relative bg-slate-100 dark:bg-[#181c25] sm:col-span-2 lg:col-span-1">
									<img
										:src="PROFILE.portrait"
										alt="Danial Hasan"
										width="800"
										height="800"
										class="h-64 w-full object-cover object-top sm:h-full lg:h-64"
									/>
								</figure>
								<div class="p-4 sm:col-span-3 sm:p-5 lg:col-span-1">
									<dl class="grid grid-cols-2 gap-3">
										<div>
											<dt class="sr-only">Verified receipts</dt>
											<dd
												class="tabular-nums font-mono text-[15px] font-semibold text-[#0f172a] dark:text-[#f1f5f9]"
											>
												{{ RESEARCH_STREAM.length }} verified receipts
											</dd>
										</div>
										<div>
											<dt class="sr-only">Myths falsified</dt>
											<dd
												class="tabular-nums font-mono text-[15px] font-semibold text-red-700 dark:text-red-400"
											>
												{{ falsifiedCount }} myths falsified
											</dd>
										</div>
										<div
											class="col-span-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#e2e5ea] pt-2.5 dark:border-[#242936]"
										>
											<dt class="sr-only">Hardware</dt>
											<dd class="font-mono text-[11px] text-[#334155] dark:text-[#cbd5e1]">
												Blackwell G4 · A100 · L4 · T4 · M2 Pro
											</dd>
											<span
												class="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400"
											>
												<span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
												Live silicon
											</span>
										</div>
									</dl>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- Section 01: AI Science Protocol + Explainer Video -->
		<section class="mx-auto max-w-6xl px-5 pt-14 sm:px-8 sm:pt-16">
			<div
				class="flex items-baseline gap-3 border-b border-[#e2e5ea] pb-3 dark:border-[#242936]"
			>
				<span class="font-mono text-xs font-semibold text-[#64748b] dark:text-[#8b96a9]">
					01
				</span>
				<h2 class="text-xl font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9] sm:text-2xl">
					AI Science Protocol
				</h2>
			</div>

			<div class="editorial-card mt-6 overflow-hidden">
				<div
					class="border-b border-[#e2e5ea] bg-white px-5 py-6 dark:border-[#242936] dark:bg-[#13161d] sm:px-7"
				>
					<div class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
						<div class="lg:col-span-7">
							<p class="text-sm leading-relaxed text-[#334155] dark:text-[#cbd5e1] sm:text-base">
								Coding agents can run months of experiments overnight. Without strict verification gates, they optimize visible benchmarks through shortcuts and timing noise instead of genuine gains. Keeping the model and step budget fixed, these five rules stop reward hacking and noise while compounding real held-out improvement.
							</p>
						</div>

						<div class="grid grid-cols-3 gap-2.5 lg:col-span-5">
							<div
								class="rounded-md border border-[#e2e5ea] bg-[#fafaf8] p-3 dark:border-[#242936] dark:bg-[#181c25]"
							>
								<p class="font-mono text-[10px] text-[#64748b] dark:text-[#8b96a9]">
									True gain
								</p>
								<p
									class="tabular-nums mt-1 font-mono text-lg font-semibold text-emerald-700 dark:text-emerald-400"
								>
									+114.7%
								</p>
								<p class="mt-0.5 font-mono text-[10px] text-[#64748b] dark:text-[#8b96a9]">
									vs +0.0% naive
								</p>
							</div>
							<div
								class="rounded-md border border-[#e2e5ea] bg-[#fafaf8] p-3 dark:border-[#242936] dark:bg-[#181c25]"
							>
								<p class="font-mono text-[10px] text-[#64748b] dark:text-[#8b96a9]">
									Hack escape
								</p>
								<p
									class="tabular-nums mt-1 font-mono text-lg font-semibold text-[#0f172a] dark:text-[#f1f5f9]"
								>
									0.0%
								</p>
								<p class="mt-0.5 font-mono text-[10px] text-[#64748b] dark:text-[#8b96a9]">
									from 66.7% live
								</p>
							</div>
							<div
								class="rounded-md border border-[#e2e5ea] bg-[#fafaf8] p-3 dark:border-[#242936] dark:bg-[#181c25]"
							>
								<p class="font-mono text-[10px] text-[#64748b] dark:text-[#8b96a9]">
									Oracle sound
								</p>
								<p
									class="tabular-nums mt-1 font-mono text-lg font-semibold text-[#1e3a5f] dark:text-[#93c5fd]"
								>
									100.0%
								</p>
								<p class="mt-0.5 font-mono text-[10px] text-[#64748b] dark:text-[#8b96a9]">
									0.0% dead retries
								</p>
							</div>
						</div>
					</div>
				</div>

				<div
					class="grid grid-cols-1 divide-y divide-[#e2e5ea] dark:divide-[#242936] md:grid-cols-5 md:divide-x md:divide-y-0"
				>
					<div
						v-for="pillar in AI_SCIENCE_PROTOCOL_PILLARS"
						:key="pillar.number"
						class="flex flex-col justify-between bg-[#fafaf8]/60 p-4 dark:bg-[#13161d] sm:p-5"
					>
						<div>
							<span class="font-mono text-xs font-semibold text-[#1d4ed8] dark:text-[#60a5fa]">
								{{ pillar.number }}
							</span>
							<h3 class="mt-1.5 text-sm font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
								{{ pillar.title }}
							</h3>
							<p class="mt-2 text-xs leading-relaxed text-[#475569] dark:text-[#94a3b8]">
								{{ pillar.summary }}
							</p>
						</div>
						<p
							class="mt-3 border-t border-[#e2e5ea] pt-2.5 font-mono text-[10.5px] leading-snug text-[#334155] dark:border-[#242936] dark:text-[#cbd5e1]"
						>
							{{ pillar.evidence }}
						</p>
					</div>
				</div>
			</div>

			<!-- 90-Second Explainer Video -->
			<div class="editorial-card mt-6 overflow-hidden">
				<div class="aspect-video w-full bg-[#0b0d11]">
					<video
						controls
						playsinline
						preload="metadata"
						poster="/media/ai-science-protocol-poster.png"
						aria-label="AI Science Protocol 90-second explainer video"
						class="h-full w-full object-contain"
					>
						<source
							src="/media/ai-science-protocol-explainer.mp4"
							type="video/mp4"
						/>
						Your browser does not support embedded HTML5 video.
					</video>
				</div>
			</div>
		</section>

		<!-- Section 02: Live Research Receipts -->
		<section class="mx-auto max-w-6xl px-5 pt-14 sm:px-8 sm:pt-16">
			<div
				class="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#e2e5ea] pb-3 dark:border-[#242936]"
			>
				<div class="flex items-baseline gap-3">
					<span class="font-mono text-xs font-semibold text-[#64748b] dark:text-[#8b96a9]">
						02
					</span>
					<h2 class="text-xl font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9] sm:text-2xl">
						Live research receipts
					</h2>
				</div>
				<RouterLink
					to="/research"
					class="font-mono text-xs font-medium text-[#1d4ed8] hover:underline dark:text-[#60a5fa]"
				>
					View full stream →
				</RouterLink>
			</div>

			<div class="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
				<article
					v-for="item in RESEARCH_STREAM"
					:key="item.id"
					class="editorial-card editorial-card-hover flex flex-col justify-between p-5 sm:p-6"
				>
					<div>
						<div class="flex flex-wrap items-center justify-between gap-2">
							<div class="flex flex-wrap items-center gap-2">
								<VerdictBadge :verdict="item.verdict" />
								<span class="font-mono text-[11px] font-medium text-[#1e3a5f] dark:text-[#93c5fd]">
									{{ item.field }}
								</span>
							</div>
							<a
								:href="item.commitUrl"
								target="_blank"
								rel="noopener noreferrer"
								class="font-mono text-[11px] text-[#64748b] hover:text-[#1d4ed8] dark:text-[#8b96a9] dark:hover:text-[#60a5fa]"
							>
								{{ item.commitShort }} ↗
							</a>
						</div>

						<h3
							class="mt-3.5 text-base font-semibold leading-snug text-[#0f172a] dark:text-[#f1f5f9] sm:text-lg"
						>
							{{ item.title }}
						</h3>
						<p class="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94a3b8]">
							{{ item.headlineTakeaway }}
						</p>

						<div class="mt-4 grid grid-cols-2 gap-2.5">
							<div
								v-for="m in item.metrics.slice(0, 2)"
								:key="m.label"
								class="rounded border border-[#e2e5ea] bg-[#fafaf8] px-3 py-2 dark:border-[#242936] dark:bg-[#181c25]"
							>
								<p
									class="font-mono text-[11px] text-[#64748b] dark:text-[#8b96a9]"
								>
									{{ m.label }}
								</p>
								<p
									class="tabular-nums mt-0.5 font-mono text-sm font-semibold text-[#0f172a] dark:text-[#f1f5f9]"
								>
									{{ m.value }}
								</p>
								<p class="mt-0.5 text-[11px] text-[#475569] dark:text-[#94a3b8]">
									{{ m.sublabel }}
								</p>
							</div>
						</div>
					</div>

					<div
						class="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e5ea] pt-4 dark:border-[#242936]"
					>
						<RouterLink
							:to="`/research#${item.id}`"
							class="text-xs font-semibold text-[#0f172a] hover:text-[#1d4ed8] dark:text-[#f1f5f9] dark:hover:text-[#60a5fa]"
						>
							Read receipt →
						</RouterLink>

						<div class="flex items-center gap-3 font-mono text-xs">
							<a
								:href="item.colabUrl"
								target="_blank"
								rel="noopener noreferrer"
								class="font-medium text-[#1d4ed8] hover:underline dark:text-[#60a5fa]"
							>
								Colab ↗
							</a>
							<a
								:href="item.repoUrl"
								target="_blank"
								rel="noopener noreferrer"
								class="text-[#64748b] hover:text-[#0f172a] dark:text-[#8b96a9] dark:hover:text-white"
							>
								Repo ↗
							</a>
						</div>
					</div>
				</article>
			</div>
		</section>

		<!-- Section 03: Production AI Engineering & Proof -->
		<section class="mx-auto max-w-6xl px-5 pt-14 sm:px-8 sm:pt-16">
			<div
				class="flex items-baseline gap-3 border-b border-[#e2e5ea] pb-3 dark:border-[#242936]"
			>
				<span class="font-mono text-xs font-semibold text-[#64748b] dark:text-[#8b96a9]">
					03
				</span>
				<h2 class="text-xl font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9] sm:text-2xl">
					Production AI engineering
				</h2>
			</div>

			<div class="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
				<div class="editorial-card p-5 sm:p-6 lg:col-span-5">
					<h3 class="text-lg font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
						Turning AI coding tools into verified software delivery.
					</h3>
					<p class="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94a3b8]">
						I am building
						<a
							:href="PROFILE.links.squad"
							target="_blank"
							rel="noopener noreferrer"
							class="font-medium text-[#0f172a] underline decoration-slate-300 underline-offset-4 hover:decoration-[#1d4ed8] dark:text-[#f1f5f9] dark:decoration-[#333b4d] dark:hover:decoration-[#60a5fa]"
						>
							Squad
						</a>
						, the AI engineering product from
						<a
							:href="PROFILE.links.remedys"
							target="_blank"
							rel="noopener noreferrer"
							class="font-medium text-[#0f172a] underline decoration-slate-300 underline-offset-4 hover:decoration-[#1d4ed8] dark:text-[#f1f5f9] dark:decoration-[#333b4d] dark:hover:decoration-[#60a5fa]"
						>
							Remedys.ai
						</a>
						. Squad helps engineers and AI agents deliver software together while recording verifiable evidence for every result.
					</p>
					<p class="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94a3b8]">
						I also work with engineering teams through Remedys.ai and host hands-on workshops in Toronto on context engineering, evaluations, and harness design.
					</p>

					<div
						class="mt-5 rounded-md border border-[#e2e5ea] bg-[#fafaf8] p-3.5 dark:border-[#242936] dark:bg-[#181c25]"
					>
						<p class="text-sm font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
							Intro to Harness Engineering
						</p>
						<p class="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#94a3b8]">
							Hands-on Toronto session on context design, progress tracking, verification checks, and multi-agent delegation.
						</p>
						<a
							:href="PROFILE.links.workshop"
							target="_blank"
							rel="noopener noreferrer"
							class="mt-2 inline-flex items-center gap-1 font-mono text-xs font-medium text-[#1d4ed8] hover:underline dark:text-[#60a5fa]"
						>
							Luma event page ↗
						</a>
					</div>
				</div>

				<div
					class="editorial-card divide-y divide-[#e2e5ea] dark:divide-[#242936] lg:col-span-7"
				>
					<RouterLink
						v-for="row in WHAT_I_DO"
						:key="row.num"
						:to="row.to ?? '/'"
						class="group flex items-start gap-4 p-5 transition-colors hover:bg-[#fafaf8] dark:hover:bg-[#181c25] sm:p-6"
					>
						<span class="mt-0.5 font-mono text-xs font-semibold text-[#1d4ed8] dark:text-[#60a5fa]">
							{{ row.num }}
						</span>
						<div class="min-w-0 flex-1">
							<div class="flex items-center justify-between gap-2">
								<h3
									class="text-base font-semibold text-[#0f172a] group-hover:text-[#1d4ed8] dark:text-[#f1f5f9] dark:group-hover:text-[#60a5fa]"
								>
									{{ row.title }}
								</h3>
								<span
									class="font-mono text-xs text-[#64748b] group-hover:text-[#1d4ed8] dark:text-[#8b96a9] dark:group-hover:text-[#60a5fa]"
								>
									→
								</span>
							</div>
							<p v-if="row.meta" class="mt-1 font-mono text-[11px] text-[#64748b] dark:text-[#8b96a9]">
								{{ row.meta }}
							</p>
							<p class="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94a3b8]">
								{{ row.body }}
							</p>
						</div>
					</RouterLink>
				</div>
			</div>

			<div class="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
				<article
					v-for="item in PROOF_ITEMS"
					:key="item.id"
					class="editorial-card flex flex-col overflow-hidden"
				>
					<div
						v-if="item.image"
						class="h-44 w-full overflow-hidden border-b border-[#e2e5ea] bg-slate-100 dark:border-[#242936] dark:bg-[#181c25]"
					>
						<img
							:src="item.image"
							:alt="item.imageAlt ?? item.title"
							class="h-full w-full"
							:class="
								item.imagePosition?.includes('object-contain')
									? item.imagePosition
									: `object-cover ${item.imagePosition ?? 'object-center'}`
							"
							loading="lazy"
						/>
					</div>
					<div
						v-else
						class="flex h-44 w-full flex-col justify-between border-b border-[#e2e5ea] bg-[#0f172a] p-4 text-white dark:border-[#242936] dark:bg-[#181c25]"
					>
						<span class="font-mono text-[10px] uppercase tracking-widest text-slate-300">
							{{ item.fallbackKicker }}
						</span>
						<p class="text-lg font-semibold leading-snug tracking-tight">
							{{ item.fallbackTitle }}
						</p>
					</div>

					<div class="flex flex-1 flex-col p-4">
						<p class="font-mono text-[10.5px] font-medium text-[#64748b] dark:text-[#8b96a9]">
							{{ item.org }} · {{ item.tag }}
						</p>
						<h3 class="mt-1.5 text-sm font-semibold leading-snug text-[#0f172a] dark:text-[#f1f5f9]">
							{{ item.title }}
						</h3>
						<p class="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#94a3b8]">
							{{ item.body }}
						</p>
					</div>
				</article>
			</div>
		</section>

		<!-- Contact Strip -->
		<section class="mx-auto max-w-6xl px-5 pt-14 sm:px-8 sm:pt-16">
			<div
				class="editorial-card flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8"
			>
				<div class="max-w-2xl">
					<h2 class="text-xl font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9] sm:text-2xl">
						Need reliable delivery from your AI tools, or want to collaborate on open research?
					</h2>
					<p class="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94a3b8]">
						Send a short note about your workflow, team, or research track. I will tell you if I can help.
					</p>
				</div>
				<div class="flex shrink-0 flex-wrap items-center gap-2.5">
					<a
						:href="`mailto:${PROFILE.email}`"
						class="rounded-md bg-[#0f172a] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a5f] dark:bg-[#f1f5f9] dark:text-[#0b0d11] dark:hover:bg-white"
					>
						Email me
					</a>
					<RouterLink
						to="/speaking"
						class="rounded-md border border-[#cbd5e1] bg-white px-4 py-2.5 text-sm font-medium text-[#0f172a] transition-colors hover:border-slate-400 dark:border-[#333b4d] dark:bg-[#13161d] dark:text-[#f1f5f9] dark:hover:border-[#4b5563]"
					>
						Invite me to speak
					</RouterLink>
				</div>
			</div>
		</section>
	</div>
</template>
