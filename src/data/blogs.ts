export interface BlogSection {
	heading: string;
	paragraphs: string[];
	bullets?: string[];
	example?: {
		label: string;
		steps: string[];
	};
}

export interface BlogMedia {
	videoSrc: string;
	poster: string;
	caption: string;
	ariaLabel: string;
	ctaLabel?: string;
	ctaHref?: string;
}

export interface BlogPost {
	slug: string;
	date: string;
	category: string;
	readTime: string;
	title: string;
	summary: string;
	media?: BlogMedia;
	sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
	{
		slug: 'open-physical-ai-stack-2027',
		date: '2026-12-21',
		category: 'Physical AI',
		readTime: '5 min read',
		title: 'The 2027 Open-Source Physical AI Stack',
		summary:
			'Trace frontier home and factory robot chores across 8 open-source layers to see what commoditizes next year and where real engineering value sits.',
		media: {
			videoSrc: '/media/robotics/open-physical-ai-stack-2027.mp4',
			poster: '/research/stack-2027-film-poster.png',
			caption:
				'48-second explainer film built with HyperFrames, weaving real lab receipts from visloc-rs, better-mujoco Phase 6 AVBD, Butterfly v3A and v3B, and Roborock handoff verification.',
			ariaLabel: 'The 2027 Open-Source Physical AI Stack explainer film',
			ctaLabel: 'Open the interactive 8-layer guide (/stack-2027/)',
			ctaHref: '/stack-2027/',
		},
		sections: [
			{
				heading: 'Why start from a full chore instead of a model benchmark',
				paragraphs: [
					'Most robotics discussions start with a policy name or a short demo clip. A 10-second pick-and-place clip hides the real failure modes that stop a home or factory robot from finishing a 5-minute chore.',
					'I mapped three complete physical workloads from raw pixels to verified completion: folding laundry into a 3-tier dresser, clearing a cluttered den before starting a Roborock vacuum, and routing a wire harness into a server chassis.',
					'When you break a full chore into 8 connected layers and attach real open-source repos and hardware receipts to each step, the 2027 landscape splits cleanly in half.',
				],
				example: {
					label: 'How the 8-layer signal chain works',
					steps: [
						'Input: Raw color cameras, stereo views, IMU readings, and a plain-English goal.',
						'Step: Pass typed contracts across 8 layers: Capture -> Simulation -> Motion Policy -> Live Perception -> 4D Spatial Memory -> Task Reasoning -> Control & Hardware -> Evaluation.',
						'Output: Either a verified finished chore (like 130/130 towel vertices inside the assigned drawer closed flush to 0.000017 mm) or an explicit hold with a clear reason.',
					],
				},
			},
			{
				heading: 'Layers 0 to 3 are commoditizing fast',
				paragraphs: [
					'Four layers that felt impossible two years ago now have strong open-source code under MIT or Apache-2.0 licenses. You should stand on these tools first instead of rebuilding them from scratch.',
					'In Capture and Mapping (Layer 0), open tools like LingBot-Map (~20 FPS depth from one camera) and visloc-rs (Rust stereo VO + IMU + sparse pose graph) already reconstruct rooms and city blocks. In our downtown Toronto 3-drone simulation from 55 Mercer Street to The Well, visloc-rs linked 44 loops, cut pooled error from 0.971 m to 0.572 m, and rejected 6/6 injected outlier loops.',
					'In Simulation (Layer 1), GPU and Rust engines like Newton and better-mujoco make contact rollouts cheap. Our clean-room Phase 6 AVBD soft-body solver ran cloth at 1.12x and soft boxes at 6.72x MuJoCo 4.1.0 on an Apple M2 Pro while cutting drawstring cord stretch 4.57x over plain VBD.',
					'In Motion Policies (Layer 2) and Live Perception (Layer 3), Hugging Face LeRobot (now with persistent language memory, tool calls, and automatic episode annotation) and NVIDIA SceneFields (9.73 ms stereo-to-ESDF collision fields on RTX 6000 Ada) turn short skills and surface depth into reusable building blocks.',
				],
			},
			{
				heading: 'Layers 4 to 7 hold the real 2027 bottlenecks',
				paragraphs: [
					'Open building blocks do not finish a long-horizon chore on their own. Four hard problems still separate viral demos from robots people trust every day:',
				],
				bullets: [
					'Automated Real -> Sim -> Failure-Data -> Real loops: Replaying a field drop inside simulation, generating recovery traces, and testing the fix on the same hardware.',
					'4D spatial memory (Layer 4): Remembering where an object went when it leaves camera view, and knowing when a record is stale instead of guessing.',
					'Verified handoffs and exception handling (Layers 5 and 7): Answering "Can the next machine start?" In our den benchmark, a brittle upright check passed 0/20 missions even after storing 100/100 objects, while a pose-invariant floor-clearance verifier passed 20/20 with 0 unsafe vacuum starts.',
					'Compact, stable hardware (Layer 6): Fitting under a 720 mm oak desk without tipping over at full reach. Unconstrained free-body simulation proved +200 mm retractable outriggers cut forward pitch from a 49.88 deg tip-over down to 0.0011 deg.',
				],
			},
			{
				heading: 'Reuse Open-Source vs. Build From Scratch',
				paragraphs: [
					'Inside the interactive guide at /stack-2027/, every one of the 24 workload-by-layer cells gives you two parallel paths.',
					'Reuse Open-Source tells you which open-source repo or checkpoint gets you to a working outcome fastest today. Build From Scratch gives you one small bounded exercise to write once so you keep real engineering intuition.',
					'Every lab number in the guide and the explainer film above is loaded programmatically from raw JSON receipts and checked by an independent audit script.',
				],
			},
		],
	},
	{
		slug: 'compact-home-robot-simulation-pov',
		date: '2026-12-21',
		category: 'Field Log',
		readTime: '4 min read',
		title: 'Modeling a compact home robot from its own cameras',
		summary:
			'Seeing a simulation only from a third-person camera hides what makes manipulation hard. Adding live head stereo, dual wrist cameras, 360-degree LiDAR, and real cloth physics exposes every constraint.',
		media: {
			videoSrc: '/media/robotics/v3b-robot-pov-avbd.mp4',
			poster: '/research/v3b-robot-pov-poster.png',
			caption:
				'Butterfly v3B (52 s): real Phase 6 AVBD 130-vertex cloth folding and middle-drawer put-away with live head stereo, left and right wrist cameras, 112,320 real mj_ray LiDAR rays, and Wireless Fleet Bus telemetry.',
			ariaLabel: 'Butterfly v3B Robot POV simulation',
			ctaLabel: 'Inspect all Butterfly v3B metrics and contact sheets',
			ctaHref: '/research#butterfly-v3b-robot-pov-avbd',
		},
		sections: [
			{
				heading: 'Why third-person demos lie to the builder',
				paragraphs: [
					'When you watch a robot simulation from a floating third-person camera, every obstacle, towel corner, and drawer lip looks obvious. The robot does not have that camera.',
					'A real home robot only sees through its onboard stereo head, narrow wrist cameras that get blocked by its own fingers and arms, a low 2D LiDAR ring, and joint or contact limits.',
					'Once we mounted a live Robot POV edge rail directly beside the third-person view in Butterfly v3B, sensor blind spots became obvious immediately. You can watch the white shoulder links frame the head stereo view, see both wrist cameras lock onto the striped towel corners at pinch time, and watch the 72-ray Base LiDAR trace the oak desk legs and dresser walls.',
				],
			},
			{
				heading: 'Four iterations from floor handoff to real soft cloth',
				paragraphs: [
					'Each version isolated one physical risk instead of faking a flashy demo:',
				],
				bullets: [
					'v1 (Handoff verification): Proved that checking pose-invariant floor clearance instead of upright shelf orientation moved completed Roborock handoffs from 0/20 to 20/20 with 0 unsafe starts.',
					'v2 (Compact Robot Home): Replaced a tall rigid post with a 2-stage telescoping mast, a spring-loaded cable reel, and collar tolerances. The folded robot parked at 491.3 mm under a 720 mm desk, and tight collars cut tip deflection 10.1x (7.48 mm to 0.74 mm).',
					'v3A (Dual-arm stability): Modeled a butterfly-folding dual-arm chassis in unconstrained free-body physics. At full reach, retracted supports pitched over to 49.88 deg, while +200 mm front outriggers held 0.0011 deg with 23.66 N rear contact force matched across better-mujoco and MuJoCo 4.1.0.',
					'v3B (Real AVBD cloth + Robot POV): Coupled our clean-room Rust Phase 6 AVBD solver with 130 cloth vertices, zero pins, and zero welds. High-friction pads (mu=1.7) lifted the towel 131.09 mm and half-folded it to 1.91 mm edge offset, while the identical-command low-friction control (mu=0.05) slipped at 1.80 mm. All 130 vertices entered the middle drawer and closed flush to 0.000017 mm.',
				],
			},
			{
				heading: 'Why robot-to-robot wireless telemetry changes debugging',
				paragraphs: [
					'Humans have to look across a room or talk out loud to coordinate. Robots on a local wireless mesh can exchange exact geometric states and sensor confirmations instantaneously.',
					'In v3B, the right-hand Fleet Bus logs every concrete handoff milestone from the same simulation clock: undock clearance (219.9 mm), outrigger lock (+200 mm), dual wrist pinch, head-cam fold offset (1.91 mm), drawer travel (302.0 mm), 130/130 vertices contained, flush close (0.000017 mm), and final Roborock floor-clear authorization.',
				],
				example: {
					label: 'How Robot POV inspection catches sensor blind spots early',
					steps: [
						'Input: Recorded joint states and 130 AVBD cloth vertex coordinates at every 0.002 s step.',
						'Step: Render head_stereo_left, left_wrist_cam, right_wrist_cam, and 72 horizontal mj_ray Base LiDAR rays side-by-side with the third-person camera.',
						'Output: Every occlusion, wrist-angle crop, and LiDAR shadow shows up immediately so sensor placement can be tuned before cutting hardware.',
					],
				},
			},
			{
				heading: 'Honest simulation limits',
				paragraphs: [
					'Simulation does not prove physical hardware reliability. In v3B, the folding poses are scripted, the horizontal base drive is guided, and AVBD samples contact at discrete cloth vertices rather than continuous woven threads.',
					'The point of the sim is to kill bad geometry, tipping failures, and blind camera mounts in minutes before spending money and weeks on physical parts.',
				],
			},
		],
	},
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
