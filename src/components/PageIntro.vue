<script setup lang="ts">
import { useTheme } from '@/composables/useTheme';
import LiquidHorizon from './LiquidHorizon.vue';

defineProps<{ phase: number }>();
const { look } = useTheme();
</script>

<template>
	<header class="page-intro">
		<slot />
		<LiquidHorizon v-if="look === 'liquid'" :study="phase" />
	</header>
</template>
