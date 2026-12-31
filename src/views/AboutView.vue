<script setup lang="ts">
import SiteLink from '@/components/SiteLink.vue';
import { PROFILE } from '@/data/profile';
import SocialLinks from '@/components/SocialLinks.vue';
</script>
<template>
	<div class="wrap inside">
		<header class="bio">
			<img :src="PROFILE.portrait" alt="Danial Hasan" width="800" height="800" />
			<div>
				<h1>About me</h1>
				<p class="copy">
					I’m Danial, an applied AI engineer and independent researcher based in Toronto. I work on
					AI systems at <a :href="PROFILE.links.appear">Appear</a> and advise founders through
					<a :href="PROFILE.links.hasanlabs">HasanLabs</a>.
				</p>
				<SocialLinks />
			</div>
		</header>
		<section class="topics" v-reveal>
			<h2>Advisory &amp; engineering</h2>
			<div class="copy">
				<p>
					Through <a :href="PROFILE.links.hasanlabs">HasanLabs</a>, I advise founders and
					engineering teams on AI architecture, real-world evaluations, and verified delivery
					workflows. Previously, I co-founded <a :href="PROFILE.links.remedys">Remedys.ai</a> and
					built <a :href="PROFILE.links.squad">Squad</a>.
				</p>
				<p>
					I <SiteLink to="/work">work directly with teams</SiteLink> to find where a project gets
					stuck, design a measurable fix, and ship it cleanly.
				</p>
			</div>
		</section>
		<section class="topics" v-reveal>
			<h2>Open research</h2>
			<div class="copy">
				<p>
					I study how models behave, how to run them faster on GPUs, and how to tell when a coding
					agent has found a shortcut in a benchmark. I publish my experiments, including the ones
					that fail, in the <SiteLink to="/research">Open Research Lab</SiteLink>.
				</p>
			</div>
		</section>
		<section class="topics" v-reveal>
			<h2>In Toronto</h2>
			<div class="copy">
				<p>
					I co-organize <a :href="PROFILE.links.tpi">Toronto Physical Intelligence</a> and host
					hands-on <SiteLink to="/speaking">AI and robotics events and workshops</SiteLink> in
					Toronto where engineers build on real hardware and test systems in the open.
				</p>
			</div>
		</section>
	</div>
</template>
