/** @type {import('tailwindcss').Config} */
export default {
	darkMode: 'class',
	content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
	theme: {
		extend: {
			fontFamily: {
				sans: [
					'Inter',
					'-apple-system',
					'BlinkMacSystemFont',
					'"Segoe UI"',
					'Roboto',
					'Helvetica',
					'Arial',
					'sans-serif',
				],
				mono: [
					'"JetBrains Mono"',
					'ui-monospace',
					'SFMono-Regular',
					'Menlo',
					'Monaco',
					'Consolas',
					'monospace',
				],
			},
			colors: {
				paper: '#fafaf8',
				surface: '#ffffff',
				ink: '#0f172a',
				charcoal: '#334155',
				slateMuted: '#64748b',
				hairline: '#e2e5ea',
				princeton: '#1e3a5f',
				cobalt: '#1d4ed8',
			},
		},
	},
	plugins: [],
};
