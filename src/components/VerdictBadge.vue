<script setup lang="ts">
import { computed } from 'vue';
import type { VerdictType } from '@/data/research-stream';

const props = defineProps<{
	verdict: VerdictType;
}>();

const badgeClasses = computed(() => {
	switch (props.verdict) {
		case 'FALSIFIED':
			return 'bg-red-50 text-red-800 ring-red-600/25';
		case 'CONFIRMED':
			return 'bg-emerald-50 text-emerald-800 ring-emerald-600/25';
		case 'VERIFIED':
			return 'bg-sky-50 text-sky-900 ring-sky-700/25';
	}
});

const dotClasses = computed(() => {
	switch (props.verdict) {
		case 'FALSIFIED':
			return 'bg-red-600';
		case 'CONFIRMED':
			return 'bg-emerald-600';
		case 'VERIFIED':
			return 'bg-sky-700';
	}
});
</script>

<template>
	<span
		class="inline-flex items-center gap-1.5 rounded px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wider ring-1 ring-inset"
		:class="badgeClasses"
	>
		<span class="h-1.5 w-1.5 rounded-full" :class="dotClasses"></span>
		{{ verdict }}
	</span>
</template>
