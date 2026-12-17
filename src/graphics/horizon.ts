import fragment from './horizon.frag?raw';
import { SURFACES, type SurfacePreset } from './surface';

const vertex = `#version 300 es
void main() {
	vec2 p = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
	gl_Position = vec4(p, 0., 1.);
}`;

export function createSurface(canvas: HTMLCanvasElement) {
	const gl = canvas.getContext('webgl2', {
		alpha: false,
		antialias: false,
		depth: false,
		powerPreference: 'low-power',
	});
	if (!gl) return;
	const program = gl.createProgram();
	if (!program) return;
	for (const [type, source] of [
		[gl.VERTEX_SHADER, vertex],
		[gl.FRAGMENT_SHADER, fragment],
	] as const) {
		const shader = gl.createShader(type);
		if (!shader) {
			gl.deleteProgram(program);
			return;
		}
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		gl.attachShader(program, shader);
		gl.deleteShader(shader);
	}
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
		if (!gl.isContextLost()) console.warn('Liquid horizon:', gl.getProgramInfoLog(program));
		gl.deleteProgram(program);
		return;
	}

	gl.useProgram(program);
	const uniform = (key: string) => gl.getUniformLocation(program, key);
	const resolution = uniform('resolution'),
		ribs = uniform('ribs'),
		time = uniform('time');
	const pointer = uniform('pointer'),
		scroll = uniform('scroll'),
		palette = uniform('palette');
	return {
		draw(seconds: number, count: number, [x, y, strength, offset]: number[], colors: Float32Array) {
			gl.viewport(0, 0, canvas.width, canvas.height);
			gl.uniform2f(resolution, canvas.width, canvas.height);
			gl.uniform1f(ribs, count);
			gl.uniform1f(time, seconds);
			gl.uniform3f(pointer, x, y, strength);
			gl.uniform1f(scroll, offset);
			gl.uniform3fv(palette, colors);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		},
		dispose: () => {
			gl.deleteProgram(program);
			gl.getExtension('WEBGL_lose_context')?.loseContext();
		},
	};
}

// A still made of narrow gradient strips. A separate canvas also works after
// context loss, when the browser can't give the WebGL canvas a 2D context.
export function drawStill(
	canvas: HTMLCanvasElement,
	ribs: number,
	preset: SurfacePreset = 'spectral',
) {
	const ctx = canvas.getContext('2d');
	if (!ctx) return;
	const { width, height } = canvas;
	const hues = SURFACES[preset].stillHues;
	for (let i = 0; i < width; i++) {
		const x = i / width;
		const center = (Math.floor(x * ribs) + 0.5) / ribs;
		const u = (x - center) * ribs * 2;
		const z = Math.sqrt(1.085 - u * u);
		const ray = x - (u * (0.36 - 0.09 / z)) / ribs;
		const bend = (0.01 + 0.058 * Math.sin(ray * 16)) * (1 - z) + 0.012 * Math.sin(u * 3 + 14 * ray);
		const crest = 0.97 - 0.45 * Math.min(1, ray * 1.98) + 0.028 * Math.cos(13 * ray) + bend;
		const tint = hues[Math.floor(center * hues.length)];
		const gradient = ctx.createLinearGradient(
			0,
			(crest - 0.61) * height,
			0,
			(crest + 0.39) * height,
		);
		const lit = center > 0.18;
		const fold = 0.047 * Math.sin(17 * ray);
		const edge = Math.max(0.1, Math.min(0.5, 0.35 - 3 * (ray - 0.24)));
		gradient.addColorStop(0, center > 0.29 ? tint : '#08090e');
		if (lit && center <= 0.29) {
			gradient.addColorStop(edge - 0.02, '#08090e');
			gradient.addColorStop(edge, '#dbcfff');
			gradient.addColorStop(edge + 0.04, tint);
		} else {
			gradient.addColorStop(0.19 + fold, lit ? '#16172e' : '#08090e');
			gradient.addColorStop(0.34 + fold, lit ? tint : '#08090e');
			gradient.addColorStop(0.44 + fold, lit ? '#ebefff' : '#08090e');
		}
		gradient.addColorStop(0.55, lit ? tint : '#141626');
		gradient.addColorStop(0.57, '#212338');
		gradient.addColorStop(0.58, lit ? tint : '#141626');
		gradient.addColorStop(0.59, '#3d4164');
		gradient.addColorStop(0.61, '#fffafa');
		gradient.addColorStop(0.62, '#a69bc1');
		gradient.addColorStop(0.63, '#07080b');
		gradient.addColorStop(0.68, '#080d1a');
		gradient.addColorStop(0.693, '#d9dcef');
		gradient.addColorStop(0.7, tint);
		gradient.addColorStop(0.75, '#07080b');
		ctx.fillStyle = gradient;
		ctx.fillRect(i, 0, 1, height);
		ctx.fillStyle = `rgba(5,7,12,${0.38 * (1.05 - z)})`;
		ctx.fillRect(i, 0, 1, height);
	}
	ctx.fillStyle = '#e5efff45';
	for (let i = 1; i < ribs; i++) ctx.fillRect(Math.round((i * width) / ribs), 0, 1, height);
}
