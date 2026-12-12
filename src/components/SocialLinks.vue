<script setup lang="ts">
import Icon from './Icon.vue';
import { PROFILE } from '@/data/profile';
const links = [
	['github', 'GitHub', PROFILE.links.github],
	['x', 'X', PROFILE.links.x],
	['linkedin', 'LinkedIn', PROFILE.links.linkedin],
	['mail', 'Email Danial', 'mailto:' + PROFILE.email],
] as const;
</script>
<template>
	<div class="socials">
		<a
			v-for="[icon, label, href] in links"
			:key="label"
			:href="href"
			rel="me"
			:title="label"
			:aria-label="label"
			><Icon :name="icon"
		/></a>
	</div>
</template>
