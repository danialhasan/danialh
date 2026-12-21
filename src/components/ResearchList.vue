<script setup lang="ts">
import SiteLink from '@/components/SiteLink.vue';
import { RESEARCH_STREAM } from '@/data/research-stream';
import { useTheme } from '@/composables/useTheme';
import Icon from './Icon.vue';
const { look } = useTheme();
const displayTitles: Record<string, string> = {
	'butterfly-v3b-robot-pov-avbd': 'Folding real soft cloth from a compact robot’s own cameras',
	'better-mujoco-phase6-avbd': 'Clean-room Rust rigid and AVBD soft-body physics on Apple Silicon',
	'toronto-well-3drone-slam': 'Mapping 55 Mercer to The Well with three Rust SLAM drones',
	'next-machine-start-v1-v3a': 'Can the next machine start? Handoff checks and tipping proof',
	'looped-r3-pr69181-serving': 'Reducing vLLM memory reservations on Blackwell',
	'kernel-grpo-sft-rl': 'Training a language model to write faster GPU kernels',
	'sglang-vs-vllm-t4': 'Comparing vLLM and SGLang on a T4 GPU',
};
const format = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	day: 'numeric',
	year: 'numeric',
	timeZone: 'UTC',
});
</script>
<template>
	<section class="research-list">
		<div class="section-head">
			<h2>Latest research</h2>
			<SiteLink to="/research" class="inline-link">View all <Icon name="next" /></SiteLink>
		</div>
		<SiteLink
			v-for="(entry, index) in RESEARCH_STREAM.slice(0, 3)"
			:key="entry.id"
			v-sheen
			class="research-row"
			v-reveal
			:to="'/research#' + entry.id"
		>
			<svg
				v-if="look !== 'liquid'"
				class="stamp"
				viewBox="0 0 128 84"
				fill="none"
				stroke="currentColor"
				stroke-width="1.1"
				aria-hidden="true"
			>
				<g v-if="index === 0">
					<path
						v-for="i in 26"
						:key="i"
						:d="
							'M-2 ' +
							(13 + i * 3) +
							' C38 ' +
							(30 + i * 3) +
							' 36 ' +
							(-45 + i * 3) +
							' 80 ' +
							(21 + i * 3) +
							' S120 ' +
							(1 + i * 2) +
							' 140 ' +
							(1 + i * 2)
						"
					/>
				</g>
				<g v-else-if="index === 1">
					<ellipse
						v-for="i in 27"
						:key="i"
						cx="64"
						cy="42"
						rx="57"
						ry="19"
						:transform="'rotate(' + (i * 4 - 70) + ' 64 42)'"
					/>
				</g>
				<g v-else transform="translate(64 42) rotate(-28)">
					<rect
						v-for="i in 22"
						:key="i"
						:x="-60 + i * 3"
						y="-27"
						width="54"
						height="54"
						:transform="'skewY(' + (i * 2 - 22) + ')'"
					/>
				</g>
			</svg>
			<div>
				<span class="eyeline">{{ entry.field }}</span>
				<h3>{{ displayTitles[entry.id] ?? entry.title }}</h3>
			</div>
			<div v-if="look === 'liquid' && entry.metrics.length" class="reading">
				<span>{{ entry.metrics[0].label }}</span>
				<strong>{{ entry.metrics[0].value }}</strong>
			</div>
			<time :datetime="entry.date">{{ format.format(new Date(entry.date)) }}</time
			><Icon name="arrow" />
		</SiteLink>
	</section>
</template>
