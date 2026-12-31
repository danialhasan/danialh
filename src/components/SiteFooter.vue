<script setup lang="ts">
import SiteLink from '@/components/SiteLink.vue';
import { PROFILE } from '@/data/profile';
import Icon from './Icon.vue';
import SocialLinks from './SocialLinks.vue';
</script>
<template>
	<footer class="wrap">
		<div class="footer-top">
			<a :href="'mailto:' + PROFILE.email"><span>{{ PROFILE.email }}</span> <Icon name="arrow" /></a>
			<SocialLinks />
		</div>
		<div class="footer-links">
			<span>© {{ new Date().getFullYear() }} Danial Hasan</span>
			<nav aria-label="Footer">
				<SiteLink
					v-for="label in ['Home', 'Research', 'Writing', 'Speaking', 'Work', 'About']"
					:key="label"
					:to="label === 'Home' ? '/' : '/' + label.toLowerCase()"
					>{{ label }}</SiteLink
				>
				<a :href="PROFILE.links.tpi">TPI Events</a>
				<a href="/llms.txt">llms.txt</a>
			</nav>
			<a href="#app" aria-label="Back to top"><Icon name="up" /></a>
		</div>
	</footer>
</template>
