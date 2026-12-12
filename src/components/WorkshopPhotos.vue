<script setup lang="ts">
import { PROOF_ITEMS } from '@/data/profile';
</script>
<template>
	<div class="photos">
		<figure
			v-for="photo in PROOF_ITEMS.filter(
				(item) => item.image && !item.imagePosition?.includes('object-contain'),
			)"
			:key="photo.id"
		>
			<img :src="photo.image" :alt="photo.imageAlt" loading="lazy" />
			<figcaption>{{ photo.org }} · {{ photo.tag }}</figcaption>
		</figure>
	</div>
</template>
