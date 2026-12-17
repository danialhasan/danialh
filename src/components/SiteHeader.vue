<script setup lang="ts">
import SiteLink from '@/components/SiteLink.vue';
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useTheme, looks, type Look } from '@/composables/useTheme';
import Icon from './Icon.vue';

const { look, themeMode, setThemeMode } = useTheme();
const links = ['Research', 'Writing', 'Speaking', 'About'];
const modes = ['system', 'light', 'dark'] as const;
const open = ref<'menu' | 'style' | null>(null);
const header = ref<HTMLElement>();
const stylesButton = ref<HTMLButtonElement>();
const menuButton = ref<HTMLButtonElement>();
const route = useRoute(),
	router = useRouter();
function dismiss() {
	if (open.value) (open.value === 'menu' ? menuButton : stylesButton).value?.focus();
	open.value = null;
}
function outside(e: Event) {
	if (!header.value?.contains(e.target as Node)) open.value = null;
}
onMounted(() => {
	document.addEventListener('pointerdown', outside);
	document.addEventListener('focusin', outside);
});
onUnmounted(() => {
	document.removeEventListener('pointerdown', outside);
	document.removeEventListener('focusin', outside);
});
watch(
	() => route.fullPath,
	() => (open.value = null),
);
async function toggleMenu() {
	if (open.value === 'menu') return dismiss();
	open.value = 'menu';
	await nextTick();
	header.value?.querySelector<HTMLAnchorElement>('nav a')?.focus();
}
function changeLook(value: Look) {
	dismiss();
	router.push({ path: route.path, query: { ...route.query, look: value }, hash: route.hash });
}
</script>
<template>
	<header ref="header" class="masthead wrap" @keydown.esc="dismiss">
		<SiteLink to="/" class="logo" aria-label="Danial Hasan home" @click="open = null">
			<img v-if="look === 'liquid'" src="/platinum.svg" alt="" width="43" height="30" />
			<svg v-else width="52" height="38" viewBox="0 0 54 38" fill="currentColor" aria-hidden="true">
				<path
					fill-rule="evenodd"
					d="M19 1h7v35h-7v-2.8c-1.9 2.3-4.4 3.4-7.6 3.4C5 36.6 0 31.1 0 23.5S5 10.4 11.4 10.4c3.2 0 5.7 1.1 7.6 3.4V1zm-6 15.6c-3.7 0-6 2.9-6 6.9s2.3 6.9 6 6.9c3.6 0 6.1-2.9 6.1-6.9s-2.5-6.9-6.1-6.9Z"
				/>
				<path
					d="M29 1h7v13c2-2.5 4.4-3.6 7.6-3.6 5.5 0 9.4 3.6 9.4 10.2V36h-7V22c0-3.6-1.6-5.3-4.6-5.3-3.1 0-5.4 2.1-5.4 6v13h-7Z"
				/>
			</svg>
		</SiteLink>
		<nav :class="{ expanded: open === 'menu' }" aria-label="Main" id="mainnav">
			<SiteLink
				v-for="link in links"
				:key="link"
				:to="'/' + link.toLowerCase()"
				@click="open = null"
				>{{ link }}</SiteLink
			>
		</nav>
		<div class="actions">
			<SiteLink v-sheen to="/work" class="contact" @click="open = null"
				>Work with me <Icon name="arrow"
			/></SiteLink>
			<button
				v-if="look !== 'liquid'"
				ref="stylesButton"
				class="toggle"
				aria-label="Change site appearance"
				title="Change site appearance"
				:aria-expanded="open === 'style'"
				aria-controls="stylemenu"
				@click="open = open === 'style' ? null : 'style'"
			>
				<Icon name="palette" />
			</button>
			<button
				ref="menuButton"
				class="toggle mobile"
				aria-label="Toggle navigation"
				:aria-expanded="open === 'menu'"
				aria-controls="mainnav"
				@click="toggleMenu"
			>
				<Icon :name="open === 'menu' ? 'close' : 'menu'" />
			</button>
		</div>
		<div id="stylemenu" v-if="look !== 'liquid'" v-show="open === 'style'" class="chooser">
			<p>Site design</p>
			<button
				v-for="item in looks"
				:key="item"
				:aria-pressed="look === item"
				@click="changeLook(item)"
			>
				<span :class="item"></span>{{ item === 'liquid' ? 'Liquid Metal' : item }}
				<Icon v-if="look === item" name="check" />
			</button>
			<div role="group" aria-label="Color mode">
				<button
					v-for="mode in modes"
					:key="mode"
					:aria-pressed="themeMode === mode"
					@click="setThemeMode(mode)"
				>
					{{ mode === 'system' ? 'Auto' : mode }}
				</button>
			</div>
		</div>
	</header>
</template>
