<script setup lang="ts">
defineProps<{
	name:
		| 'arrow'
		| 'up'
		| 'next'
		| 'palette'
		| 'menu'
		| 'close'
		| 'github'
		| 'x'
		| 'linkedin'
		| 'mail'
		| 'check'
		| 'down'
		| 'rotate';
}>();
</script>
<template>
	<svg
		width="20"
		height="20"
		viewBox="0 0 24 24"
		aria-hidden="true"
		fill="none"
		stroke="currentColor"
		stroke-width="1.7"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path v-if="name === 'arrow'" d="M5 19 19 5M5.5 5H19v13.5" />
		<path v-else-if="name === 'next'" d="M3 12h18m-7-7 7 7-7 7" />
		<path v-else-if="name === 'up'" d="M12 21V3m-7 7 7-7 7 7" />
		<path v-else-if="name === 'down'" d="m6 9 6 6 6-6" />
		<path v-else-if="name === 'check'" d="m4 13 5 5L20 6" />
		<path v-else-if="name === 'rotate'" d="M7 6a8 8 0 1 1-3 6M3 3v5h5" />
		<g v-else-if="name === 'palette'">
			<circle cx="12" cy="12" r="9.4" />
			<path fill="currentColor" stroke="none" d="M12 2.6a9.4 9.4 0 0 1 0 18.8z" />
		</g>
		<path v-else-if="name === 'menu'" d="M2 8h20M2 16h20" />
		<path v-else-if="name === 'close'" d="m4 4 16 16M4 20 20 4" />
		<g v-else-if="name === 'mail'">
			<rect x="2" y="4.5" width="20" height="15" rx="2.5" />
			<path d="m3 6 9 7 9-7" />
		</g>
		<path
			v-else-if="name === 'x'"
			fill="currentColor"
			fill-rule="evenodd"
			stroke="none"
			d="M2 2h6.1l5.2 7L19.4 2h2.3l-7.3 8.4L22.9 22h-6.1l-5.6-7.6L4.6 22H2.2l7.9-9L2 2zm3.3 1.7 12.4 16.6h1.9L7.2 3.7z"
		/>
		<path
			v-else-if="name === 'linkedin'"
			fill="currentColor"
			fill-rule="evenodd"
			stroke="none"
			d="M4 2h16q2 0 2 2v16q0 2-2 2H4q-2 0-2-2V4q0-2 2-2zm1.2 7.5h3V19h-3zM6.7 5a1.7 1.7 0 1 0 0 3.4A1.7 1.7 0 1 0 6.7 5zm3.45 4.5h2.88v1.3q.95-1.6 3-1.6c3 0 3.5 2 3.5 4.55V19h-3v-4.75c0-1.2 0-2.42-1.57-2.42-1.62 0-1.8 1.28-1.8 2.4V19h-3z"
		/>
		<path
			v-else-if="name === 'github'"
			fill="currentColor"
			stroke="none"
			d="M12 1a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.12.67-3.78-1.32-3.78-1.32-.51-1.3-1.24-1.64-1.24-1.64-1.02-.69.08-.68.08-.68 1.12.08 1.71 1.16 1.71 1.16 1 1.71 2.62 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.49-.28-5.1-1.24-5.1-5.54 0-1.22.43-2.22 1.15-3-.11-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.22 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.31-2.62 5.25-5.11 5.53.4.35.76 1.03.76 2.08v3.08c0 .3.21.65.78.54A11.2 11.2 0 0 0 12 1Z"
		/>
	</svg>
</template>
