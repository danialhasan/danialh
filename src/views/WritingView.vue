<script setup lang="ts">
import PageIntro from '@/components/PageIntro.vue';
import SiteLink from '@/components/SiteLink.vue';
import { RESEARCH_STREAM } from '@/data/research-stream';
import Icon from '@/components/Icon.vue';
const notes = [
	{
		id: 'harness-engineering-4arm-ablation',
		title: 'What happens when the model stays the same?',
		body: 'I kept the model weights and step budget fixed, then changed the checks around the agent. The same coding models that learned to exploit a benchmark struggled to get those shortcuts past an independent review.',
	},
	{
		id: 'inference-spec-compact-plus',
		title: 'Can an agent keep the facts when it compresses context?',
		body: 'Summarizing a conversation can lose an exact name or number that matters on the next turn. I tested whether splitting the work across five parallel slots could preserve those details and reduce the wait.',
	},
	{
		id: 'inference-qwen35-model-carving',
		title: 'Which layers survive pruning?',
		body: 'I expected the scarce full-attention layers in Qwen 3.5 to survive the longest. On prose, the recurrent layers held on instead. Removing a layer and setting its output to zero also had very different effects on speed.',
	},
].map((note) => ({ ...note, experiment: RESEARCH_STREAM.find((entry) => entry.id === note.id) }));
</script>
<template>
	<div class="wrap inside">
		<PageIntro :phase="14">
			<h1>Writing</h1>
			<p class="copy">
				Field notes on inference, context engineering, and how I check the work of coding agents.
			</p>
		</PageIntro>
		<article v-for="note in notes" v-reveal :key="note.id" class="topics">
			<div>
				<span class="eyeline">{{ note.experiment?.field }}</span>
				<h2>{{ note.title }}</h2>
			</div>
			<div>
				<p class="copy">{{ note.body }}</p>
				<SiteLink class="inline-link" :to="'/research#' + note.id"
					>Read the experiment <Icon name="next"
				/></SiteLink>
			</div>
		</article>
	</div>
</template>
