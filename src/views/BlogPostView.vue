<script setup lang="ts">
import { computed, watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import PageIntro from '@/components/PageIntro.vue';
import SiteLink from '@/components/SiteLink.vue';
import Icon from '@/components/Icon.vue';
import { BLOG_POSTS, getBlogBySlug } from '@/data/blogs';

const route = useRoute();
const post = computed(() => getBlogBySlug(String(route.params.slug ?? '')));
const otherPosts = computed(() =>
	[...BLOG_POSTS]
		.filter((item) => item.slug !== post.value?.slug)
		.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
);
const format = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	day: 'numeric',
	year: 'numeric',
	timeZone: 'UTC',
});

watchEffect(() => {
	if (!post.value) return;
	const fullUrl = `https://www.danialh.com/writing/${post.value.slug}`;
	document.title = `${post.value.title} | Writing | Danial Hasan`;
	const metaDesc = document.querySelector('meta[name="description"]');
	if (metaDesc) metaDesc.setAttribute('content', post.value.summary);
	const ogDesc = document.querySelector('meta[property="og:description"]');
	if (ogDesc) ogDesc.setAttribute('content', post.value.summary);
	const ogTitle = document.querySelector('meta[property="og:title"]');
	if (ogTitle) ogTitle.setAttribute('content', `${post.value.title} | Writing | Danial Hasan`);
	const canonical = document.querySelector('link[rel="canonical"]');
	if (canonical) canonical.setAttribute('href', fullUrl);
	const ogUrl = document.querySelector('meta[property="og:url"]');
	if (ogUrl) ogUrl.setAttribute('content', fullUrl);
	const resolvedOgImage = post.value.ogImage ?? post.value.heroFigure?.src;
	if (resolvedOgImage) {
		const fullImg = `https://www.danialh.com${resolvedOgImage}`;
		const ogImg = document.querySelector('meta[property="og:image"]');
		if (ogImg) ogImg.setAttribute('content', fullImg);
		const twImg = document.querySelector('meta[name="twitter:image"]');
		if (twImg) twImg.setAttribute('content', fullImg);
	}
});
</script>
<template>
	<div class="wrap inside blog-article">
		<template v-if="post">
			<div class="blog-crumb">
				<SiteLink class="inline-link" to="/writing">← Writing</SiteLink>
			</div>
			<PageIntro :phase="9">
				<p class="eyeline blog-meta">
					<span>{{ post.category }}</span>
					<time :datetime="post.date">{{ format.format(new Date(post.date)) }}</time>
					<span>{{ post.readTime }}</span>
				</p>
				<h1>{{ post.title }}</h1>
				<p class="copy">{{ post.summary }}</p>
			</PageIntro>

			<figure v-if="post.heroFigure" class="blog-figure blog-hero-figure">
				<img
					:src="post.heroFigure.src"
					:alt="post.heroFigure.alt"
					:width="post.heroFigure.width"
					:height="post.heroFigure.height"
					loading="eager"
					fetchpriority="high"
					decoding="async"
				/>
				<figcaption>{{ post.heroFigure.caption }}</figcaption>
			</figure>

			<figure v-if="post.media" v-reveal class="blog-media">
				<video
					controls
					playsinline
					preload="metadata"
					:poster="post.media.poster"
					:aria-label="post.media.ariaLabel"
				>
					<source :src="post.media.videoSrc" type="video/mp4" />
				</video>
				<figcaption>{{ post.media.caption }}</figcaption>
				<div v-if="post.media.ctaHref && post.media.ctaLabel" class="blog-media-cta">
					<a v-sheen class="lab-link" :href="post.media.ctaHref"
						>{{ post.media.ctaLabel }} <Icon name="arrow"
					/></a>
				</div>
			</figure>

			<article class="blog-body">
				<section
					v-for="(section, sIdx) in post.sections"
					:key="section.heading || 'sec-' + sIdx"
					v-reveal
					class="blog-section"
				>
					<h2 v-if="section.heading">{{ section.heading }}</h2>
					<p v-for="(paragraph, i) in section.paragraphs" :key="'p-' + i">{{ paragraph }}</p>
					<blockquote v-if="section.quote" class="blog-quote">
						<p>{{ section.quote }}</p>
					</blockquote>
					<div v-if="section.table" class="table-scroll blog-table-wrap">
						<table class="blog-table">
							<thead>
								<tr>
									<th v-for="header in section.table.headers" :key="header" scope="col">{{ header }}</th>
								</tr>
							</thead>
							<tbody>
								<tr v-for="(row, rIdx) in section.table.rows" :key="rIdx">
									<td v-for="(cell, cIdx) in row" :key="cIdx">{{ cell }}</td>
								</tr>
							</tbody>
						</table>
					</div>
					<ol v-if="section.ordered" class="blog-ordered">
						<li v-for="(item, idx) in section.ordered" :key="idx">{{ item }}</li>
					</ol>
					<div
						v-for="(group, gIdx) in section.figureGroups"
						:key="'fg-' + gIdx"
						:class="['blog-figure-group', group.layout === 'pair' ? 'blog-figure-pair' : 'blog-figure-stack']"
					>
						<figure v-for="fig in group.items" :key="fig.src" class="blog-figure">
							<img
								:src="fig.src"
								:alt="fig.alt"
								:width="fig.width"
								:height="fig.height"
								loading="lazy"
								decoding="async"
							/>
							<figcaption>{{ fig.caption }}</figcaption>
						</figure>
					</div>
					<div v-if="section.example" v-sheen class="blog-example">
						<p class="eyeline">{{ section.example.label }}</p>
						<ol>
							<li v-for="(step, idx) in section.example.steps" :key="idx">{{ step }}</li>
						</ol>
					</div>
					<ul v-if="section.bullets" class="blog-list">
						<li v-for="(bullet, idx) in section.bullets" :key="idx">{{ bullet }}</li>
					</ul>
					<p v-for="(paragraph, i) in section.afterParagraphs" :key="'ap-' + i">{{ paragraph }}</p>
					<div v-for="sub in section.subsections" :key="sub.heading" class="blog-subsection">
						<h3>{{ sub.heading }}</h3>
						<p v-for="(paragraph, i) in sub.paragraphs" :key="'sp-' + i">{{ paragraph }}</p>
						<div
							v-for="(group, gIdx) in sub.figureGroups"
							:key="'sfg-' + gIdx"
							:class="['blog-figure-group', group.layout === 'pair' ? 'blog-figure-pair' : 'blog-figure-stack']"
						>
							<figure v-for="fig in group.items" :key="fig.src" class="blog-figure">
								<img
									:src="fig.src"
									:alt="fig.alt"
									:width="fig.width"
									:height="fig.height"
									loading="lazy"
									decoding="async"
								/>
								<figcaption>{{ fig.caption }}</figcaption>
							</figure>
						</div>
						<ol v-if="sub.ordered" class="blog-ordered">
							<li v-for="(item, idx) in sub.ordered" :key="idx">{{ item }}</li>
						</ol>
						<ul v-if="sub.bullets" class="blog-list">
							<li v-for="(bullet, idx) in sub.bullets" :key="idx">{{ bullet }}</li>
						</ul>
						<p v-for="(paragraph, i) in sub.afterParagraphs" :key="'sap-' + i">{{ paragraph }}</p>
					</div>
				</section>
			</article>

			<nav class="blog-footer-nav" aria-label="Writing navigation">
				<SiteLink class="inline-link" to="/writing">All writing</SiteLink>
				<SiteLink class="inline-link" to="/research#experiments"
					>Browse experiments <Icon name="next"
				/></SiteLink>
			</nav>

			<section v-if="otherPosts.length" class="lab-section">
				<div class="section-head">
					<h2>More writing</h2>
				</div>
				<SiteLink
					v-for="item in otherPosts"
					:key="item.slug"
					v-sheen
					class="blog-row"
					:to="'/writing/' + item.slug"
				>
					<div>
						<span class="eyeline">{{ item.category }}</span>
						<h3>{{ item.title }}</h3>
					</div>
					<time :datetime="item.date">{{ format.format(new Date(item.date)) }}</time>
					<Icon name="arrow" />
				</SiteLink>
			</section>
		</template>

		<template v-else>
			<PageIntro :phase="9">
				<h1>Entry not found</h1>
				<p class="copy">That essay does not exist or moved.</p>
				<SiteLink class="inline-link" to="/writing">Back to Writing <Icon name="next" /></SiteLink>
			</PageIntro>
		</template>
	</div>
</template>
