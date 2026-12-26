<script setup lang="ts">
import PageIntro from '@/components/PageIntro.vue';
import SiteLink from '@/components/SiteLink.vue';
import Icon from '@/components/Icon.vue';
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
	RESEARCH_FIELDS,
	RESEARCH_STREAM,
	AI_SCIENCE_PROTOCOL_PILLARS,
	type ResearchField,
	type VerdictType,
} from '@/data/research-stream';
import { BLOG_POSTS } from '@/data/blogs';
import { DATA_DROPS } from '@/data/site-pages';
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
const formatDate = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	day: 'numeric',
	year: 'numeric',
	timeZone: 'UTC',
});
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
		if (
			hash &&
			hash !== '#experiments' &&
			hash !== '#blogs' &&
			hash !== '#protocol' &&
			!receipts.value.some((r) => '#' + r.id === hash)
		) {
			reset();
		}
	},
);
</script>
<template>
	<div class="wrap inside lab">
		<PageIntro :phase="0">
			<h1>Open Research Lab</h1>
			<p class="copy">
				I test AI claims on real hardware and write plain notes about what happens. Each experiment
				lists the prediction, the measured result, and the code.
			</p>
			<nav class="lab-jumps" aria-label="Lab sections">
				<SiteLink class="inline-link" to="/research#experiments"
					>Experiments ({{ RESEARCH_STREAM.length }}) ↓</SiteLink
				>
				<SiteLink class="inline-link" to="/research#blogs"
					>Blogs ({{ BLOG_POSTS.length }}) ↓</SiteLink
				>
				<SiteLink class="inline-link" to="/research#protocol">How I test ↓</SiteLink>
				<a class="inline-link" href="/stack-2027/">2027 Physical AI Stack Guide ↗</a>
				<a class="inline-link" href="/drops/physical-ai-capital-2026/">Physical AI Capital Map ↗</a>
				<a class="inline-link" href="/drops/science-integrity-ledger/"
					>Scientific Integrity Ledger ↗</a
				>
			</nav>
		</PageIntro>

		<a v-reveal v-sheen class="stack-banner" href="/stack-2027/">
			<div>
				<span class="eyeline">Interactive Architecture Guide · Dec 2026</span>
				<h2>The 2027 Open-Source Physical AI Stack</h2>
				<p class="lab-section-copy">
					Trace three frontier robotics workloads end to end across 8 layers, 72 substeps, Stand on
					Giants vs. DIY paths, and 56 verified lab receipts.
				</p>
			</div>
			<span class="stack-banner-cta">Open guide <Icon name="arrow" /></span>
		</a>

		<a
			v-for="drop in DATA_DROPS"
			:key="drop.slug"
			v-reveal
			v-sheen
			class="stack-banner"
			:href="drop.path"
		>
			<div>
				<span class="eyeline">{{ drop.category }} · {{ drop.date }}</span>
				<h2>{{ drop.title }}</h2>
				<p class="lab-section-copy">{{ drop.summary }}</p>
			</div>
			<span class="stack-banner-cta">Open dataset <Icon name="arrow" /></span>
		</a>

		<section id="experiments" class="lab-section" aria-labelledby="experiments-heading">
			<div class="lab-section-head">
				<div>
					<h2 id="experiments-heading">Experiments</h2>
					<p class="lab-section-copy">
						Hardware runs with pre-committed checks, raw receipts, and open code.
					</p>
				</div>
				<span class="lab-count">{{ RESEARCH_STREAM.length }} runs</span>
			</div>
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
									<a v-if="r.commitUrl" :href="r.commitUrl">{{ r.commitShort }}</a>
									<span v-else>{{ r.commitShort }}</span>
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
		</section>

		<section id="blogs" class="lab-section" aria-labelledby="blogs-heading">
			<div class="lab-section-head">
				<div>
					<h2 id="blogs-heading">Blogs</h2>
					<p class="lab-section-copy">
						Short field logs and technical essays written in plain English.
					</p>
				</div>
				<SiteLink class="inline-link" to="/writing">All writing <Icon name="next" /></SiteLink>
			</div>
			<SiteLink
				v-for="post in BLOG_POSTS"
				:key="post.slug"
				v-reveal
				v-sheen
				class="blog-row"
				:to="'/blog/' + post.slug"
			>
				<div>
					<span class="eyeline">{{ post.category }} · {{ post.readTime }}</span>
					<h3>{{ post.title }}</h3>
					<p class="blog-summary">{{ post.summary }}</p>
				</div>
				<time :datetime="post.date">{{ formatDate.format(new Date(post.date)) }}</time>
				<Icon name="arrow" />
			</SiteLink>
		</section>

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
