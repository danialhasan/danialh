<script setup lang="ts">
import SiteLink from '@/components/SiteLink.vue';
import { defineAsyncComponent } from 'vue';
import { PROFILE, PROOF_ITEMS } from '@/data/profile';
import { useTheme } from '@/composables/useTheme';
import LiquidHorizon from '@/components/LiquidHorizon.vue';
import TorontoTime from '@/components/TorontoTime.vue';
import SocialLinks from '@/components/SocialLinks.vue';
import ResearchList from '@/components/ResearchList.vue';
import WorkshopPhotos from '@/components/WorkshopPhotos.vue';
import Icon from '@/components/Icon.vue';
const SignalKnot = defineAsyncComponent(() => import('@/components/SignalKnot.vue'));
const { look, isDark } = useTheme();
const stage = PROOF_ITEMS.find((item) => item.id === 'buildfuture-codex')!;
</script>
<template>
	<section class="hero">
		<img
			v-if="look === 'skyline'"
			class="city"
			:src="isDark ? '/media/toronto-night.webp' : '/media/toronto-day.webp'"
			alt=""
			fetchpriority="high"
			width="3200"
			height="1440"
		/>
		<div v-if="look === 'liquid'" class="wrap hero-copy">
			<div>
				<h1>
					<span>{{ PROFILE.name }}</span>
				</h1>
				<p class="copy">
					I build AI systems at <a :href="PROFILE.links.appear">Appear</a> and test models on real
					hardware. <br />Outside work, I advise founders at
					<a :href="PROFILE.links.hasanlabs">HasanLabs</a> and co-organize
					<a :href="PROFILE.links.tpi">Toronto Physical Intelligence</a> events.
				</p>
				<div class="hero-links">
					<SiteLink v-sheen class="lab-link" to="/research"
						>Open research <Icon name="next"
					/></SiteLink>
					<SiteLink class="inline-link" to="/writing"
						>Writing <Icon name="next"
					/></SiteLink>
					<SocialLinks />
				</div>
			</div>
			<TorontoTime />
		</div>
		<LiquidHorizon v-if="look === 'liquid'" />
		<div v-else class="wrap lead">
			<h1 v-if="look === 'press'">{{ PROFILE.name }}</h1>
			<div class="intro">
				<img
					v-if="look === 'skyline'"
					class="portrait"
					:src="PROFILE.portrait"
					alt=""
					width="80"
					height="80"
				/>
				<h1 v-if="look !== 'press'">Danial <span>Hasan</span></h1>
				<p>
					I build AI systems at <a :href="PROFILE.links.appear">Appear</a> and test models on real
					hardware. Outside work, I advise founders at
					<a :href="PROFILE.links.hasanlabs">HasanLabs</a> and co-organize
					<a :href="PROFILE.links.tpi">Toronto Physical Intelligence</a> events.
				</p>
				<SocialLinks />
			</div>
			<SignalKnot v-if="look === 'signal'" />
			<template v-if="look === 'press'">
				<SiteLink class="stage" to="/speaking"
					><img :src="stage.image" :alt="stage.imageAlt" /><span
						>Toronto Tech Week <Icon name="arrow" /></span
				></SiteLink>
				<div class="press-index">
					<SiteLink to="/research">Open research <Icon name="arrow" /></SiteLink>
					<SiteLink to="/writing">Writing <Icon name="arrow" /></SiteLink>
					<SiteLink to="/speaking">Workshops <Icon name="arrow" /></SiteLink>
				</div>
			</template>
		</div>
	</section>
	<div class="wrap home-sections">
		<ResearchList />
		<section class="method split" v-reveal>
			<div>
				<h2>How I test AI systems</h2>
				<p>
					Before I run an experiment, I write down what would prove me wrong. I publish the code,
					measurements, and failed predictions so you can check the results yourself.
				</p>
				<SiteLink class="inline-link" to="/research#protocol"
					>AI Science Protocol <Icon name="next"
				/></SiteLink>
			</div>
			<video
				controls
				playsinline
				preload="none"
				poster="/media/ai-science-protocol-poster.png"
				aria-label="AI Science Protocol explainer"
			>
				<source src="/media/ai-science-protocol-explainer.mp4" type="video/mp4" />
			</video>
		</section>
		<section v-if="look !== 'press'">
			<div class="section-head">
				<h2>Talks &amp; workshops</h2>
				<SiteLink class="inline-link" to="/speaking">Speaking <Icon name="next" /></SiteLink>
			</div>
			<WorkshopPhotos />
		</section>
	</div>
</template>
