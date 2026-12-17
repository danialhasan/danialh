import type { Directive } from 'vue';

const sheenHandlers = new WeakMap<HTMLElement, (event: PointerEvent) => void>();

/**
 * `v-sheen`: tracks pointer coordinates inside an element as `--mx` / `--my`
 * so CSS can render a subtle cursor-tracking specular sheen and edge glint.
 */
export const vSheen: Directive<HTMLElement> = {
	mounted(el) {
		el.classList.add('sheen');
		const move = (event: PointerEvent) => {
			const rect = el.getBoundingClientRect();
			el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
			el.style.setProperty('--my', `${event.clientY - rect.top}px`);
		};
		sheenHandlers.set(el, move);
		el.addEventListener('pointermove', move, { passive: true });
	},
	unmounted(el) {
		const move = sheenHandlers.get(el);
		if (move) el.removeEventListener('pointermove', move);
	},
};
