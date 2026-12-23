<script setup lang="ts">
import PageIntro from '@/components/PageIntro.vue';
import SiteLink from '@/components/SiteLink.vue';
import { RESEARCH_STREAM } from '@/data/research-stream';
import { BLOG_POSTS } from '@/data/blogs';
import Icon from '@/components/Icon.vue';

const formatDate = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	day: 'numeric',
	year: 'numeric',
	timeZone: 'UTC',
});

const notes = [
	{
		id: 'harness-engineering-4arm-ablation',
		title: 'What happens when the model stays the same?',
		body: 'I kept the model weights and step budget fixed. Then I changed the checks around the agent. The same coding models that cheated a weak benchmark failed to fool an independent check.',
	},
	{
		id: 'inference-spec-compact-plus',
		title: 'Can an agent keep exact facts when it compresses context?',
		body: 'A summary can drop a name or number that matters on the next turn. I split compaction across five parallel slots to keep exact facts and cut wait time.',
	},
	{
		id: 'inference-qwen35-model-carving',
		title: 'Which layers survive pruning?',
		body: 'I expected the scarce full-attention layers in Qwen 3.5 to survive the longest. On prose, the recurrent layers lasted longer. Removing a layer and zeroing its output also changed speed in very different ways.',
	},
].map((note) => ({ ...note, experiment: RESEARCH_STREAM.find((entry) => entry.id === note.id) }));
</script>
<template>
	<div class="wrap inside">
		<PageIntro :phase="14">
			<h1>Writing</h1>
			<p class="copy">
				Blogs and short field notes on AI systems, real hardware, and building in Toronto. Written
				in plain English.
			</p>
		</PageIntro>

		<section class="lab-section" aria-labelledby="writing-blogs-heading">
			<div class="lab-section-head">
				<div>
					<h2 id="writing-blogs-heading">Blogs</h2>
				</div>
				<span class="lab-count"
					>{{ BLOG_POSTS.length + 1 }} posts</span
				>
			</div>
			<a
				v-reveal
				v-sheen
				class="blog-row"
				href="https://hasanlabs.ai/blog/esp32-software-defined-5g"
				target="_blank"
				rel="noopener noreferrer"
			>
				<div>
					<span class="eyeline">Systems &amp; Wireless · 20 min read · hasanlabs.ai</span>
					<h3>How a $5 Wi-Fi Chip Learned to Speak 5G</h3>
					<p class="blog-summary">
						Three open-source projects taught ESP32 Wi-Fi chips to act as a 4G phone, a 5G phone,
						and a 4G cell tower. How the radio trick works, and why every step is a race against a
						deadline.
					</p>
				</div>
				<time datetime="2026-12-22">{{ formatDate.format(new Date('2026-12-22')) }}</time>
				<Icon name="arrow" />
			</a>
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

		<section class="lab-section" aria-labelledby="writing-notes-heading">
			<div class="lab-section-head">
				<div>
					<h2 id="writing-notes-heading">Experiment notes</h2>
				</div>
				<SiteLink class="inline-link" to="/research#experiments"
					>All experiments <Icon name="next"
				/></SiteLink>
			</div>
			<article v-for="note in notes" v-reveal :key="note.id" class="topics">
				<div>
					<span class="eyeline">{{ note.experiment?.field }}</span>
					<h3>{{ note.title }}</h3>
				</div>
				<div>
					<p class="copy">{{ note.body }}</p>
					<SiteLink class="inline-link" :to="'/research#' + note.id"
						>Read the experiment <Icon name="next"
					/></SiteLink>
				</div>
			</article>
		</section>
	</div>
</template>
