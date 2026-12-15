<script setup lang="ts">
import PageIntro from '@/components/PageIntro.vue';
import SiteLink from '@/components/SiteLink.vue';
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
	RESEARCH_FIELDS,
	RESEARCH_STREAM,
	AI_SCIENCE_PROTOCOL_PILLARS,
	type ResearchField,
	type VerdictType,
} from '@/data/research-stream';
import ResearchReceiptCard from '@/components/ResearchReceiptCard.vue';
import StackTracker from '@/components/StackTracker.vue';
const field = ref<ResearchField | ''>('');
const verdict = ref<VerdictType | ''>('');
const route = useRoute(),
	router = useRouter();
const receipts = computed(() =>
	RESEARCH_STREAM.filter(
		(r) =>
			(!field.value || r.field === field.value) && (!verdict.value || r.verdict === verdict.value),
	),
);
const shipped = RESEARCH_STREAM.reduce(
	(n, r) =>
		n + Object.values(r.verificationStack).filter((layer) => layer.status === 'shipped').length,
	0,
);
function reset() {
	field.value = '';
	verdict.value = '';
}
function clearAnchor() {
	if (route.hash) router.replace({ query: route.query, hash: '' });
}
watch(
	() => route.hash,
	(hash) => {
		if (hash && !receipts.value.some((r) => '#' + r.id === hash)) reset();
	},
);
</script>
<template>
	<div class="wrap inside lab">
		<PageIntro :phase="0">
			<h1>Open Research Lab</h1>
			<p class="copy">
				I test claims about AI systems on real hardware. Each experiment includes the original
				prediction, the measured result, and the code to check it.
			</p>
			<SiteLink class="inline-link" to="/research#protocol">How I run experiments ↓</SiteLink>
		</PageIntro>
		<details class="matrix">
			<summary>
				Verification progress
				<span>{{ shipped }} of {{ RESEARCH_STREAM.length * 3 }} layers shipped</span>
			</summary>
			<div class="table-scroll">
				<table>
					<thead>
						<tr>
							<th>Experiment</th>
							<th>Commit</th>
							<th>Paper or visual</th>
							<th>Benchmark</th>
							<th>RL environment</th>
						</tr>
					</thead>
					<tbody>
						<tr v-for="r in RESEARCH_STREAM" :key="r.id">
							<td>
								<SiteLink :to="'/research#' + r.id">{{ r.title }}</SiteLink>
							</td>
							<td>
								<a :href="r.commitUrl">{{ r.commitShort }}</a>
							</td>
							<StackTracker :stack="r.verificationStack" compact />
						</tr>
					</tbody>
				</table>
			</div>
		</details>
		<div class="filters">
			<label
				>Field<select v-model="field" @change="clearAnchor">
					<option value="">All fields</option>
					<option v-for="item in RESEARCH_FIELDS" :key="item" :value="item">
						{{ item }} ({{ RESEARCH_STREAM.filter((r) => r.field === item).length }})
					</option>
				</select></label
			>
			<label
				>Verdict<select v-model="verdict" @change="clearAnchor">
					<option value="">All verdicts</option>
					<option value="VERIFIED">Verified</option>
					<option value="CONFIRMED">Confirmed</option>
					<option value="FALSIFIED">Falsified</option>
				</select></label
			>
			<span aria-live="polite"
				>{{ receipts.length }} of {{ RESEARCH_STREAM.length }} experiments</span
			>
			<button v-if="verdict || field" @click="reset">Reset filters</button>
		</div>
		<p v-if="!receipts.length" class="copy">No experiments match both filters.</p>
		<ResearchReceiptCard
			v-for="r in receipts"
			:key="r.id"
			:receipt="r"
			:expanded="route.hash === '#' + r.id"
			@close="clearAnchor"
		/>
		<section id="protocol" class="topics">
			<h2>AI Science Protocol</h2>
			<div>
				<article v-for="pillar in AI_SCIENCE_PROTOCOL_PILLARS" v-reveal :key="pillar.number">
					<h3>{{ pillar.title }}</h3>
					<p>{{ pillar.summary }}</p>
					<p>{{ pillar.evidence }}</p>
				</article>
			</div>
		</section>
	</div>
</template>
