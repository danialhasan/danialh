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

interface WritingEntry {
	key: string;
	title: string;
	summary: string;
	date: string;
	eyeline: string;
	to?: string;
	href?: string;
}

const essays: WritingEntry[] = [
	...BLOG_POSTS.map((post) => ({
		key: post.slug,
		title: post.title,
		summary: post.summary,
		date: post.date,
		eyeline: `${post.category} · ${post.readTime}`,
		to: `/writing/${post.slug}`,
	})),
	...EXTERNAL_POSTS.map((ext) => ({
		key: ext.href,
		title: ext.title,
		summary: ext.summary,
		date: ext.date,
		eyeline: ext.eyeline,
		href: ext.href,
	})),
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

const drops = [...DATA_DROPS].sort(
	(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);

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
				Essays, short field notes, and open data drops on AI systems, real hardware, and building in
				Toronto. Written in plain English.
			</p>
		</PageIntro>

		<section class="lab-section" aria-labelledby="writing-essays-heading">
			<div class="lab-section-head">
				<div>
					<h2 id="writing-essays-heading">Essays</h2>
				</div>
				<span class="lab-count">{{ essays.length }} essays</span>
			</div>
			<template v-for="item in essays" :key="item.key">
				<SiteLink
					v-if="item.to"
					v-reveal
					v-sheen
					class="blog-row"
					:to="item.to"
				>
					<div>
						<span class="eyeline">{{ item.eyeline }}</span>
						<h3>{{ item.title }}</h3>
						<p class="blog-summary">{{ item.summary }}</p>
					</div>
					<time :datetime="item.date">{{ formatDate.format(new Date(item.date)) }}</time>
					<Icon name="arrow" />
				</SiteLink>
				<a
					v-else
					v-reveal
					v-sheen
					class="blog-row"
					:href="item.href"
					target="_blank"
					rel="noopener noreferrer"
				>
					<div>
						<span class="eyeline">{{ item.eyeline }}</span>
						<h3>{{ item.title }}</h3>
						<p class="blog-summary">{{ item.summary }}</p>
					</div>
					<time :datetime="item.date">{{ formatDate.format(new Date(item.date)) }}</time>
					<Icon name="arrow" />
				</a>
			</template>
		</section>

		<section class="lab-section" aria-labelledby="writing-drops-heading">
			<div class="lab-section-head">
				<div>
					<h2 id="writing-drops-heading">Open data drops</h2>
				</div>
				<span class="lab-count"
					>{{ drops.length }} {{ drops.length === 1 ? 'drop' : 'drops' }}</span
				>
			</div>
			<a
				v-for="drop in drops"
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
