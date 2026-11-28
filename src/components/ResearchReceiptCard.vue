<script setup lang="ts">
import { computed, ref } from 'vue';
import type { ResearchReceipt } from '@/data/research-stream';
import VerdictBadge from './VerdictBadge.vue';
import StackTracker from './StackTracker.vue';

const props = defineProps<{
	receipt: ResearchReceipt;
}>();

const activePlotIndex = ref(0);
const activePlot = computed(
	() => props.receipt.plots[activePlotIndex.value] ?? props.receipt.plots[0]
);
</script>

<template>
	<article
		:id="receipt.id"
		class="editorial-card scroll-mt-24 overflow-hidden"
	>
		<!-- Provenance Top Ribbon -->
		<div
			class="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2e5ea] bg-[#fafaf8] px-5 py-3 dark:border-[#242936] dark:bg-[#181c25] sm:px-7"
		>
			<div class="flex flex-wrap items-center gap-2">
				<VerdictBadge :verdict="receipt.verdict" />
				<span
					v-if="receipt.secondaryTag"
					class="rounded bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-[#334155] ring-1 ring-inset ring-slate-300/80 dark:bg-[#13161d] dark:text-[#cbd5e1] dark:ring-[#333b4d]"
				>
					{{ receipt.secondaryTag }}
				</span>
				<span class="font-mono text-xs font-medium text-[#1e3a5f] dark:text-[#93c5fd]">
					{{ receipt.field }}
				</span>
			</div>

			<div
				class="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#64748b] dark:text-[#8b96a9]"
			>
				<span>{{ receipt.date }}</span>
				<a
					:href="receipt.commitUrl"
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-1 rounded bg-white px-2 py-0.5 text-[11px] text-[#0f172a] ring-1 ring-inset ring-[#e2e5ea] hover:border-slate-400 hover:text-[#1d4ed8] dark:bg-[#13161d] dark:text-[#f1f5f9] dark:ring-[#2e3545] dark:hover:text-[#60a5fa]"
					:title="`Verified git commit ${receipt.commitSha}`"
				>
					<span class="text-[#64748b] dark:text-[#8b96a9]">commit</span>
					<span class="font-semibold">{{ receipt.commitShort }}</span>
					<span aria-hidden="true">↗</span>
				</a>
			</div>
		</div>

		<div class="p-5 sm:p-7">
			<!-- Title & Plain-English Takeaway -->
			<div class="flex flex-col gap-3">
				<p class="font-mono text-xs uppercase tracking-wider text-[#64748b] dark:text-[#8b96a9]">
					{{ receipt.title }}
				</p>
				<h2
					class="text-xl font-semibold leading-snug tracking-tight text-[#0f172a] dark:text-[#f1f5f9] sm:text-2xl"
				>
					{{ receipt.headlineTakeaway }}
				</h2>

				<!-- Hardware Chips -->
				<div class="flex flex-wrap items-center gap-1.5 pt-1">
					<span
						class="mr-1 font-mono text-[11px] uppercase tracking-wider text-[#64748b] dark:text-[#8b96a9]"
					>
						Silicon:
					</span>
					<span
						v-for="hw in receipt.hardware"
						:key="hw"
						class="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-[#334155] dark:bg-[#181c25] dark:text-[#cbd5e1] dark:ring-1 dark:ring-inset dark:ring-[#242936]"
					>
						{{ hw }}
					</span>
				</div>
			</div>

			<!-- Verified Metrics Strip -->
			<div class="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
				<div
					v-for="metric in receipt.metrics"
					:key="metric.label"
					class="rounded-md border border-[#e2e5ea] bg-[#fafaf8] px-3.5 py-3 dark:border-[#242936] dark:bg-[#181c25]"
				>
					<p
						class="font-mono text-[10px] font-medium uppercase tracking-wider text-[#64748b] dark:text-[#8b96a9]"
					>
						{{ metric.label }}
					</p>
					<p
						class="tabular-nums mt-1 font-mono text-lg font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9]"
					>
						{{ metric.value }}
					</p>
					<p class="mt-0.5 text-[11px] leading-snug text-[#475569] dark:text-[#94a3b8]">
						{{ metric.sublabel }}
					</p>
				</div>
			</div>

			<!-- Pre-Committed Claim vs. Measured Reality -->
			<div class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
				<div
					class="rounded-md border border-[#e2e5ea] bg-[#fafaf8]/70 p-4 dark:border-[#242936] dark:bg-[#181c25]/70"
				>
					<p
						class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748b] dark:text-[#8b96a9]"
					>
						Pre-Committed Claim / Baseline Myth
					</p>
					<p class="mt-2 text-sm leading-relaxed text-[#334155] dark:text-[#cbd5e1]">
						{{ receipt.preCommittedClaim }}
					</p>
				</div>

				<div
					class="rounded-md border border-slate-300/80 bg-white p-4 dark:border-[#333b4d] dark:bg-[#13161d]"
				>
					<p
						class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1e3a5f] dark:text-[#93c5fd]"
					>
						Measured Reality on Real Silicon
					</p>
					<p class="mt-2 text-sm leading-relaxed text-[#0f172a] dark:text-[#f1f5f9]">
						{{ receipt.measuredReality }}
					</p>
				</div>
			</div>

			<!-- Embedded Publication SVG Figure (always crisp white plot canvas in both themes) -->
			<div v-if="activePlot" class="mt-6">
				<div
					v-if="receipt.plots.length > 1"
					class="mb-2.5 flex flex-wrap items-center gap-1.5"
					role="tablist"
					aria-label="Experiment figures"
				>
					<button
						v-for="(plot, idx) in receipt.plots"
						:key="plot.id"
						type="button"
						role="tab"
						:aria-selected="activePlotIndex === idx"
						class="rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors"
						:class="
							activePlotIndex === idx
								? 'bg-[#0f172a] text-white dark:bg-[#f1f5f9] dark:text-[#0b0d11]'
								: 'border border-[#e2e5ea] bg-white text-[#475569] hover:border-slate-300 hover:text-[#0f172a] dark:border-[#242936] dark:bg-[#181c25] dark:text-[#cbd5e1] dark:hover:border-[#363e52] dark:hover:text-white'
						"
						@click="activePlotIndex = idx"
					>
						{{ plot.label }}
					</button>
				</div>

				<figure
					class="overflow-hidden rounded-lg border border-[#e2e5ea] bg-white dark:border-[#2e3545] dark:bg-[#181c25] dark:ring-1 dark:ring-white/5"
				>
					<div class="bg-white p-2.5 sm:p-3.5">
						<img
							:src="activePlot.src"
							:alt="activePlot.alt"
							class="mx-auto block h-auto w-full"
							loading="lazy"
						/>
					</div>
					<figcaption
						class="border-t border-[#e2e5ea] bg-[#fafaf8] px-4 py-2.5 text-xs leading-relaxed text-[#475569] dark:border-[#242936] dark:bg-[#181c25] dark:text-[#94a3b8]"
					>
						{{ activePlot.caption }}
					</figcaption>
				</figure>
			</div>

			<!-- 3-Layer Verification Stack Close-Out -->
			<div class="mt-6">
				<p
					class="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748b] dark:text-[#8b96a9]"
				>
					Three-Layer Verification Stack Status
				</p>
				<StackTracker :stack="receipt.verificationStack" />
			</div>

			<!-- Action Bar: 1-Click Colab, Repo, Raw JSON -->
			<div
				class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e5ea] pt-5 dark:border-[#242936]"
			>
				<div class="flex flex-wrap items-center gap-2.5">
					<a
						:href="receipt.colabUrl"
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-2 rounded-md bg-[#0f172a] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1e3a5f] dark:bg-[#f1f5f9] dark:text-[#0b0d11] dark:hover:bg-white"
					>
						<svg
							class="h-4 w-4 text-amber-400 dark:text-amber-600"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							aria-hidden="true"
						>
							<circle cx="8.5" cy="12" r="4.5" />
							<circle cx="15.5" cy="12" r="4.5" />
						</svg>
						<span>1-Click Open in Google Colab</span>
						<span aria-hidden="true">↗</span>
					</a>

					<a
						:href="receipt.repoUrl"
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1.5 rounded-md border border-[#e2e5ea] bg-white px-3.5 py-2 font-mono text-xs font-medium text-[#334155] transition-colors hover:border-slate-400 hover:text-[#0f172a] dark:border-[#242936] dark:bg-[#181c25] dark:text-[#cbd5e1] dark:hover:border-[#363e52] dark:hover:text-white"
					>
						<span>{{ receipt.repoName }}</span>
						<span aria-hidden="true">↗</span>
					</a>
				</div>

				<a
					:href="receipt.receiptJsonUrl"
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#1d4ed8] hover:underline dark:text-[#60a5fa]"
				>
					<span>Raw JSON: {{ receipt.receiptJsonLabel }}</span>
					<span aria-hidden="true">↗</span>
				</a>
			</div>
		</div>
	</article>
</template>
