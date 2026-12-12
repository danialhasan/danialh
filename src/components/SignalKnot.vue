<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';
import { useTheme } from '@/composables/useTheme';
import Icon from './Icon.vue';

const canvas = ref<HTMLCanvasElement>();
const { isDark } = useTheme();
const variant = ref(0);
const forms = ['Trefoil', 'Orbit', 'Cinquefoil'];
let yaw = 0,
	pitch = 0,
	frame = 0;
let observer: ResizeObserver;

// Sweep a section around a torus knot using the tangent and two perpendicular axes.
function render() {
	const el = canvas.value;
	if (!el) return;
	const ctx = el.getContext('2d');
	if (!ctx) return;
	const scale = Math.min(2, window.devicePixelRatio);
	const size = (el.width = el.height = Math.round(el.clientWidth * scale));
	if (!size) return;
	const { sin, cos, PI, hypot } = Math;
	const [p, q] = [
		[2, 3],
		[3, 4],
		[2, 5],
	][variant.value];
	const light = !isDark.value;
	ctx.globalCompositeOperation = light ? 'multiply' : 'lighter';
	const a = 0.33 + pitch,
		b = -0.19 + yaw;
	const palette = Array.from({ length: 100 }, (_, i) =>
		light
			? 'hsla(' + (195 + i * 0.85) + ',88%,46%,.72)'
			: 'hsla(' + (163 + i * 1.22) + ',98%,74%,.80)',
	);
	for (let j = 0; j < 480; j++) {
		const t = (j * PI) / 240;
		const u = p * t,
			v = q * t;
		const radius = 1.74 + 0.74 * cos(v),
			dr = -0.74 * q * sin(v);
		const x = radius * cos(u),
			y = radius * sin(u),
			z = 0.94 * sin(v);
		const dx = dr * cos(u) - p * y,
			dy = dr * sin(u) + p * x,
			dz = 0.94 * q * cos(v);
		const len = hypot(dx, dy, dz),
			xy = hypot(dx, dy);
		ctx.fillStyle = palette[Math.round(49 + 49 * sin(u - 0.4))];
		for (let k = 0; k < 96; k++) {
			const s = (k * PI) / 48 + t * 2;
			const w = 0.57 + 0.055 * sin(s * 5 + v * 2);
			const h = (w * cos(s)) / xy,
				l = (w * sin(s)) / len;
			const X = x + dy * h + (dx * dz * l) / xy,
				Y = y - dx * h + (dy * dz * l) / xy,
				Z = z - xy * l;
			const depth = Z * cos(a) + Y * sin(a);
			const py = Y * cos(a) - Z * sin(a);
			const px = X * cos(b) + depth * sin(b);
			const d = depth * cos(b) - X * sin(b);
			const zoom = size / (6.65 - d * 0.36);
			const dot = zoom * (0.015 + 0.004 * d);
			ctx.globalAlpha = Math.min(1, (0.56 + 0.17 * d) * (0.8 + 0.2 * cos(s * 5)));
			ctx.fillRect(
				size * 0.5 + zoom * (px * 0.96 - py * 0.28),
				size * 0.5 + zoom * (py * 0.96 + px * 0.28),
				dot,
				dot,
			);
		}
	}
}
function requestRender() {
	cancelAnimationFrame(frame);
	frame = requestAnimationFrame(render);
}
function move(e: PointerEvent) {
	if (!canvas.value?.hasPointerCapture(e.pointerId)) return;
	yaw += e.movementX * 0.012;
	pitch += e.movementY * 0.012;
	requestRender();
}
function rotate(e: KeyboardEvent) {
	const direction = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(e.key);
	if (direction === -1) return;
	e.preventDefault();
	if (direction < 2) yaw += direction === 0 ? -0.16 : 0.16;
	else pitch += direction === 2 ? -0.16 : 0.16;
	requestRender();
}
function next() {
	variant.value = (variant.value + 1) % forms.length;
	pitch = yaw = 0;
	requestRender();
}
watch(isDark, requestRender);
onMounted(() => {
	observer = new ResizeObserver(requestRender);
	observer.observe(canvas.value!);
});
onUnmounted(() => {
	observer.disconnect();
	cancelAnimationFrame(frame);
});
</script>
<template>
	<figure class="knot">
		<canvas
			ref="canvas"
			tabindex="0"
			aria-label="3D knot. Drag or use the arrow keys to rotate."
			@keydown="rotate"
			@pointerdown="canvas?.setPointerCapture($event.pointerId)"
			@pointermove="move"
		/>
		<figcaption>
			<span>Drag to rotate</span
			><button type="button" aria-label="Change knot" @click="next">
				<Icon name="rotate" /><span aria-live="polite">{{ forms[variant] }}</span>
			</button>
		</figcaption>
	</figure>
</template>
<style scoped>
.knot {
	position: relative;
	min-width: 0;
}
canvas {
	display: block;
	width: 100%;
	aspect-ratio: 1;
	cursor: grab;
	touch-action: none;
}
canvas:focus-visible {
	outline-offset: -1px;
	outline: 2px solid var(--accent);
}
canvas:active {
	cursor: grabbing;
}
figcaption,
button {
	display: flex;
	align-items: center;
	gap: 0.6rem;
}
figcaption {
	justify-content: space-between;
	color: var(--muted);
	font: 12px var(--mono);
	margin-top: 2px;
}
button {
	color: var(--accent);
	padding: 10px 0;
}
button svg {
	width: 15px;
}
</style>
