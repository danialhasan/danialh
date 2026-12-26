<script setup lang="ts">
import { computed, watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import PageIntro from '@/components/PageIntro.vue';
import SiteLink from '@/components/SiteLink.vue';
import Icon from '@/components/Icon.vue';
import { BLOG_POSTS, getBlogBySlug } from '@/data/blogs';

const route = useRoute();
const post = computed(() => getBlogBySlug(String(route.params.slug ?? '')));
const otherPosts = computed(() => BLOG_POSTS.filter((item) => item.slug !== post.value?.slug));
const format = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	day: 'numeric',
	year: 'numeric',
	timeZone: 'UTC',
});

watchEffect(() => {
	if (!post.value) return;
	const fullUrl = `https://www.danialh.com/blog/${post.value.slug}`;
	document.title = `${post.value.title} | Blog | Danial Hasan`;
	const metaDesc = document.querySelector('meta[name="description"]');
	if (metaDesc) metaDesc.setAttribute('content', post.value.summary);
	const ogDesc = document.querySelector('meta[property="og:description"]');
	if (ogDesc) ogDesc.setAttribute('content', post.value.summary);
	const ogTitle = document.querySelector('meta[property="og:title"]');
	if (ogTitle) ogTitle.setAttribute('content', `${post.value.title} | Blog | Danial Hasan`);
	const canonical = document.querySelector('link[rel="canonical"]');
	if (canonical) canonical.setAttribute('href', fullUrl);
	const ogUrl = document.querySelector('meta[property="og:url"]');
	if (ogUrl) ogUrl.setAttribute('content', fullUrl);
});
</script>
<template>
	<div class="wrap inside blog-article">
		<template v-if="post">
			<div class="blog-crumb">
				<SiteLink class="inline-link" to="/research#blogs">← Open Research Lab · Blogs</SiteLink>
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
				<section v-for="section in post.sections" :key="section.heading" v-reveal class="blog-section">
					<h2>{{ section.heading }}</h2>
					<p v-for="(paragraph, i) in section.paragraphs" :key="i">{{ paragraph }}</p>
					<div v-if="section.example" v-sheen class="blog-example">
						<p class="eyeline">{{ section.example.label }}</p>
						<ol>
							<li v-for="(step, idx) in section.example.steps" :key="idx">{{ step }}</li>
						</ol>
					</div>
					<ul v-if="section.bullets" class="blog-list">
						<li v-for="(bullet, idx) in section.bullets" :key="idx">{{ bullet }}</li>
					</ul>
				</section>
			</article>

			<nav class="blog-footer-nav" aria-label="Blog navigation">
				<SiteLink class="inline-link" to="/research#blogs">All blogs</SiteLink>
				<SiteLink class="inline-link" to="/research#experiments"
					>Browse experiments <Icon name="next"
				/></SiteLink>
			</nav>

			<section v-if="otherPosts.length" class="lab-section">
				<div class="section-head">
					<h2>More posts</h2>
				</div>
				<SiteLink
					v-for="item in otherPosts"
					:key="item.slug"
					v-sheen
					class="blog-row"
					:to="'/blog/' + item.slug"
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
				<h1>Post not found</h1>
				<p class="copy">That blog post does not exist or moved.</p>
				<SiteLink class="inline-link" to="/research#blogs">Back to Blogs <Icon name="next" /></SiteLink>
			</PageIntro>
		</template>
	</div>
</template>
