<script setup lang="ts">
import type { ResearchReceipt } from '@/data/research-stream';
defineProps<{ stack: ResearchReceipt['verificationStack']; compact?: boolean }>();
const labels = {
	paperVideo: 'Paper or visual',
	benchmark: 'Benchmark',
	rlEnvironment: 'Reinforcement learning environment',
};
const statuses = { shipped: 'Shipped', in_progress: 'In progress', queued: 'Queued' };
</script>
<template>
	<template v-if="compact">
		<td v-for="(label, key) in labels" :key="key" :title="stack[key].detail">
			{{ statuses[stack[key].status] }}
		</td>
	</template>
	<dl v-else class="stack">
		<div v-for="(label, key) in labels" :key="key">
			<dt>{{ label }} · {{ statuses[stack[key].status] }}</dt>
			<dd>{{ stack[key].detail }}</dd>
		</div>
	</dl>
</template>
