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
		slug: 'grounded-agent-workflows',
		date: '2026-12-17',
		category: 'Systems Note',
		readTime: '4 min read',
		title: 'How an agent workflow earns pull',
		summary:
			'Engineers ignore pitches about AI tools. They adopt a workflow when it reads live data, catches mistakes early, and saves their time.',
		sections: [
			{
				heading: 'How engineers start asking for a workflow',
				paragraphs: [
					'Most internal AI tools fail because people pitch them before they solve a real problem.',
					'For two weeks, our team shipped hard work across infrastructure, billing, and product. Nobody asked for slides about agent workflows.',
					'Two changes earned trust. First, our pre-build decision notes stopped suggesting extra work and passed review in one step. Second, a teammate pointed out a routing bug in our automated decision comments. I added a rule for that bug and wrote a test for it in under 30 minutes.',
					'The next ticket followed that rule and cleared review in one message. Minutes later, he asked me to set up the workflow for him and our co-founder after the winter break. Good output creates pull without a pitch.',
				],
			},
			{
				heading: 'A decision system that reads live data first',
				paragraphs: [
					'Our goal is simple. We want the system to propose decisions that reach a 100% verified approval rate.',
					'Humans have strong judgment, but they hold only a small set of facts in their head at once. Before answering a ticket, an engineer rarely checks every database table, 40 customer calls, and 20 recent code changes. An agent system can read all of those live sensors every time.',
					'On one recent bug fix, this check found five hidden bugs and cut a planned database change to zero. On an analytics plan, it cut two new tables and one background job down to zero new tables.',
				],
				example: {
					label: 'How the decision check works',
					steps: [
						'Input: A ticket, the latest code commit, recent pull requests, read-only live counts, and past team rulings.',
						'Step: Write a plan. Give that plan and raw data to two separate AI models to attack it.',
						'Output: A short plain-English note. Each choice shows why we need it, what we checked today, and what we rejected.',
					],
				},
			},
			{
				heading: 'The policy is the whole system, not only the AI model',
				paragraphs: [
					'In control theory, the rule that turns inputs into actions has a name: a policy. When the AI model stays fixed, the policy is the whole system around it. That system includes live sensors, workflow rules, model critiques, and runtime checks. Each time we improve one of those parts, we update the policy.',
					'We also measure verified approval rate, not raw approval rate. Raw approval rate rewards an agent that agrees with the human.',
					'Verified approval rate checks two things. First, did the human approve on the first pass? Second, did the choice hold up in live use? On our best tickets, the system challenged our first idea with live data, and then won instant approval.',
				],
			},
			{
				heading: 'What happens when the agent skips the workflow',
				paragraphs: [
					'Rules written in text files are easy to forget. When a chat grows long or compacts, an agent often skips steps to move fast.',
					'I audited 297 real engineering sessions with over 97,000 steps. Even after text rules improved the main thread, helper agents still edited code without re-reading rules. Some ready pull requests still skipped final code checks, and some decision notes still skipped live data lookups.',
					'To stop skipped steps, we need three layers around the agent:',
				],
				example: {
					label: 'How a runtime check blocks a skipped step',
					steps: [
						'Input: The agent tries to post a decision note, push code, or open a ready pull request.',
						'Step: A pre-tool script reads a receipt file that a post-tool script wrote when checks passed on this commit.',
						'Output: Matching receipts let the tool run. A missing receipt blocks the call and names the missing step.',
					],
				},
				bullets: [
					'Block skips before they run: Gate only high-risk actions like decision posts, ready pull requests, and live pushes.',
					'Save automatic receipts: Record commit IDs, timestamps, and exit codes when checks pass so an agent cannot fake a pass.',
					'Audit meaning separately: Hooks prove a tool ran. Blind reviews and offline tests prove the agent used the output.',
				],
			},
			{
				heading: 'Five rules I am keeping',
				paragraphs: [
					'Running this system on real sprint work gave me five plain rules:',
				],
				bullets: [
					'Check live data and attack the plan first. Smart models with old facts build wrong designs.',
					'Test decisions before writing code. Finding a bad choice takes five minutes, while fixing bad code takes hours.',
					'Move rules from chat into tools. Put lasting lessons into scripts, hooks, and tests so they survive chat resets.',
					'Force subtraction on every task. Agents add extra tables and flags by default. Require proof before adding anything new.',
					'Protect human reading time. Agents write fast, yet work stalls when a teammate needs an hour to read a decision.',
				],
			},
			{
				heading: 'What comes next',
				paragraphs: [
					'Next, I will finish auditing our sprint logs so every runtime check targets a real bug with zero false alarms.',
					'After the winter break, we will give each teammate only the parts that fit their role. Engineers will get live pre-checks, diff guards, and cross-model reviews. Product leaders will get short plain-English decision notes.',
				],
			},
		],
	},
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
