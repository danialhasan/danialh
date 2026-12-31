<script setup lang="ts">
import PageIntro from '@/components/PageIntro.vue';
import TopicList from '@/components/TopicList.vue';
import Icon from '@/components/Icon.vue';
import WorkshopPhotos from '@/components/WorkshopPhotos.vue';
import { PROFILE, PROOF_ITEMS } from '@/data/profile';
import { SPEAKING_FORMATS, SPEAKING_TOPICS } from '@/data/site-pages';

const topics = SPEAKING_TOPICS;
const formats = SPEAKING_FORMATS;
</script>
<template>
	<div class="wrap inside">
		<PageIntro :phase="21">
			<h1>Speaking</h1>
			<p class="copy">
				I give talks and lead hands-on workshops on building, testing, and reviewing AI agents with
				engineering teams and researchers.
			</p>
			<a class="inline-link" :href="'mailto:' + PROFILE.email + '?subject=Speaking%20invitation'"
				>Invite me to speak <Icon name="arrow"
			/></a>
		</PageIntro>
		<WorkshopPhotos />
		<TopicList title="Topics" :items="topics" />
		<TopicList title="Formats" :items="formats" />
		<section class="topics">
			<h2>Past sessions</h2>
			<div>
				<article v-for="event in PROOF_ITEMS" :key="event.id">
					<span class="eyeline">{{ event.org }}</span>
					<h3>{{ event.title }}</h3>
					<p>{{ event.body }}</p>
					<img
						v-if="event.image && event.imagePosition?.includes('object-contain')"
						class="workshop-slide"
						:src="event.image"
						:alt="event.imageAlt"
						width="800"
						height="450"
						loading="lazy"
					/>
				</article>
				<a class="inline-link" :href="PROFILE.links.tpi"
					>Toronto Physical Intelligence on Luma <Icon name="arrow"
				/></a>
				<a class="inline-link" :href="PROFILE.links.workshop"
					>Intro to Harness Engineering on Luma <Icon name="arrow"
				/></a>
			</div>
		</section>
	</div>
</template>
