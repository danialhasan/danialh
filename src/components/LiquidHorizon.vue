<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';
import { createSurface, drawStill } from '@/graphics/horizon';
import {
	SURFACES,
	SURFACE_KEYS,
	applySurface,
	surface as activeSurface,
	surfaceVector,
	type SurfacePreset,
} from '@/graphics/surface';

// Adaptive WebGL quality ladder: DPR cap steps down smoothly if frames run >24ms.
const QUALITY_DPR = [2, 1.5, 1] as const;

// Interior pages take one exposure at a particular point in the same animation.
const props = defineProps<{ study?: number }>();
const isStudy = props.study !== undefined;
const glass = ref<HTMLDivElement>();
const canvas = ref<HTMLCanvasElement>();
const still = ref<HTMLCanvasElement>();
const live = ref(false);
const paused = ref(false);
const reduced = ref(false);
const media = window.matchMedia('(prefers-reduced-motion: reduce)');
let renderer: ReturnType<typeof createSurface>;
let resize: ResizeObserver, intersection: IntersectionObserver;
let visible = true,
	frame = 0,
	seconds = props.study ?? 0,
	previous = 0,
	ribs = 12,
	quality = 0,
	frameEma = 16.7,
	frames = 0,
	lastDowngrade = 0;

// Position, pressure and scroll settle independently in the same time domain.
const position = [0.5, 0.5, 0, 0];
const target = [...position];
const velocity = [0, 0, 0, 0];
const palette = surfaceVector(activeSurface.value);
let paletteTarget = surfaceVector(activeSurface.value);

function snapPalette() {
	palette.set(paletteTarget);
}

function redrawStatic() {
	if (renderer) renderer.draw(seconds, ribs, position, palette);
	else if (still.value) drawStill(still.value, ribs, activeSurface.value);
}

function render(now: number) {
	frame = 0;
	if (isStudy || !renderer || !visible || document.hidden || paused.value || reduced.value) return;
	const dt = Math.min(0.033, (now - (previous || now)) / 1000);
	previous = now;
	seconds += dt;
	for (let i = 0; i < position.length; i++) {
		const frequency = i === 3 ? 11 : 16;
		const displacement = position[i] - target[i];
		const gradient = velocity[i] + frequency * displacement;
		const decay = Math.exp(-frequency * dt);
		position[i] = target[i] + (displacement + dt * gradient) * decay;
		velocity[i] = (velocity[i] - dt * frequency * gradient) * decay;
	}
	const blend = 1 - Math.exp(-dt * 4);
	for (let i = 0; i < palette.length; i++) {
		palette[i] += (paletteTarget[i] - palette[i]) * blend;
	}
	renderer.draw(seconds, ribs, position, palette);

	// Adaptive WebGL quality guard: step DPR cap down when frames run consistently long.
	const ms = dt * 1000;
	if (ms > 0) frameEma = frameEma * 0.94 + ms * 0.06;
	frames++;
	if (
		frames > 90 &&
		frameEma > 24 &&
		quality < QUALITY_DPR.length - 1 &&
		now - lastDowngrade > 2500
	) {
		quality++;
		lastDowngrade = now;
		frames = 0;
		size();
	}

	frame = requestAnimationFrame(render);
}

function sync() {
	cancelAnimationFrame(frame);
	reduced.value = media.matches;
	previous = 0;
	frames = 0;
	if (reduced.value || paused.value) {
		snapPalette();
		redrawStatic();
		return;
	}
	render(performance.now());
}

function size() {
	const { clientWidth: width, clientHeight: height } = glass.value!;
	if (!width || !height) return;
	ribs = isStudy ? 9 : width < 600 ? 7 : width < 950 ? 10 : 12;
	const dprCap = QUALITY_DPR[quality];
	const scale = Math.min(window.devicePixelRatio || 1, dprCap, Math.sqrt(1_400_000 / (width * height)));
	const el = renderer ? canvas.value! : still.value!;
	el.width = Math.round(width * scale);
	el.height = Math.round(height * scale);
	redrawStatic();
}

function setup() {
	renderer = createSurface(canvas.value!);
	live.value = !!renderer;
	size();
	sync();
}

function lost(event: Event) {
	event.preventDefault();
	renderer = undefined;
	live.value = false;
	size();
	sync();
}

function toggle() {
	paused.value = !paused.value;
	sync();
}

function chooseSurface(name: SurfacePreset) {
	applySurface(name);
}

function move(event: PointerEvent) {
	if (!frame) return;
	const rect = glass.value!.getBoundingClientRect();
	target[0] = (event.clientX - rect.left) / rect.width;
	target[1] = (rect.bottom - event.clientY) / rect.height;
	target[2] = 1;
}

function leave() {
	target[2] = 0;
}

function scroll() {
	if (visible) target[3] = Math.min(1, window.scrollY / window.innerHeight);
}

watch(activeSurface, (name) => {
	paletteTarget = surfaceVector(name);
	if (isStudy || !live.value || paused.value || reduced.value || !visible) {
		snapPalette();
		redrawStatic();
	}
});

onMounted(() => {
	setup();
	resize = new ResizeObserver(size);
	resize.observe(glass.value!);
	if (isStudy) return;
	intersection = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		scroll();
		sync();
	});
	intersection.observe(glass.value!);
	media.addEventListener('change', sync);
	window.addEventListener('scroll', scroll, { passive: true });
	document.addEventListener('visibilitychange', sync);
});

onUnmounted(() => {
	cancelAnimationFrame(frame);
	renderer?.dispose();
	resize.disconnect();
	intersection?.disconnect();
	media.removeEventListener('change', sync);
	window.removeEventListener('scroll', scroll);
	document.removeEventListener('visibilitychange', sync);
});
</script>

<template>
	<div
		ref="glass"
		class="horizon"
		:class="{ study: isStudy }"
		@pointermove="move"
		@pointerdown="move"
		@pointerleave="leave"
		@pointercancel="leave"
	>
		<canvas
			ref="canvas"
			v-show="live"
			aria-hidden="true"
			@webglcontextlost="lost"
			@webglcontextrestored="setup"
		/>
		<canvas ref="still" v-show="!live" aria-hidden="true" />
		<div v-if="!isStudy" class="wrap playback">
			<div class="surface-bar">
				<div class="surface-group" role="group" aria-label="Surface finish">
					<button
						v-for="key in SURFACE_KEYS"
						:key="key"
						type="button"
						class="surface-btn"
						:aria-pressed="activeSurface === key"
						@click="chooseSurface(key)"
					>
						{{ SURFACES[key].label }}
					</button>
				</div>
				<button
					v-if="live && !reduced"
					type="button"
					class="pause-btn"
					:aria-label="paused ? 'Play liquid metal animation' : 'Pause liquid metal animation'"
					@click="toggle"
				>
					<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
						<path v-if="paused" d="M4 2.5v11L13 8z" />
						<path v-else d="M4 3h2.5v10H4zm5.5 0H12v10H9.5z" />
					</svg>
				</button>
			</div>
		</div>
	</div>
</template>

<style scoped>
.horizon {
	position: relative;
	height: var(--horizon);
}
.study {
	position: absolute;
	pointer-events: none;
	right: 0;
	width: 34%;
	height: 100%;
	top: 0;
	mask-image: linear-gradient(transparent, #000 39%, #000 68%, transparent 97%),
		linear-gradient(to right, transparent, #000 17% 89%, transparent);
	mask-composite: intersect;
	opacity: 0.87;
}
@media (max-width: 800px) {
	.study {
		position: relative;
		width: 100%;
		height: clamp(78px, 22vw, 120px);
		margin: 24px auto -16px;
	}
}
canvas {
	display: block;
	width: 100%;
	height: 100%;
}
.playback {
	position: absolute;
	bottom: clamp(18px, 2.8svh, 34px);
	inset-inline: 0;
	display: flex;
	justify-content: flex-end;
	pointer-events: none;
}
.surface-bar {
	pointer-events: auto;
	display: inline-flex;
	align-items: center;
	gap: 6px;
	padding: 4px;
	background: #0b0d12cc;
	backdrop-filter: blur(10px);
	-webkit-backdrop-filter: blur(10px);
	border: 1px solid var(--edge);
	border-radius: 99px;
}
.surface-group {
	display: inline-flex;
	align-items: center;
	gap: 2px;
}
.surface-btn {
	font: 11px/1 var(--mono);
	letter-spacing: 0.04em;
	text-transform: uppercase;
	color: var(--muted);
	padding: 8px 11px;
	border: 0;
	background: transparent;
	border-radius: 99px;
	cursor: pointer;
	transition:
		color 150ms,
		background-color 150ms,
		box-shadow 150ms;
}
.surface-btn:hover {
	color: var(--ink);
}
.surface-btn[aria-pressed='true'] {
	color: var(--ink);
	background: rgb(255 255 255 / 9%);
	box-shadow: inset 0 0 0 1px var(--edge);
}
.pause-btn {
	display: grid;
	place-items: center;
	width: 30px;
	height: 30px;
	margin-left: 2px;
	background: transparent;
	border: 0;
	border-left: 1px solid var(--line);
	border-radius: 0 99px 99px 0;
	color: var(--body);
	cursor: pointer;
	transition: color 150ms;
}
.pause-btn:hover {
	color: var(--ink);
}
@media (max-width: 680px) {
	.playback {
		justify-content: center;
	}
	.surface-btn {
		padding: 7px 9px;
		font-size: 10px;
	}
}
</style>
