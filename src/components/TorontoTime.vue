<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { PROFILE } from '@/data/profile';

const clock = new Intl.DateTimeFormat('en-US', {
	timeZone: 'America/Toronto',
	hour: 'numeric',
	minute: '2-digit',
	second: '2-digit',
});
const now = ref(new Date());
let tick: number;
onMounted(() => {
	tick = window.setInterval(() => (now.value = new Date()), 1000);
});
onUnmounted(() => window.clearInterval(tick));
</script>

<template>
	<div class="local-time">
		<svg
			aria-hidden="true"
			width="32"
			height="32"
			viewBox="-18 -18 36 36"
			fill="none"
			stroke="currentColor"
			stroke-width="1.1"
		>
			<g transform="rotate(-24)">
				<circle r="15.5" />
				<ellipse rx="7" ry="15.5" />
				<path d="M-15.5 0h31M-13-8Q0-4 13-8M-13 8Q0 4 13 8" />
				<circle cx="-6.2" cy="-6.2" r="1.8" fill="currentColor" />
			</g>
		</svg>
		<div>
			{{ PROFILE.location }}, Canada
			<time :datetime="now.toISOString()">{{ clock.format(now) }}</time>
		</div>
	</div>
</template>
