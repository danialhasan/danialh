<script setup lang="ts">
import SiteLink from '@/components/SiteLink.vue';
import { computed, ref } from 'vue';
import type { ResearchReceipt } from '@/data/research-stream';
import StackTracker from './StackTracker.vue';
import VerdictBadge from './VerdictBadge.vue';
import Icon from './Icon.vue';
const props = defineProps<{ receipt: ResearchReceipt; expanded: boolean }>();
defineEmits<{ close: [] }>();
const index = ref(0);
const plot = computed(() => props.receipt.plots[index.value]);
</script>
<template>
	<article class="experiment" v-reveal v-sheen :id="receipt.id">
		<div class="eyeline">
			<VerdictBadge :verdict="receipt.verdict" />{{ receipt.field
			}}<time :datetime="receipt.date">{{ receipt.date }}</time>
		</div>
		<h2>
			<button v-if="expanded" aria-expanded="true" @click="$emit('close')">
				{{ receipt.title }}<Icon name="close" />
			</button>
			<SiteLink v-else :to="'/research#' + receipt.id"
				>{{ receipt.title }}<Icon name="down"
			/></SiteLink>
		</h2>
		<div v-if="expanded" class="report">
			<p class="copy">{{ receipt.headlineTakeaway }}</p>
			<p class="hardware">{{ receipt.hardware.join(' · ') }}</p>
			<dl class="metrics">
				<div v-for="metric in receipt.metrics" :key="metric.label">
					<dt>{{ metric.label }}</dt>
					<dd>
						<strong>{{ metric.value }}</strong
						>{{ metric.sublabel }}
					</dd>
				</div>
			</dl>
			<div class="measurements">
				<div>
					<h3>Original prediction</h3>
					<p>{{ receipt.preCommittedClaim }}</p>
				</div>
				<div>
					<h3>Measured result</h3>
					<p>{{ receipt.measuredReality }}</p>
				</div>
			</div>
			<figure v-if="receipt.video" class="report-video">
				<video
					controls
					playsinline
					preload="metadata"
					:poster="receipt.video.poster"
					:aria-label="receipt.video.ariaLabel"
				>
					<source :src="receipt.video.src" type="video/mp4" />
				</video>
				<figcaption>{{ receipt.video.caption }}</figcaption>
			</figure>
			<section v-if="plot" aria-label="Experiment figures">
				<div v-if="receipt.plots.length > 1" class="plot-tabs">
					<button
						v-for="(option, i) in receipt.plots"
						:key="option.id"
						:aria-pressed="index === i"
						@click="index = i"
					>
						{{ option.label }}
					</button>
				</div>
				<figure>
					<a :href="plot.src" target="_blank" rel="noopener"
						><img :src="plot.src" :alt="plot.alt"
					/></a>
					<figcaption>{{ plot.caption }}</figcaption>
				</figure>
			</section>
			<StackTracker :stack="receipt.verificationStack" />
			<div class="sources">
				<a :href="receipt.colabUrl"
					>{{ receipt.primaryActionLabel ?? 'Open in Google Colab' }} ↗</a
				>
				<a :href="receipt.repoUrl">{{ receipt.repoName }} ↗</a>
				<a v-if="receipt.commitUrl" :href="receipt.commitUrl" :title="receipt.commitSha"
					>Commit {{ receipt.commitShort }} ↗</a
				>
				<a :href="receipt.receiptJsonUrl">{{ receipt.receiptJsonLabel }} ↗</a>
			</div>
		</div>
	</article>
</template>
