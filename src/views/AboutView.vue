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
					I’m Danial, an applied AI engineer based in Toronto. I’m a member of the technical staff
					at <a :href="PROFILE.links.appear">Appear</a> and a co-founder of
					<a :href="PROFILE.links.remedys">Remedys.ai</a>.
				</p>
				<SocialLinks />
			</div>
		</header>
		<section class="topics" v-reveal>
			<h2>What I build</h2>
			<div class="copy">
				<p>
					At Remedys.ai, I lead applied AI and engineering. I’m building
					<a :href="PROFILE.links.squad">Squad</a>, where engineers can work alongside coding agents
					and inspect the evidence behind each change.
				</p>
				<p>
					I also <SiteLink to="/work">work with engineering teams</SiteLink> to find where a project
					gets stuck, choose a change we can measure, and ship it together.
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
					I host <SiteLink to="/speaking">workshops and community events</SiteLink> where we work
					through real code and learn how to check what an agent has done.
				</p>
			</div>
		</section>
	</div>
</template>
