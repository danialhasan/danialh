import { computed, ref, watchEffect } from 'vue';

export type ThemeMode = 'system' | 'light' | 'dark';

const STORAGE_KEY = 'danialh-theme';

function readStoredMode(): ThemeMode {
	if (typeof window === 'undefined') return 'system';
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (raw === 'light' || raw === 'dark' || raw === 'system') {
			return raw;
		}
	} catch {
		// ignore storage errors
	}
	return 'system';
}

function getSystemDark(): boolean {
	if (typeof window === 'undefined' || !window.matchMedia) return false;
	return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export const looks = ['liquid', 'signal', 'skyline', 'press'] as const;
export type Look = (typeof looks)[number];
const defaultLook: Look = 'liquid';
const look = ref<Look>(defaultLook);
export function selectLook(value: unknown) {
	look.value = looks.find((item) => item === value) ?? defaultLook;
	document.documentElement.dataset.look = look.value;
}
const themeMode = ref<ThemeMode>(readStoredMode());
const systemPrefersDark = ref<boolean>(getSystemDark());
let listenerAttached = false;

const isDark = computed(
	() =>
		look.value === 'liquid' ||
		(themeMode.value === 'system'
			? look.value === 'signal' || systemPrefersDark.value
			: themeMode.value === 'dark'),
);

function applyDomTheme(dark: boolean) {
	if (typeof document === 'undefined') return;
	document.documentElement.classList.toggle('dark', dark);
	document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
}

function ensureSystemListener() {
	if (listenerAttached || typeof window === 'undefined' || !window.matchMedia) {
		return;
	}
	const mq = window.matchMedia('(prefers-color-scheme: dark)');
	const handler = (event: MediaQueryListEvent) => {
		systemPrefersDark.value = event.matches;
	};
	mq.addEventListener('change', handler);
	listenerAttached = true;
}

export function initTheme() {
	selectLook(new URLSearchParams(window.location.search).get('look'));
	ensureSystemListener();
	watchEffect(() => applyDomTheme(isDark.value));
}

export function useTheme() {
	ensureSystemListener();

	const setThemeMode = (next: ThemeMode) => {
		themeMode.value = next;
		try {
			if (next === 'system') {
				window.localStorage.removeItem(STORAGE_KEY);
			} else {
				window.localStorage.setItem(STORAGE_KEY, next);
			}
		} catch {
			// ignore storage errors
		}
	};
	return { look, themeMode, setThemeMode, isDark };
}
