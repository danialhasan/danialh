<script setup lang="ts">
import { ref } from 'vue';
import { PROOF_ITEMS, type ProofItem } from '@/data/profile';
import Icon from './Icon.vue';

const photos = PROOF_ITEMS.filter(
	(item) => item.image && !item.imagePosition?.includes('object-contain'),
);
const viewer = ref<HTMLDialogElement>();
const selected = ref<ProofItem>();

function show(photo: ProofItem) {
	selected.value = photo;
	viewer.value?.showModal();
}
</script>
<template>
	<div class="photos">
		<figure v-for="photo in photos" v-reveal :key="photo.id">
			<button type="button" :aria-label="'Enlarge ' + photo.org + ' photo'" @click="show(photo)">
				<img :src="photo.image" :alt="photo.imageAlt" loading="lazy" />
			</button>
			<figcaption>{{ photo.org }} · {{ photo.tag }}</figcaption>
		</figure>
		<dialog ref="viewer" :aria-label="selected?.org" @click.self="viewer?.close()">
			<button type="button" aria-label="Close photo" @click="viewer?.close()">
				<Icon name="close" />
			</button>
			<figure v-if="selected">
				<img :src="selected.image" :alt="selected.imageAlt" />
				<figcaption>{{ selected.org }} · {{ selected.tag }}</figcaption>
			</figure>
		</dialog>
	</div>
</template>

<style scoped>
figure button {
	display: block;
	width: 100%;
	border-radius: var(--radius);
	overflow: hidden;
	cursor: zoom-in;
}
dialog {
	color: var(--ink);
	background: transparent;
	width: 100%;
	height: 100%;
	max-width: none;
	max-height: none;
}
dialog[open] {
	display: grid;
	place-items: center;
}
dialog::backdrop {
	background: color-mix(in srgb, var(--paper) 96%, transparent);
}
dialog button {
	position: absolute;
	right: 16px;
	top: 12px;
	padding: 12px;
}
.photos dialog figure img {
	width: auto;
	max-width: 92vw;
	height: auto;
	max-height: 76svh;
	aspect-ratio: auto;
}
</style>
