<script setup lang="ts">
defineProps<{ title: string; items: Array<{ title: string; body: string }> }>();
</script>
<template>
	<section class="topics" v-reveal>
		<h2>{{ title }}</h2>
		<div>
			<article v-for="item in items" :key="item.title">
				<h3>{{ item.title }}</h3>
				<p>{{ item.body }}</p>
			</article>
		</div>
	</section>
</template>
