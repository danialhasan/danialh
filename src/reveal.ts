import type { ObjectDirective } from 'vue';

// Animate once on entry. Content is visible by default, including deep links,
// restored scroll positions, reduced motion and browsers without observers.
let observer: IntersectionObserver;
export const reveal: ObjectDirective<HTMLElement> = {
	mounted(el) {
		if (
			document.documentElement.dataset.look !== 'liquid' ||
			!('IntersectionObserver' in window) ||
			window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
			el.getBoundingClientRect().top < window.innerHeight
		)
			return;
		observer ??= new IntersectionObserver(
			(entries, io) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					io.unobserve(entry.target);
					if (!entry.target.matches(':target, :focus-within'))
						entry.target.classList.add('arrived');
				}
			},
			{ rootMargin: '0px 0px 20px' },
		);
		observer.observe(el);
	},
	unmounted(el) {
		observer?.unobserve(el);
	},
};
