<script setup lang="ts">
import type { StackLayerStatus, VerificationStackLayer } from '@/data/research-stream';

defineProps<{
	stack: {
		paperVideo: VerificationStackLayer;
		benchmark: VerificationStackLayer;
		rlEnvironment: VerificationStackLayer;
	};
	compact?: boolean;
}>();

const statusLabel = (status: StackLayerStatus) => {
	switch (status) {
		case 'shipped':
			return 'Shipped';
		case 'in_progress':
			return 'In Progress';
		case 'queued':
			return 'Queued';
	}
};

const statusStyle = (status: StackLayerStatus) => {
	switch (status) {
		case 'shipped':
			return 'bg-emerald-50 text-emerald-800 ring-emerald-600/25 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-500/30';
		case 'in_progress':
			return 'bg-amber-50 text-amber-800 ring-amber-600/25 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/30';
		case 'queued':
			return 'bg-slate-100 text-slate-600 ring-slate-400/25 dark:bg-[#1e2430] dark:text-[#94a3b8] dark:ring-slate-500/30';
	}
};
</script>

<template>
	<div v-if="compact" class="flex flex-wrap items-center gap-1.5">
		<span
			class="inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] font-medium ring-1 ring-inset"
			:class="statusStyle(stack.paperVideo.status)"
			:title="stack.paperVideo.detail"
		>
			1 · Paper/Visual: {{ statusLabel(stack.paperVideo.status) }}
		</span>
		<span
			class="inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] font-medium ring-1 ring-inset"
			:class="statusStyle(stack.benchmark.status)"
			:title="stack.benchmark.detail"
		>
			2 · Benchmark: {{ statusLabel(stack.benchmark.status) }}
		</span>
		<span
			class="inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] font-medium ring-1 ring-inset"
			:class="statusStyle(stack.rlEnvironment.status)"
			:title="stack.rlEnvironment.detail"
		>
			3 · Reinforcement Learning Env: {{ statusLabel(stack.rlEnvironment.status) }}
		</span>
	</div>

	<div v-else class="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
		<div
			class="rounded-md border border-[#e2e5ea] bg-[#fafaf8] px-3.5 py-2.5 dark:border-[#242936] dark:bg-[#181c25]"
		>
			<div class="flex items-center justify-between gap-2">
				<span
					class="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#475569] dark:text-[#cbd5e1]"
				>
					L1 · Paper / Visual
				</span>
				<span
					class="rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ring-1 ring-inset"
					:class="statusStyle(stack.paperVideo.status)"
				>
					{{ statusLabel(stack.paperVideo.status) }}
				</span>
			</div>
			<p class="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#94a3b8]">
				{{ stack.paperVideo.detail }}
			</p>
		</div>

		<div
			class="rounded-md border border-[#e2e5ea] bg-[#fafaf8] px-3.5 py-2.5 dark:border-[#242936] dark:bg-[#181c25]"
		>
			<div class="flex items-center justify-between gap-2">
				<span
					class="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#475569] dark:text-[#cbd5e1]"
				>
					L2 · Benchmark
				</span>
				<span
					class="rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ring-1 ring-inset"
					:class="statusStyle(stack.benchmark.status)"
				>
					{{ statusLabel(stack.benchmark.status) }}
				</span>
			</div>
			<p class="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#94a3b8]">
				{{ stack.benchmark.detail }}
			</p>
		</div>

		<div
			class="rounded-md border border-[#e2e5ea] bg-[#fafaf8] px-3.5 py-2.5 dark:border-[#242936] dark:bg-[#181c25]"
		>
			<div class="flex items-center justify-between gap-2">
				<span
					class="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#475569] dark:text-[#cbd5e1]"
				>
					L3 · Reinforcement Learning
				</span>
				<span
					class="rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ring-1 ring-inset"
					:class="statusStyle(stack.rlEnvironment.status)"
				>
					{{ statusLabel(stack.rlEnvironment.status) }}
				</span>
			</div>
			<p class="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#94a3b8]">
				{{ stack.rlEnvironment.detail }}
			</p>
		</div>
	</div>
</template>
