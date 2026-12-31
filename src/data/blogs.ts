export interface BlogFigure {
	src: string;
	alt: string;
	caption: string;
	width?: number;
	height?: number;
	aspect?: 'landscape' | 'portrait';
}

export interface BlogFigureGroup {
	layout: 'stack' | 'pair';
	items: BlogFigure[];
}

export interface BlogTable {
	headers: string[];
	rows: string[][];
}

export interface BlogSubSection {
	heading: string;
	paragraphs?: string[];
	figureGroups?: BlogFigureGroup[];
	ordered?: string[];
	bullets?: string[];
	afterParagraphs?: string[];
}

export interface BlogSection {
	heading: string;
	paragraphs: string[];
	quote?: string;
	table?: BlogTable;
	ordered?: string[];
	figureGroups?: BlogFigureGroup[];
	bullets?: string[];
	subsections?: BlogSubSection[];
	afterParagraphs?: string[];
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
	ogImage?: string;
	media?: BlogMedia;
	sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
	{
		slug: 'three-scales-of-physical-simulation',
		date: '2026-12-31',
		category: 'Physical AI',
		readTime: '6 min read',
		title: 'Three Scales of Physical Simulation',
		summary:
			'What three viral robotics demos in a single 48-hour stretch reveal about real-to-sim engineering, where physics breaks, and what happened when I rebuilt two of them from scratch in one afternoon.',
		ogImage: '/research/three-scales/zen-macro-dimm.jpg',
		sections: [
			{
				heading: 'Three viral clips, one simulation stack',
				paragraphs: [
					'Over a single 48-hour stretch in late December 2026, three independent robotics and simulation clips blew up on X:',
				],
				ordered: [
					'Aaron Ng (@localghost) scanned an entire multi-floor office and warehouse (Pantheon HQ) with LiDAR, cataloged every piece of furniture, remodeled each asset cleanly, and rigged the building in about a day of iterative passes so @mecha_corp\'s K9 robot can simulate whole-warehouse tasks.',
					'Zen Cao (@ZenCao2, robotagents.io) posted a three-minute 4K MuJoCo clip of robots inserting DDR5 RAM into a server motherboard, sliding GPU blades out of a datacenter rack, and plugging USB-C cables into a Mac Studio, complete with a live 100 Hz telemetry monitor mounted on the lab wall.',
					'Jan Hebein (@janhebein) used Claude, Python, build123d, and Blender to animate a matte-grey five-legged continuum spider robot climbing crates and picking up a red ball in a concrete test lab, shot like a handheld phone video.',
				],
				afterParagraphs: [
					'Most replies treated these clips as separate spectacles, or argued over the wrong questions ("No way MuJoCo renders like that," "I thought this was Boston Dynamics").',
					'Look closer at the frames and the engineering underneath. These are not competing styles. They are the three scales of one physical-AI simulation stack, and each one exposes a sharp engineering truth that only shows up when you rebuild it yourself.',
				],
			},
			{
				heading: '1. The Three-Scale Stack',
				paragraphs: [
					'Every useful physical-AI world breaks into three distinct scales with different geometry, solver, and authoring needs:',
				],
				table: {
					headers: ['Scale', 'Reference Demo', 'Primary Input', 'Core Technical Bottleneck'],
					rows: [
						[
							'Macro Building Scale',
							'Aaron Ng (@localghost, Pantheon HQ)',
							'iPhone / LiDAR scan -> cataloged & articulated furniture',
							'Turning messy multi-room point clouds into watertight shells, exact door swings, and rigged room furniture without weeks of manual modeling.',
						],
						[
							'Micro Hero-Bench Scale',
							'Zen Cao (@ZenCao2, robotagents.io)',
							'Sub-millimeter multi-part CAD + MuJoCo contact joints',
							'Simulating real snap-fit micro-mechanisms (hinged latches, rails, tight slot clearances) at 100 Hz while decoupling fast convex colliders from 100x denser PBR visuals.',
						],
						[
							'Embodied Robot Scale',
							'Jan Hebein (@janhebein, Pentapod Parkour)',
							'Modular parametric CAD (build123d) + instanced symmetry',
							'Closing the gap between weightless CGI curves and real torque-limited, finite-friction contact locomotion and grasping.',
						],
					],
				},
				afterParagraphs: [
					'The mistake most robotics teams make is picking one scale and faking the other two. Whole-building scans usually look great from five meters away and fall apart when a gripper approaches a 1 mm slot. High-detail CGI robots look like Hollywood footage while violating gravity, mass, and friction on every step.',
				],
			},
			{
				heading: '2. What Actually Makes Zen Cao\'s MuJoCo Look Real (And What People Miss)',
				paragraphs: [
					'Inspecting Zen\'s 4K clip frame-by-frame reveals why viewers refused to believe it was MuJoCo. It is not a secret MuJoCo OpenGL shader. It is strict dual-layer decoupling paired with four disciplined visual choices:',
				],
				ordered: [
					'Real micro-mechanical joints in MuJoCo, not static props. Look at the live wall monitor behind the xArm7 in his clip: it plots xArm7 Jaw mean (N), D1 Ejector (-36.90 deg), and M.2 Catch (mm) at 100 Hz. The white DIMM retention latches are real hinged bodies that physically rotate closed as the RAM stick seats.',
					'Fast convex physics colliders driving 100x denser CAD visuals. MuJoCo runs on lean collision shapes only on the active contact zones (gripper pads, PCB edges, slot walls, hinged cam tabs). Exact rigid-body poses then replay offline into a path tracer (Blender Cycles / PBR) driving sub-millimeter multi-part geometry: beveled SMD capacitors, gold PCIe fingers, RJ45 cages, brushed titanium fan shrouds, and coiled umbilical cables.',
					'Readable silkscreens and in-scene telemetry. Flat colored boxes scream "simulator." Crisp 2K PCB solder-mask traces, legible chip markings (MT40A 1G8), and a glowing oscilloscope plotted directly from the real MuJoCo arrays anchor the visuals to real physics.',
					'Macro shallow-DoF cinematography. Wide static views hide contact errors. Cutting to a 5 cm f/5.6 macro shot forces every chamfer, latch hook, and finger contact to hold up under inspection.',
				],
				afterParagraphs: [
					'One honest boundary matters here: Cycles is an offline replay renderer, not a 10,000 FPS online RL renderer. You run policy rollouts and contact physics headless in MuJoCo (or a fast clean-room Rust solver), then replay verified trajectories through Cycles to produce cinema verification clips and photorealistic synthetic vision datasets for VLA training.',
				],
				subsections: [
					{
						heading: 'Rebuilding the Micro-Bench From Scratch: Sub-Millimeter DIMM Assembly (neq = 0)',
						paragraphs: [
							'To test whether a solo engineer can reproduce this micro-bench bar with coding agents, build123d 0.12, MuJoCo 4.2.0, and Blender 5.3.1 on Apple Silicon, I built an open-science DIMM assembly twin from scratch in one afternoon.',
						],
						figureGroups: [
							{
								layout: 'stack',
								items: [
									{
										src: '/research/three-scales/zen-macro-dimm.jpg',
										alt: 'Macro Cycles render of pure-contact DDR5 DIMM seating with hinged white PBT latches',
										caption:
											'Macro Cycles render of pure-contact DDR5 DIMM seating, showing readable MT40A 1G8 silkscreens, hinged white PBT retention latches, and blue anodized parallel jaws.',
										width: 1920,
										height: 1080,
										aspect: 'landscape',
									},
									{
										src: '/research/three-scales/zen-macro-gpu.jpg',
										alt: 'Macro Cycles render of brushed titanium GPU shroud, Trident Z5 modules, and NVMe SSD',
										caption:
											'Macro Cycles render of brushed titanium dual-fan GPU shroud, Trident Z5 DDR5 modules, and M.2 NVMe bench props driven from parametric build123d CAD.',
										width: 1920,
										height: 1080,
										aspect: 'landscape',
									},
									{
										src: '/research/three-scales/zen-wide.jpg',
										alt: 'Wide ESD workbench with dual robot arms and live 100 Hz MuJoCo wall oscilloscope',
										caption:
											'Wide ESD workbench render with live 100 Hz MuJoCo telemetry plotted directly onto the wall oscilloscope.',
										width: 1920,
										height: 1080,
										aspect: 'landscape',
									},
									{
										src: '/research/three-scales/zen-audit.png',
										alt: '4-phase pure-contact MuJoCo 4.2.0 audit of DDR5 grasp, alignment, latch snap, and release',
										caption:
											'4-phase pure-contact MuJoCo 4.2.0 audit (neq = 0): fixture grasp (15.4 N), Slot D1 alignment (-37.0 deg latches), cam-driven seating (0.0/-0.4 deg), and post-release hold (+0.25 mm depth error).',
										width: 1280,
										height: 720,
										aspect: 'landscape',
									},
								],
							},
						],
						afterParagraphs: [
							'Every number below comes directly from the live MuJoCo 4.2.0 audit (neq = 0, zero weld constraints, zero teleportation):',
						],
						bullets: [
							'CAD geometry: 58 meter-scaled binary .stl meshes + 7 .step assemblies exported from parametric build123d code, including separate hinged white PBT ejector latches with physical lower cam feet and upper locking hooks.',
							'Pure-friction pickup: Parallel jaws gripped the DDR5 module out of a machined blue anodized fixture at 18.4 N peak jaw force with 0.53 mm max transit slip and 108.0 mm vertical lift.',
							'Real mechanical latch snap: Pushing the RAM stick down into Slot D1 rotated the hinged white ejector latches from -37.00° / -37.00° to 0.00° / -0.73° purely through physical cam contact.',
							'Post-release accuracy: Final seated depth error 0.25 mm, post-release tilt 0.05°, and exact rigid-body pose-replay parity (< 0.1 mm mesh alignment tolerance) between MuJoCo and Blender Cycles.',
						],
					},
					{
						heading: 'What the wide shot still exposes',
						paragraphs: [
							'The gap that remains on my wide shot is just as visible: my simplified cylindrical arm links do not yet match cast-aluminum industrial Menagerie STL shells. That is the beauty of macro visual auditing: you cannot hide behind summary metrics when the camera sits five centimeters from the contact.',
						],
					},
				],
			},
			{
				heading: '3. Why Jan\'s Tentacle Robot Looks Impossible (And What Happens When You Turn On Gravity)',
				paragraphs: [
					'Jan Hebein\'s five-legged spider looks like a 1,000-part Boston Dynamics breakthrough. In CG, the trick is modular symmetry plus Spline-IK: model three parametric build123d parts (one faceted octagonal chassis, one ribbed vertebra ring, one 3-claw tripod foot), instance that single ring ~14 times along a spline per leg, and duplicate radially five times.',
					'Now turn on real physics. I built four watertight build123d assemblies (chassis, vertebra, tripod_hub, claw_finger) and wired them into a 28.0 kg, 63-DOF real-contact MuJoCo 4.2.0 robot (5 legs x 6 links x 2-DOF Cardan joints + 3 actuated claw hinges, neq = 0, finite torque limits) across four arenas (rainy cobblestone alley μ = 0.38, brutalist concrete stairwell μ = 0.85, snowy trail μ = 0.32, and an indoor LiDAR room μ = 0.70).',
				],
				figureGroups: [
					{
						layout: 'pair',
						items: [
							{
								src: '/research/three-scales/pentapod-alley.jpg',
								alt: '9:16 Metal Cycles hero render of physics-driven pentapod robot in a rainy cobblestone alley',
								caption:
									'9:16 Metal Cycles hero render of the 28.0 kg physics-driven pentapod lifting a traffic cone in a rainy cobblestone alley (μ = 0.38).',
								width: 1080,
								height: 1920,
								aspect: 'portrait',
							},
							{
								src: '/research/three-scales/pentapod-stair.jpg',
								alt: '9:16 Metal Cycles hero render of physics-driven pentapod robot on brutalist concrete stairs',
								caption:
									'9:16 Metal Cycles hero render of the same 63-DOF MuJoCo trajectory replayed on brutalist concrete stairs (μ = 0.85).',
								width: 1080,
								height: 1920,
								aspect: 'portrait',
							},
						],
					},
					{
						layout: 'stack',
						items: [
							{
								src: '/research/three-scales/pentapod-audit.png',
								alt: '4-phase MuJoCo 4.2.0 contact audit of pentapod climb, cone grasp, mid-air lift, and placement',
								caption:
									'4-phase MuJoCo 4.2.0 contact audit (neq = 0): 4-legged climb stance, 323.7 N friction closure, +0.56 m mid-air lift under real gravity (442.0 N), and elevated pallet placement.',
								width: 1600,
								height: 1200,
								aspect: 'landscape',
							},
						],
					},
				],
				afterParagraphs: [
					'All four worlds passed real gravity, maintaining at least four planted feet on 100% of walking steps and lifting real free-body targets (+0.44 m to +0.56 m) onto elevated pallets and plinths with zero weld constraints.',
					'Yet looking straight at my own alley render caught a real-world failure mode immediately: the three claws pinched the smooth tapered top collar of the wet traffic cone. In simulation, 443 N of motor pinch overcame μ = 0.38 friction. In real rain, pinching a downward-tapering cone from the top spits it straight out unless the arm drops lower for a form-closure caging grasp and runs a live tactile slip-recovery loop. That single visual audit is why the next benchmark adds a real-time closed-loop agent pilot over an obstacle course with realistic low-friction slip testing (μ = 0.30).',
				],
				subsections: [
					{
						heading: 'Why You Still Cannot Easily Build This Spider in Physical Hardware',
						paragraphs: [
							'Putting real physics in MuJoCo also highlights why real legged robots (Spot, Unitree, ANYmal) never use 14-segment curved tentacles:',
						],
						ordered: [
							'The cantilever weight spiral: Carbon fiber makes the skeleton light, not the motors. Putting copper windings, magnets, and steel gears out at 1 meter creates huge hip torque (τ = m · g · L), forcing bigger motors and heavier batteries.',
							'Capstan tendon friction: Moving motors into the torso and pulling steel cables through curved rings loses force exponentially around bends (T_out = T_in · e^(-μθ)). Even enclosing and oiling the sheath (or lining it with PTFE, μ ≈ 0.05) suffers static "stiction" the instant a heavy leg pauses and squeezes out the oil film.',
							'Fishing rod vs. straight bone: Straight struts carry landing impacts (3x to 5x body weight) in pure compression. Curved multi-segment tentacles flex sideways like fishing rods.',
							'Why biology pulls it off: Animals cheat with linear contractile muscles (no rotary gearboxes), wet synovial tendon sheaths (μ ≈ 0.005, ten times slipperier than oiled PTFE), co-located skin and tendon proprioception, and local edge reflexes (an octopus keeps roughly two-thirds of its neurons inside its arms).',
						],
						afterParagraphs: [
							'In hardware materials science today, HASEL electrostatic oil pouches (fast, soft linear pull with built-in capacitive stretch sensing) and braided carbon/Kevlar McKibben hydraulic muscles are the closest real synthetic muscles, while torso-mounted Quasi-Direct-Drive (QDD) motors + hollow carbon-fiber linkages remain the efficiency winner for dynamic locomotion.',
						],
					},
				],
			},
			{
				heading: '4. What Happens When All Three Scales Meet Desktop Fabrication',
				paragraphs: [
					'Look at the fourth thread running right alongside these three simulation demos: Chris Borge (@Borgedesigns) proved two years ago that a standard desktop 3D printer could build real metal-cutting lathes and CNC mills by printing thin formwork shells filled with concrete.',
					'Combine that physical insight with late-2026 coding models and the three-scale sim stack:',
				],
				bullets: [
					'Macro LiDAR scanning turns a real room or workshop into an exact millimeter coordinate frame in minutes.',
					'Micro build123d + FEA + MuJoCo lets agents design chamfered assemblies, verify real snap-fits and deflections, and erase 0.15 mm plastic warp via touch-probe volumetric compensation before printing a single gram.',
					'Embodied real-to-sim replay lets the exact same STL files you simulate in MuJoCo and render in Cycles go straight to a dual-nozzle carbon-fiber desktop printer on your workbench.',
				],
				afterParagraphs: [
					'Two years ago, building one of these layers took a dedicated team months. Today, a single engineer with coding agents can connect LiDAR capture, sub-millimeter build123d CAD, pure-contact MuJoCo 4.2, and Cycles macro verification in an afternoon. The bottleneck is no longer generating impressive 3D frames. The bottleneck is contact honesty: keeping neq = 0, auditing macro grasps with skeptical eyes, and never mistaking clean renders for solved hardware physics.',
				],
			},
		],
	},
	{
		slug: 'five-years-to-twenty-minutes',
		date: '2026-12-31',
		category: 'Strategy & AI',
		readTime: '5 min read',
		title: 'Five Years to Twenty Minutes: Where to Put Your Hours in 2027',
		summary:
			'A simple filter for separating expiring digital effort from assets that still compound when intelligence drops toward zero cost.',
		sections: [
			{
				heading: 'Two questions for the next twenty-four months',
				paragraphs: [
					'Andrés Gómez Emilsson (@algekalipso) closed his 2027 predictions post with two questions that cut through almost every career and founder debate right now:',
				],
				ordered: [
					'What currently takes five years that might take twenty minutes in 2028?',
					'What currently takes five years that will still take five years in 2028?',
				],
				afterParagraphs: [
					'Read those two lines side by side. Together, they form the cleanest capital-allocation and time-allocation filter for the next twenty-four months.',
					'Most ambitious engineers and founders get trapped in the first bucket without noticing. They spend two years building a skill or software product that a frontier model will reproduce in one afternoon two releases from now. Worse, many of them think they have already escaped the trap because they stopped writing boilerplate code by hand and started "managing AI agents."',
					'That refuge is temporary too.',
				],
			},
			{
				heading: '1. Why "Managing AI Agents" Is a Rented Jetpack, Not a Career',
				paragraphs: [
					'Right now, steering five coding or research agents in parallel feels rare and high-leverage. You write workflow skills, configure subagents, guard CI, catch drift, and audit diffs.',
					'Ask yourself why managing humans stayed hard to automate for decades. Humans carry egos, politics, fatigue, and unspoken social contracts that live outside any log file.',
					'Managing AI agents is the exact opposite. Every input and output is digital text, tool calls, diffs, exit codes, and traces. That is the easiest format on Earth for frontier labs to feed straight into reinforcement learning.',
					'Watch the exact twelve-month compression cycle repeat every year:',
				],
				bullets: [
					'2023: Prompt engineering looked like a six-figure specialty. Post-training absorbed it within a year.',
					'2024: Custom RAG pipelines and chain wrappers looked like a moat. Long context and native search absorbed them within a year.',
					'2025: Manual tool wiring and custom agent loops looked like deep differentiation. Native agent harnesses absorbed them within a year.',
					'2026 and 2027: Multi-agent orchestration and prompt babysitting sit at peak perceived scarcity. Every manual guardrail you craft today becomes a default behavior inside next year\'s model weights.',
				],
				afterParagraphs: [
					'Use your agent-orchestration edge hard in 2027. It is a real force multiplier right now. Just never confuse a twelve-month rented jetpack with a ten-year career moat.',
				],
			},
			{
				heading: '2. The Core Economic Split of 2027',
				paragraphs: [
					'One sentence separates the people who gain leverage as models improve from the people who get compressed:',
				],
				quote:
					'If you sell agent-management labor, better AI shrinks your value. If you own the outcome, better AI multiplies your value for free.',
				afterParagraphs: [
					'When orchestrating ten agents drops from two hours of careful babysitting to a single click, two opposite things happen at once.',
					'If your income depends on selling orchestration hours, companies need fewer operators per unit of output. Your rate drops toward the cheapest smart generalist who can click the same button.',
					'If you own the product, the customer relationship, the physical hardware rig, the equity, or the community room, the exact same improvement cuts your delivery cost by ten while expanding your margin and speed.',
				],
			},
			{
				heading: '3. The Two Buckets',
				paragraphs: [],
				table: {
					headers: ['Bucket', 'Concrete Examples', 'How to Treat It in 2027'],
					rows: [
						[
							'Takes 5 years now -> 20 minutes in 2028',
							'Pure-software CRUD apps, routine ML tweaks and ablations, boilerplate syntax mastery, manual agent babysitting, technical-proficiency-only writing or illustration',
							'Use AI to clear what you need today. Never build your long-term identity or multi-year moat here.',
						],
						[
							'Takes 5 years now -> STILL takes 5 years in 2028',
							'High-trust in-person networks, physical hardware reliability, ground-truth empirical verification, owned customers, cash, equity, and legal or safety accountability',
							'Pour your rarest hours here. Smarter 2028 models cannot skip these bottlenecks; they amplify your lead.',
						],
					],
				},
			},
			{
				heading: '4. Four Surfaces That Still Take Five Years in 2028',
				paragraphs: [
					'Once generating plausible code, plans, slides, and demos approaches zero cost, value concentrates brutally into four surfaces that live outside the token stream.',
				],
				subsections: [
					{
						heading: '1. Ground-Truth Verification and Accountability',
						paragraphs: [
							'When anyone can generate a hundred plausible prototypes in an afternoon, supply of looks-right output hits infinity. Value shifts completely from generation to verification.',
							'In simulation and robotics, an agent can render a convincing parkour animation in minutes. Proving that a 28 kg robot holds a wet μ = 0.30 traffic cone under real gravity with zero invisible weld cheats, and catching where the claw slips off the tapered tip, takes an adversarial physical oracle. In production software, proving an agent survives dirty enterprise data without silent corruption takes deterministic evaluation harnesses and someone willing to stake their reputation on the sign-off.',
							'Models can manage branches. Models cannot bear legal liability, decide acceptable business risk, or certify physical truth.',
						],
					},
					{
						heading: '2. Physical Reality and Atoms',
						paragraphs: [
							'Token throughput doubles every few months. Friction, heat, cable wear, backlash, tolerances, shipping delays, and real-world sensor drift do not.',
							'Closing the loop from simulation to CAD to printed hardware to real calipers to real motors to real failure data produces proprietary physical datasets and hard-won engineering judgment. Pure-software operators never touch that loop.',
						],
					},
					{
						heading: '3. Problem Selection and Taste',
						paragraphs: [
							'Agents are relentless hill-climbers once you hand them a clear finish line. They still have no skin in the game.',
							'They cannot sit across from a founder, feel which operational bottleneck hurts enough to justify a wire transfer, or spot an unusual cross-domain collision (combining room-scale LiDAR capture, micro-mechanical contact physics, and desktop fabrication) before a category exists. Picking the one problem worth solving out of ten thousand remains a human edge.',
						],
					},
					{
						heading: '4. High-Trust In-Person Networks and Ownership',
						paragraphs: [
							'As feeds, inboxes, and cold outreach drown in synthetic volume, real human trust becomes the scarcest currency in tech.',
							'You cannot prompt three years of earned credibility in twenty minutes. Hosting real rooms where vetted builders shake hands, compare working hardware, and pool talent and capital (like what we are building with Toronto Physical Intelligence) compounds precisely because digital noise makes trusted rooms rarer every month.',
						],
					},
				],
			},
			{
				heading: '5. Two One-Second Filters for Every Week in 2027',
				paragraphs: [
					'You do not need a complex career strategy to act on this. Run every major block of time through two blunt questions:',
				],
				ordered: [
					'Can this step tell me NO today? If a week of work cannot fail loudly against real contact physics, real calipers, a break test, an adversarial eval harness, or a real human committing money or time, you are elaborating theories faster than you can falsify them. Cut it short and test reality.',
					'If AI agents need zero babysitting next year, does this seat make me more valuable or more replaceable? Stop grading your week by how intricate your agent setup looks. Grade your week strictly by what permanent asset survives if agent orchestration becomes a one-click commodity tomorrow morning: banked cash, equity, physical hardware and failure datasets, reusable ground-truth benchmarks, or deeper real-world trust.',
				],
				afterParagraphs: [
					'Use the twenty-minute tools ruthlessly. Spend your 2027 hours on the things that still take five years.',
				],
			},
		],
	},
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
