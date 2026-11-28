<script setup lang="ts">
import { computed, ref } from 'vue';
import {
	RESEARCH_FIELDS,
	RESEARCH_STREAM,
	type ResearchField,
	type StackLayerStatus,
	type VerdictType,
} from '@/data/research-stream';
import ResearchReceiptCard from '@/components/ResearchReceiptCard.vue';

type FieldFilter = 'All' | ResearchField;
type VerdictFilter = 'All' | VerdictType;

const selectedField = ref<FieldFilter>('All');
const selectedVerdict = ref<VerdictFilter>('All');

const fieldTabs: FieldFilter[] = ['All', ...RESEARCH_FIELDS];
const verdictTabs: VerdictFilter[] = ['All', 'FALSIFIED', 'CONFIRMED', 'VERIFIED'];

const fieldCount = (field: FieldFilter) => {
	if (field === 'All') return RESEARCH_STREAM.length;
	return RESEARCH_STREAM.filter((item) => item.field === field).length;
};

const filteredReceipts = computed(() =>
	RESEARCH_STREAM.filter((item) => {
		const fieldOk =
			selectedField.value === 'All' || item.field === selectedField.value;
		const verdictOk =
			selectedVerdict.value === 'All' || item.verdict === selectedVerdict.value;
		return fieldOk && verdictOk;
	})
);

const shippedStackCount = computed(() => {
	let shipped = 0;
	for (const r of RESEARCH_STREAM) {
		if (r.verificationStack.paperVideo.status === 'shipped') shipped++;
		if (r.verificationStack.benchmark.status === 'shipped') shipped++;
		if (r.verificationStack.rlEnvironment.status === 'shipped') shipped++;
	}
	return shipped;
});

const totalStackCount = computed(() => RESEARCH_STREAM.length * 3);

const statusPillClass = (status: StackLayerStatus) => {
	switch (status) {
		case 'shipped':
			return 'bg-emerald-50 text-emerald-800 ring-emerald-600/25 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-500/30';
		case 'in_progress':
			return 'bg-amber-50 text-amber-800 ring-amber-600/25 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/30';
		case 'queued':
			return 'bg-slate-100 text-slate-600 ring-slate-400/25 dark:bg-[#1e2430] dark:text-[#94a3b8] dark:ring-slate-500/30';
	}
};

const statusText = (status: StackLayerStatus) => {
	switch (status) {
		case 'shipped':
			return 'Shipped';
		case 'in_progress':
			return 'In Progress';
		case 'queued':
			return 'Queued';
	}
};

const jumpToReceipt = (field: ResearchField, id: string) => {
	selectedField.value = field;
	selectedVerdict.value = 'All';
	requestAnimationFrame(() => {
		const el = document.getElementById(id);
		if (el) {
			el.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	});
};
</script>

<template>
	<div>
		<!-- Lab Header with Subtle Topographic Texture -->
		<section class="topo-backdrop border-b border-[#e2e5ea] dark:border-[#242936]">
			<div class="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
				<div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
					<div class="max-w-3xl">
						<p
							class="inline-flex items-center gap-2 rounded-full border border-[#e2e5ea] bg-white px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#1e3a5f] dark:border-[#242936] dark:bg-[#13161d] dark:text-[#93c5fd]"
						>
							<span class="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400"></span>
							Open Research Lab · AI Science Protocol
						</p>
						<h1
							class="mt-4 text-3xl font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9] sm:text-4xl"
						>
							Live Open Research Stream
						</h1>
						<p class="mt-3 text-base leading-relaxed text-[#475569] dark:text-[#94a3b8]">
							Every entry below ran live on real silicon under pre-committed kill switches, interleaved null controls, and frozen ground-truth oracles. Each receipt links directly to its exact GitHub commit hash, raw machine-readout JSON file, and 1-click Google Colab reproduction notebook.
						</p>
					</div>

					<div
						class="shrink-0 rounded-md border border-[#e2e5ea] bg-white px-4 py-3 font-mono text-xs text-[#475569] dark:border-[#242936] dark:bg-[#13161d] dark:text-[#94a3b8]"
					>
						<p class="text-[10px] uppercase tracking-wider text-[#64748b] dark:text-[#8b96a9]">
							Append-Only Data Schema
						</p>
						<p class="mt-1 font-medium text-[#0f172a] dark:text-[#f1f5f9]">
							src/data/research-stream.ts
						</p>
					</div>
				</div>

				<!-- Aggregate Telemetry Strip -->
				<div class="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
					<div class="editorial-card px-4 py-3">
						<p class="font-mono text-[10px] uppercase tracking-wider text-[#64748b] dark:text-[#8b96a9]">
							Verified Receipts
						</p>
						<p class="tabular-nums mt-1 font-mono text-xl font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
							{{ RESEARCH_STREAM.length }}
						</p>
						<p class="text-[11px] text-[#475569] dark:text-[#94a3b8]">Across 4 public repos</p>
					</div>
					<div class="editorial-card px-4 py-3">
						<p class="font-mono text-[10px] uppercase tracking-wider text-[#64748b] dark:text-[#8b96a9]">
							Myths Falsified
						</p>
						<p class="tabular-nums mt-1 font-mono text-xl font-semibold text-red-700 dark:text-red-400">
							{{ RESEARCH_STREAM.filter((r) => r.verdict === 'FALSIFIED').length }}
						</p>
						<p class="text-[11px] text-[#475569] dark:text-[#94a3b8]">Pre-committed kill switches</p>
					</div>
					<div class="editorial-card px-4 py-3">
						<p class="font-mono text-[10px] uppercase tracking-wider text-[#64748b] dark:text-[#8b96a9]">
							Silicon Coverage
						</p>
						<p class="mt-1 font-mono text-sm font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
							M2 Pro · A100 · L4 · T4
						</p>
						<p class="mt-1 text-[11px] text-[#475569] dark:text-[#94a3b8]">Zero toy mocks</p>
					</div>
					<div class="editorial-card px-4 py-3">
						<p class="font-mono text-[10px] uppercase tracking-wider text-[#64748b] dark:text-[#8b96a9]">
							3-Layer Verification Stack
						</p>
						<p
							class="tabular-nums mt-1 font-mono text-xl font-semibold text-emerald-700 dark:text-emerald-400"
						>
							{{ shippedStackCount }} / {{ totalStackCount }}
						</p>
						<p class="text-[11px] text-[#475569] dark:text-[#94a3b8]">Layers shipped across tracks</p>
					</div>
				</div>
			</div>
		</section>

		<!-- Three-Layer Verification Stack Overview Matrix -->
		<section class="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
			<div class="editorial-card overflow-hidden">
				<div
					class="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2e5ea] bg-[#fafaf8] px-5 py-3 dark:border-[#242936] dark:bg-[#181c25]"
				>
					<h2 class="font-mono text-xs font-semibold uppercase tracking-wider text-[#1e3a5f] dark:text-[#93c5fd]">
						Three-Layer Verification Stack Tracker
					</h2>
					<span class="tabular-nums font-mono text-[11px] text-[#64748b] dark:text-[#8b96a9]">
						{{ shippedStackCount }}/{{ totalStackCount }} layers shipped
					</span>
				</div>
				<div class="overflow-x-auto">
					<table class="min-w-full divide-y divide-[#e2e5ea] text-left text-xs dark:divide-[#242936]">
						<thead
							class="bg-white font-mono text-[10.5px] uppercase tracking-wider text-[#64748b] dark:bg-[#13161d] dark:text-[#8b96a9]"
						>
							<tr>
								<th class="px-5 py-2.5 font-medium">Research Experiment</th>
								<th class="px-4 py-2.5 font-medium">Commit</th>
								<th class="px-4 py-2.5 font-medium">L1 · Paper / Visual</th>
								<th class="px-4 py-2.5 font-medium">L2 · Executable Benchmark</th>
								<th class="px-4 py-2.5 font-medium">
									L3 · Reinforcement Learning Environment
								</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-[#e2e5ea] bg-white dark:divide-[#242936] dark:bg-[#13161d]">
							<tr
								v-for="item in RESEARCH_STREAM"
								:key="item.id"
								class="cursor-pointer transition-colors hover:bg-[#fafaf8] dark:hover:bg-[#181c25]"
								@click="jumpToReceipt(item.field, item.id)"
							>
								<td class="px-5 py-3">
									<p class="font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
										{{ item.title }}
									</p>
									<p class="font-mono text-[11px] text-[#64748b] dark:text-[#8b96a9]">
										{{ item.field }} · {{ item.repoName }}
									</p>
								</td>
								<td class="px-4 py-3 font-mono text-[11px] text-[#334155] dark:text-[#cbd5e1]">
									{{ item.commitShort }}
								</td>
								<td class="px-4 py-3">
									<span
										class="inline-flex rounded px-2 py-0.5 font-mono text-[10.5px] font-medium ring-1 ring-inset"
										:class="statusPillClass(item.verificationStack.paperVideo.status)"
									>
										{{ statusText(item.verificationStack.paperVideo.status) }}
									</span>
								</td>
								<td class="px-4 py-3">
									<span
										class="inline-flex rounded px-2 py-0.5 font-mono text-[10.5px] font-medium ring-1 ring-inset"
										:class="statusPillClass(item.verificationStack.benchmark.status)"
									>
										{{ statusText(item.verificationStack.benchmark.status) }}
									</span>
								</td>
								<td class="px-4 py-3">
									<span
										class="inline-flex rounded px-2 py-0.5 font-mono text-[10.5px] font-medium ring-1 ring-inset"
										:class="
											statusPillClass(item.verificationStack.rlEnvironment.status)
										"
									>
										{{ statusText(item.verificationStack.rlEnvironment.status) }}
									</span>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</div>
		</section>

		<!-- Interactive Filter Bar -->
		<section class="mx-auto max-w-6xl px-5 pt-8 sm:px-8">
			<div class="editorial-card overflow-hidden">
				<!-- Row 1: Field Filter Pills -->
				<div
					class="flex flex-wrap items-center gap-1.5 px-4 py-3"
					role="group"
					aria-label="Filter by research field"
				>
					<span
						class="mr-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#64748b] dark:text-[#8b96a9]"
					>
						Field
					</span>
					<button
						v-for="field in fieldTabs"
						:key="field"
						type="button"
						class="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
						:class="
							selectedField === field
								? 'bg-[#0f172a] text-white dark:bg-[#f1f5f9] dark:text-[#0b0d11]'
								: 'bg-[#fafaf8] text-[#334155] ring-1 ring-inset ring-[#e2e5ea] hover:bg-slate-100 dark:bg-[#181c25] dark:text-[#cbd5e1] dark:ring-[#242936] dark:hover:bg-[#1f2532]'
						"
						@click="selectedField = field"
					>
						<span>{{ field }}</span>
						<span
							class="tabular-nums font-mono text-[10.5px]"
							:class="
								selectedField === field
									? 'text-slate-300 dark:text-slate-600'
									: 'text-[#64748b] dark:text-[#8b96a9]'
							"
						>
							{{ fieldCount(field) }}
						</span>
					</button>
				</div>

				<!-- Row 2: Verdict Filter Pills + Active Count -->
				<div
					class="flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e5ea] bg-[#fafaf8]/70 px-4 py-2.5 dark:border-[#242936] dark:bg-[#181c25]/70"
				>
					<div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by verdict">
						<span
							class="mr-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#64748b] dark:text-[#8b96a9]"
						>
							Verdict
						</span>
						<button
							v-for="verdict in verdictTabs"
							:key="verdict"
							type="button"
							class="rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors"
							:class="
								selectedVerdict === verdict
									? 'bg-[#1e3a5f] text-white dark:bg-[#60a5fa] dark:text-[#0b0d11]'
									: 'bg-white text-[#475569] ring-1 ring-inset ring-[#e2e5ea] hover:bg-slate-100 dark:bg-[#13161d] dark:text-[#cbd5e1] dark:ring-[#242936] dark:hover:bg-[#1f2532]'
							"
							@click="selectedVerdict = verdict"
						>
							{{ verdict }}
						</button>
					</div>

					<p class="tabular-nums font-mono text-[11px] text-[#64748b] dark:text-[#8b96a9]">
						Showing {{ filteredReceipts.length }} of {{ RESEARCH_STREAM.length }} verified receipts
					</p>
				</div>
			</div>

			<!-- Live Stream Cards -->
			<div v-if="filteredReceipts.length > 0" class="mt-6 space-y-8">
				<ResearchReceiptCard
					v-for="receipt in filteredReceipts"
					:key="receipt.id"
					:receipt="receipt"
				/>
			</div>

			<div v-else class="editorial-card mt-6 p-10 text-center">
				<p class="text-sm font-medium text-[#0f172a] dark:text-[#f1f5f9]">
					No receipts match both filters.
				</p>
				<button
					type="button"
					class="mt-3 rounded-md bg-[#0f172a] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1e3a5f] dark:bg-[#f1f5f9] dark:text-[#0b0d11] dark:hover:bg-white"
					@click="
						selectedField = 'All';
						selectedVerdict = 'All';
					"
				>
					Reset filters
				</button>
			</div>
		</section>
	</div>
</template>
