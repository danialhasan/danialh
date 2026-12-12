<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
const props = defineProps<{ to: string }>();
const router = useRouter(),
	route = useRoute();
const target = computed(() => {
	const { path, query, hash } = router.resolve(props.to);
	return { path, query: { ...query, look: route.query.look }, hash };
});
</script>
<template>
	<RouterLink :to="target"><slot /></RouterLink>
</template>
