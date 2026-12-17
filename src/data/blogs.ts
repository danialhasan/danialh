export interface BlogSection {
	heading: string;
	paragraphs: string[];
	bullets?: string[];
	example?: {
		label: string;
		steps: string[];
	};
}

export interface BlogPost {
	slug: string;
	date: string;
	category: string;
	readTime: string;
	title: string;
	summary: string;
	sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
	{
		slug: 'four-days-shopify-nobu-and-real-work',
		date: '2026-12-15',
		category: 'Field Log',
		readTime: '3 min read',
		title: 'Four days across Toronto: a Shopify party, Nobu, and real work',
		summary:
			'I stepped away from my keyboard for two nights, talked with founders in person, and brought those lessons back to my code.',
		sections: [
			{
				heading: 'The Shopify party',
				paragraphs: [
					'Last week, I went to a Shopify party in Toronto instead of coding alone at home.',
					'I met builders and founders who want to work on physical AI and robotics in this city. Those talks turned into a real plan to start a Toronto robotics group in Q1.',
					'We already have our first hardware challenge in mind: mount a small robotic arm onto a robot vacuum base so it picks up items too big to suck and drops them into a trash bin. For the hard tier, the robot must press a foot-pedal trash can open and hold the lid up while it drops the item inside.',
					'One social evening created momentum that six more hours of solo engineering would never produce.',
				],
				example: {
					label: 'How it happened',
					steps: [
						'Input: Leave the desk and attend one founder event.',
						'Step: Ask builders what hardware problems they want to solve next.',
						'Output: Real co-organizers, partner leads, and a Q1 schedule.',
					],
				},
			},
			{
				heading: 'Dinner at Nobu',
				paragraphs: [
					'On Monday night, I joined a founders dinner at Nobu hosted by White Star Capital and Google.',
					'I sat next to a security founder whose team runs open-source AI models against live infrastructure 24 hours a day. Their goal is simple: break your system before someone else does.',
					'Other founders at the table kept returning to the same point. Writing code is fast now. Customer trust, security, and distribution are still hard.',
				],
			},
			{
				heading: 'The other stuff: open science and this site',
				paragraphs: [
					'Between those nights out, I ran two technical projects.',
					'First, I built a GPU scanner to test published spreadsheets against standard random number generators. Before scanning new papers, I tested the tool on 1,104 clean controls and got zero false alarms. Then I scanned 5,850 papers for under $2 in cloud GPU time and found three undisclosed matches.',
					'Second, I gave two different frontier models the same visual brief to rebuild this website with a fluted liquid-metal shader. Putting both live builds side by side made every design tradeoff obvious in seconds.',
				],
			},
			{
				heading: 'What I am keeping from these four days',
				paragraphs: [
					'Three simple rules stood out across all of it:',
				],
				bullets: [
					'Rest and social life are part of the work. Stepping away creates opportunities that solo grinding hides.',
					'Test every claim on real inputs. Real hardware, real papers, and real browsers expose weak ideas fast.',
					'Write in plain English. If a short active sentence cannot explain a result, I do not understand it yet.',
				],
			},
		],
	},
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
	return BLOG_POSTS.find((post) => post.slug === slug);
}
