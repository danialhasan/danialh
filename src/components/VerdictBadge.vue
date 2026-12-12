<script setup lang="ts">
import type { VerdictType } from '@/data/research-stream';
defineProps<{ verdict: VerdictType }>();
</script>
<template>
	<span :class="['verdict', verdict]">{{ verdict.toLowerCase() }}</span>
</template>
<style scoped>
.verdict {
	display: inline-flex;
	align-items: center;
	gap: 0.55em;
	text-transform: capitalize;
	font-weight: 600;
	color: var(--ink);
}
.verdict::before {
	content: '';
	width: 8px;
	height: 8px;
	background: #4485f1;
	border-radius: 50%;
}
.FALSIFIED::before {
	background: #e45a33;
}
.CONFIRMED::before {
	background: #1ab081;
}
</style>
