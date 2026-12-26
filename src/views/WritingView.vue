<script setup lang="ts">
import PageIntro from '@/components/PageIntro.vue';
import SiteLink from '@/components/SiteLink.vue';
import { RESEARCH_STREAM } from '@/data/research-stream';
import { BLOG_POSTS } from '@/data/blogs';
import { DATA_DROPS, EXTERNAL_POSTS, WRITING_EXPERIMENT_NOTES } from '@/data/site-pages';
import Icon from '@/components/Icon.vue';

const formatDate = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	day: 'numeric',
	year: 'numeric',
	timeZone: 'UTC',
});

const notes = WRITING_EXPERIMENT_NOTES.map((note) => ({
	...note,
	experiment: RESEARCH_STREAM.find((entry) => entry.id === note.id),
}));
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

		<section class="lab-section" aria-labelledby="writing-drops-heading">
			<div class="lab-section-head">
				<div>
					<h2 id="writing-drops-heading">Open data drops</h2>
				</div>
				<span class="lab-count"
					>{{ DATA_DROPS.length }} {{ DATA_DROPS.length === 1 ? 'drop' : 'drops' }}</span
				>
			</div>
			<a
				v-for="drop in DATA_DROPS"
				:key="drop.slug"
				v-reveal
				v-sheen
				class="blog-row"
				:href="drop.path"
			>
				<div>
					<span class="eyeline"
						>{{ drop.category }} · {{ drop.formatLabel ?? 'Interactive dataset & CSVs' }}</span
					>
					<h3>{{ drop.title }}</h3>
					<p class="blog-summary">{{ drop.summary }}</p>
				</div>
				<time :datetime="drop.date">{{ formatDate.format(new Date(drop.date)) }}</time>
				<Icon name="arrow" />
			</a>
		</section>

		<section class="lab-section" aria-labelledby="writing-blogs-heading">
			<div class="lab-section-head">
				<div>
					<h2 id="writing-blogs-heading">Blogs</h2>
				</div>
				<span class="lab-count">{{ BLOG_POSTS.length + EXTERNAL_POSTS.length }} posts</span>
			</div>
			<a
				v-for="ext in EXTERNAL_POSTS"
				:key="ext.href"
				v-reveal
				v-sheen
				class="blog-row"
				:href="ext.href"
				target="_blank"
				rel="noopener noreferrer"
			>
				<div>
					<span class="eyeline">{{ ext.eyeline }}</span>
					<h3>{{ ext.title }}</h3>
					<p class="blog-summary">{{ ext.summary }}</p>
				</div>
				<time :datetime="ext.date">{{ formatDate.format(new Date(ext.date)) }}</time>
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
