import { ref } from 'vue';

export type SurfacePreset = 'spectral' | 'platinum' | 'champagne';

export interface SurfaceDefinition {
	label: string;
	/** 7 RGB triples (21 floats in 0..1): iceA, iceB, iceC, violet, warm, warmWhite, violetGlow. */
	shaderPalette: readonly number[];
	/** 9 CSS hex stops for the Canvas 2D still fallback. */
	stillHues: readonly string[];
}

export const SURFACES: Record<SurfacePreset, SurfaceDefinition> = {
	spectral: {
		label: 'Spectral',
		shaderPalette: [
			0.27, 0.42, 0.84, // iceA
			0.67, 0.85, 1.0, // iceB
			0.29, 0.43, 0.67, // iceC
			0.43, 0.19, 0.96, // violet
			1.0, 0.68, 0.45, // warm
			1.0, 0.87, 0.65, // warmWhite
			0.24, 0.04, 0.21, // violetGlow
		],
		stillHues: [
			'#333e73',
			'#4951b7',
			'#894ce2',
			'#bdcaff',
			'#9dd3ff',
			'#688dbc',
			'#596e91',
			'#dfac8f',
			'#ffcb87',
		],
	},
	platinum: {
		label: 'Platinum',
		shaderPalette: [
			0.24, 0.28, 0.36, // iceA
			0.8, 0.84, 0.9, // iceB
			0.42, 0.46, 0.54, // iceC
			0.54, 0.59, 0.68, // violet (cool steel)
			0.84, 0.87, 0.91, // warm (brushed silver)
			0.95, 0.97, 0.99, // warmWhite
			0.09, 0.1, 0.14, // violetGlow
		],
		stillHues: [
			'#262b36',
			'#3d4454',
			'#6c768a',
			'#cfd6e2',
			'#e6ebf3',
			'#9ca6b8',
			'#636d7f',
			'#b8c0ce',
			'#e2e6ee',
		],
	},
	champagne: {
		label: 'Champagne',
		shaderPalette: [
			0.28, 0.23, 0.36, // iceA
			0.84, 0.77, 0.72, // iceB
			0.5, 0.41, 0.35, // iceC
			0.58, 0.42, 0.58, // violet (muted plum)
			0.96, 0.76, 0.5, // warm (brushed gold)
			0.99, 0.91, 0.76, // warmWhite
			0.18, 0.09, 0.13, // violetGlow
		],
		stillHues: [
			'#2e2638',
			'#4f3e59',
			'#8a6b88',
			'#decbb8',
			'#f1e1cc',
			'#c7a67d',
			'#8c7153',
			'#dfb784',
			'#f6d5a4',
		],
	},
};

export const SURFACE_KEYS = Object.keys(SURFACES) as SurfacePreset[];

export function surfaceVector(name: SurfacePreset): Float32Array {
	return new Float32Array(SURFACES[name].shaderPalette);
}

const STORAGE_KEY = 'danialh-surface';

function readStored(): SurfacePreset {
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (raw && raw in SURFACES) return raw as SurfacePreset;
	} catch {
		// Storage can be unavailable in private modes.
	}
	return 'spectral';
}

/** Shared across every horizon instance so hero and interior studies stay in sync. */
export const surface = ref<SurfacePreset>(typeof window === 'undefined' ? 'spectral' : readStored());

export function applySurface(name: SurfacePreset) {
	surface.value = name;
	if (typeof document !== 'undefined') {
		document.documentElement.dataset.surface = name;
	}
	try {
		window.localStorage.setItem(STORAGE_KEY, name);
	} catch {
		// Ignore storage errors.
	}
}
