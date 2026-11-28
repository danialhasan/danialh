import { computed, ref } from 'vue';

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

const themeMode = ref<ThemeMode>(readStoredMode());
const systemPrefersDark = ref<boolean>(getSystemDark());
let listenerAttached = false;

const isDark = computed(() =>
	themeMode.value === 'system'
		? systemPrefersDark.value
		: themeMode.value === 'dark'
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
		if (themeMode.value === 'system') {
			applyDomTheme(event.matches);
		}
	};
	mq.addEventListener('change', handler);
	listenerAttached = true;
}

export function initTheme() {
	ensureSystemListener();
	applyDomTheme(isDark.value);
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
		applyDomTheme(isDark.value);
	};

	// First click from Auto immediately flips to the opposite of the active system theme.
	const cycleTheme = () => {
		if (themeMode.value === 'system') {
			setThemeMode(systemPrefersDark.value ? 'light' : 'dark');
		} else if (themeMode.value === 'dark') {
			setThemeMode(systemPrefersDark.value ? 'system' : 'light');
		} else {
			setThemeMode(systemPrefersDark.value ? 'dark' : 'system');
		}
	};

	const modeLabel = computed(() => {
		if (themeMode.value === 'system') return 'Auto';
		return themeMode.value === 'dark' ? 'Dark' : 'Light';
	});

	return {
		themeMode,
		isDark,
		modeLabel,
		setThemeMode,
		cycleTheme,
	};
}
