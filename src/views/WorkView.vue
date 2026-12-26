<script setup lang="ts">
import PageIntro from '@/components/PageIntro.vue';
import SiteLink from '@/components/SiteLink.vue';
import TopicList from '@/components/TopicList.vue';
import Icon from '@/components/Icon.vue';
import { PROFILE } from '@/data/profile';
import { WORK_HELP_AREAS, WORK_PRINCIPLES } from '@/data/site-pages';

const helpAreas = WORK_HELP_AREAS;
const principles = WORK_PRINCIPLES;
</script>
<template>
	<div class="wrap inside">
		<PageIntro :phase="7">
			<h1>Work with me</h1>
			<p class="copy">
				Through <a :href="PROFILE.links.hasanlabs">HasanLabs</a>, I advise founders and engineering
				teams on AI architecture, real-world evaluations, and verified delivery workflows.
			</p>
			<a class="inline-link" :href="'mailto:' + PROFILE.consultingEmail"
				>Email {{ PROFILE.consultingEmail }} <Icon name="arrow"
			/></a>
		</PageIntro>
		<TopicList title="What I help with" :items="helpAreas" />
		<TopicList title="How I work" :items="principles" />
		<section class="topics">
			<h2>Workshops</h2>
			<p class="copy">
				For a hands-on session with your team, see my
				<SiteLink to="/speaking">workshop topics and formats</SiteLink>.
			</p>
		</section>
	</div>
</template>
