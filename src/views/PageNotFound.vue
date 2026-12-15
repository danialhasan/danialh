<script setup lang="ts">
import PageIntro from '@/components/PageIntro.vue';
import SiteLink from '@/components/SiteLink.vue';
</script>
<template>
	<div class="wrap inside">
		<PageIntro :phase="28">
			<h1>Page not found</h1>
			<p class="copy">
				Go to the <SiteLink to="/">homepage</SiteLink> or browse the
				<SiteLink to="/research">research archive</SiteLink>.
			</p>
		</PageIntro>
	</div>
</template>
