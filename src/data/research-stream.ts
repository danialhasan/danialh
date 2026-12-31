export type ResearchField =
	| 'Physical AI & Robotics'
	| 'Inference Engineering'
	| 'Post-Training'
	| 'Mechanistic Interpretability'
	| 'Harness Engineering'
	| 'Formal Verification';

export type VerdictType = 'FALSIFIED' | 'CONFIRMED' | 'VERIFIED';

export type StackLayerStatus = 'shipped' | 'in_progress' | 'queued';

export interface VerificationStackLayer {
	status: StackLayerStatus;
	detail: string;
}

export interface ResearchPlot {
	id: string;
	label: string;
	src: string;
	alt: string;
	caption: string;
}

export interface ResearchMetric {
	label: string;
	value: string;
	sublabel: string;
}

export interface ResearchVideo {
	src: string;
	poster: string;
	caption: string;
	ariaLabel: string;
}

export interface ResearchReceipt {
	id: string;
	date: string;
	field: ResearchField;
	title: string;
	verdict: VerdictType;
	secondaryTag?: string;
	headlineTakeaway: string;
	preCommittedClaim: string;
	measuredReality: string;
	repoName: string;
	repoUrl: string;
	commitSha: string;
	commitShort: string;
	commitUrl: string;
	receiptJsonLabel: string;
	receiptJsonUrl: string;
	colabUrl: string;
	primaryActionLabel?: string;
	hardware: string[];
	metrics: ResearchMetric[];
	video?: ResearchVideo;
	plots: ResearchPlot[];
	verificationStack: {
		paperVideo: VerificationStackLayer;
		benchmark: VerificationStackLayer;
		rlEnvironment: VerificationStackLayer;
	};
}

export interface ProtocolPillar {
	number: string;
	title: string;
	summary: string;
	evidence: string;
}

export const RESEARCH_FIELDS: ResearchField[] = [
	'Physical AI & Robotics',
	'Inference Engineering',
	'Post-Training',
	'Mechanistic Interpretability',
	'Harness Engineering',
	'Formal Verification',
];

export const AI_SCIENCE_PROTOCOL_PILLARS: ProtocolPillar[] = [
	{
		number: '01',
		title: 'Live silicon first',
		summary:
			'Run on real GPUs, CPUs, full model weights, and production codebases.',
		evidence:
			'Pre-run cold instrument audit and 0.000000 zero-leakage controls.',
	},
	{
		number: '02',
		title: 'Pre-committed falsification',
		summary:
			'Write numeric kill switches before the first sweep, and log every failed claim.',
		evidence:
			'Killed 4 myths: linear-attention decay, FP8 over INT8, scarce attention survival, and looped gate dominance.',
	},
	{
		number: '03',
		title: 'Interleaved null controls',
		summary:
			'Run matched random controls inside the same pass to defeat timing jitter and thermal drift.',
		evidence:
			'Requires 95th-percentile lift. Cuts noise false positives to 0.0%.',
	},
	{
		number: '04',
		title: 'Blind adversarial auditing',
		summary:
			'Send only the diff and contract to an independent cross-family model to synthesize counterexamples.',
		evidence:
			'Cut live LLM reward-hack escape from 66.7% to 0.0% and caught 4 compiler bugs.',
	},
	{
		number: '05',
		title: 'Three-layer close-out',
		summary:
			'Close each track with a visual receipt, an executable benchmark, and a reward-safe Reinforcement Learning environment.',
		evidence:
			'Dead-end memory cut duplicate retries to 0.0%.',
	},
];

export const RESEARCH_STREAM: ResearchReceipt[] = [
	{
		id: 'butterfly-v3b-robot-pov-avbd',
		date: '2026-12-21',
		field: 'Physical AI & Robotics',
		title: 'Butterfly v3B: real AVBD soft-cloth fold, Robot POV rail, and flush drawer put-away',
		verdict: 'VERIFIED',
		secondaryTag: '130/130 vertices · 1.91 mm offset · 360 deg LiDAR',
		headlineTakeaway:
			'Inside a compact dual-arm home robot that parks under a 720 mm oak desk, real Phase 6 AVBD frictional contact folds a 130-vertex soft towel with zero pins or welds, stores all 130 vertices inside the assigned middle drawer, and closes flush to 0.000017 mm alongside live 3-camera Robot POV and 360-degree Base LiDAR telemetry.',
		preCommittedClaim:
			'Replacing rigid proxy laundry with a real 13x10 AVBD deformable towel mesh, zero equality constraints, and real Coulomb pad friction must lift and half-fold cleanly at mu=1.7 while failing a matched low-friction slip control at mu=0.05 under identical actuator commands.',
		measuredReality:
			'Across 23,345 coupled rigid-plus-AVBD steps (0.002 s dt, 0 equality constraints, 0 pins, 0 mocap bodies), the main run (mu=1.7) lifted the front edge 131.09 mm vs 1.80 mm in the identical-command slip control (mu=0.05), folded span from 300.0 mm to 150.00 mm with 1.91 mm mean edge offset and 0 edge-triangle self-crossings, pulled the passive middle drawer open 302.01 mm, placed 130/130 cloth vertices inside, closed to 0.000017 mm gap, and returned to 500.0 mm under-desk height with 0 desk collisions. The showcase renders live head_stereo_left, left_wrist_cam, right_wrist_cam, and 112,320 real mj_ray Base LiDAR raycasts (0 self-hits).',
		repoName: '2027 Physical AI Stack Guide',
		repoUrl: '/stack-2027/',
		commitSha: '274a456',
		commitShort: 'local v3B',
		commitUrl: '',
		receiptJsonLabel: 'Interactive receipt inspector',
		receiptJsonUrl: '/stack-2027/#proof-v3b',
		colabUrl: '/writing/compact-home-robot-simulation-pov',
		primaryActionLabel: 'Read plain-English build note',
		hardware: ['Apple M2 Pro (Rust Phase 6 AVBD)', 'MuJoCo 4.1.0 Renderer', '3 VLA Cameras + 360 deg LiDAR'],
		metrics: [
			{
				label: 'Friction vs slip lift',
				value: '131.1 vs 1.8 mm',
				sublabel: 'mu=1.7 vs mu=0.05 · 0 pins',
			},
			{
				label: 'Half-fold accuracy',
				value: '1.91 mm offset',
				sublabel: '0 self-crossings · 4.62 mm gap',
			},
			{
				label: 'Drawer put-away',
				value: '130 / 130 verts',
				sublabel: '0.000017 mm final flush gap',
			},
			{
				label: 'Robot POV telemetry',
				value: '3 cams + 112K rays',
				sublabel: '0 self-hits · 500.0 mm parked',
			},
		],
		video: {
			src: '/media/robotics/v3b-robot-pov-avbd.mp4',
			poster: '/research/v3b-robot-pov-poster.png',
			caption:
				'Butterfly v3B 52 s showcase: third-person cinema view paired with live head stereo, left and right wrist cameras, 72-ray 360-degree Base LiDAR, sensor bars, and Wireless Fleet Bus telemetry.',
			ariaLabel: 'Butterfly v3B Robot POV and soft-cloth fold simulation',
		},
		plots: [
			{
				id: 'v3b-pov-fold',
				label: 'Mid-fold Robot POV frame',
				src: '/research/v3b-robot-pov-fold.png',
				alt: 'Butterfly v3B mid-fold frame showing 131.1 mm deformable cloth lift alongside live head stereo, left and right wrist cameras, 360 degree Base LiDAR, and Fleet Wireless Bus',
				caption:
					'Decoded 1920x1080 mid-fold frame showing real Phase 6 AVBD towel drape on the left and live synchronized onboard cameras, 72-ray mj_ray LiDAR scan, and sensor telemetry on the right.',
			},
			{
				id: 'v3b-pov-drawer',
				label: 'Middle-drawer placement frame',
				src: '/research/v3b-robot-pov-drawer.png',
				alt: 'Butterfly v3B placing the folded 130-vertex towel into the open middle wooden dresser drawer with wrist cameras and LiDAR telemetry',
				caption:
					'All 130 cloth vertices settle inside the passive middle drawer before the left gripper closes the handle flush to 0.000017 mm.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: '52 s Robot POV showcase, 9-panel contact sheet, and plain-English field note',
			},
			benchmark: {
				status: 'shipped',
				detail: 'verify_v3b.py full trajectory replay + slip control + 1,560-frame pixel check',
			},
			rlEnvironment: {
				status: 'in_progress',
				detail: '3-camera + 360 deg LiDAR observation bus for end-to-end policy training',
			},
		},
	},
	{
		id: 'better-mujoco-phase6-avbd',
		date: '2026-12-21',
		field: 'Physical AI & Robotics',
		title: 'better-mujoco v0.5.0 + Phase 6 AVBD: Rust rigid and soft-body physics on Apple Silicon',
		verdict: 'VERIFIED',
		secondaryTag: '1.12x cloth · 6.72x soft box · 89.36x tray',
		headlineTakeaway:
			'Clean-room Rust rigid-body simulation matches MuJoCo 4.1.0 to 50.3 nm RMS while running up to 89.36x faster on hub-last scenes, and a clean-room SIGGRAPH 2025 AVBD soft-body solver runs 1.12x faster on cloth and 6.72x faster on soft volumes with 4.57x lower cord stretch than plain VBD.',
		preCommittedClaim:
			'Adding an isolated clean-room Augmented Vertex Block Descent (AVBD) soft-body module in Rust should model dual-gripper cloth folding, volumetric detergent pod rupture thresholds, and stiff-to-soft 1000x drawstring pouches without slowing rigid stepping or linking libmujoco.',
		measuredReality:
			'On Apple M2 Pro against MuJoCo 4.1.0, better-mujoco v0.5.0 ran the 190 lb humanoid duel at 1.53x (50.3 nm final body RMS drift) and hub-last tray scaling at 89.36x. Phase 6 AVBD passed 82/82 Rust and 20/20 Python tests with zero libmujoco linkage and byte-identical rigid Data::step: cloth drops ran at 1.12x (6,044 vs 5,397 steps/s), soft boxes at 6.72x (17,597 vs 2,617 steps/s), half-fold edge offset hit 1.90 mm (low-friction mu=0.05 slipped at 2.65 mm), the volumetric pod flagged 4,537 Pa INTACT vs 12,572 Pa RUPTURED, and AVBD cut drawstring RMS cord stretch 4.57x versus plain VBD.',
		repoName: 'danialhasan/better-mujoco',
		repoUrl: 'https://github.com/danialhasan/better-mujoco',
		commitSha: '274a456',
		commitShort: '274a456',
		commitUrl: 'https://github.com/danialhasan/better-mujoco/commit/274a456',
		receiptJsonLabel: 'Interactive receipt inspector',
		receiptJsonUrl: '/stack-2027/#proof-soft',
		colabUrl: 'https://github.com/danialhasan/better-mujoco',
		primaryActionLabel: 'View better-mujoco repo',
		hardware: ['Apple M2 Pro (Rust + PyO3)', 'MuJoCo 4.1.0 Reference', '0 libmujoco Linkage'],
		metrics: [
			{
				label: 'AVBD cloth / soft box',
				value: '1.12x / 6.72x',
				sublabel: 'vs MuJoCo 4.1.0 <flexcomp>',
			},
			{
				label: 'AVBD vs plain VBD cord',
				value: '4.57x tighter',
				sublabel: '1000x stiffness ratio · 81.7% cinch',
			},
			{
				label: 'Pod rupture telemetry',
				value: '4,537 vs 12,572 Pa',
				sublabel: '18.8% INTACT vs 40.0% RUPTURED',
			},
			{
				label: 'Rigid v0.5.0 parity',
				value: '1.53x / 89.36x',
				sublabel: '50.3 nm duel RMS · hub-last tray',
			},
		],
		video: {
			src: '/media/robotics/phase6-avbd-laundry.mp4',
			poster: '/research/phase6-avbd-poster.png',
			caption:
				'Phase 6 AVBD clean-room Rust soft-body suite: dual-gripper friction cloth fold (zero pins), volumetric detergent pod stress heatmap (INTACT vs RUPTURED), and 1000x stiffness-ratio drawstring hamper pouch.',
			ariaLabel: 'Phase 6 AVBD soft-body laundry mechanics demo',
		},
		plots: [
			{
				id: 'phase6-avbd-chart',
				label: 'AVBD speed, stretch, and pod stress',
				src: '/research/phase6-avbd-chart.png',
				alt: 'Phase 6 AVBD benchmark chart comparing Apple M2 Pro cloth and soft box speed against MuJoCo 4.1.0, AVBD versus plain VBD drawstring stretch, and detergent pod stress',
				caption:
					'Matched Apple M2 Pro speed against MuJoCo 4.1.0 alongside AVBD vs plain VBD cord stretch (4.57x reduction) and volumetric pod stress separation. Source: results/phase6_avbd/metrics.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'Phase 6 AVBD demo film, contact sheet, and multi-panel benchmark chart',
			},
			benchmark: {
				status: 'shipped',
				detail: '82/82 Rust + 20/20 Python tests, matched MuJoCo 4.1.0 speed & parity gates',
			},
			rlEnvironment: {
				status: 'shipped',
				detail: 'Zero-pin cloth, pod, and drawstring contact rollouts for laundry RL',
			},
		},
	},
	{
		id: 'toronto-well-3drone-slam',
		date: '2026-12-21',
		field: 'Physical AI & Robotics',
		title: 'Toronto 3-drone collaborative visual SLAM (visloc-rs): 55 Mercer St to The Well',
		verdict: 'VERIFIED',
		secondaryTag: '0.971 m -> 0.572 m RMSE · 6/6 outliers rejected',
		headlineTakeaway:
			'Running real Rust stereo visual odometry, IMU fusion, and sparse 6-DoF pose-graph loop closure (visloc-rs) across OpenStreetMap blocks from 55 Mercer Street through The Well cuts pooled drift from 0.971 m to 0.572 m and rejects 6/6 injected outlier loops.',
		preCommittedClaim:
			'Fusing overlapping stereo trajectories from three independent drones walking real downtown Toronto street geometry should reduce pooled trajectory RMSE over solo odometry while rejecting storefront perceptual aliasing and synthetic false loop closures.',
		measuredReality:
			'Using real rsasaki0109/visloc-rs Rust stereo VO + IMU + sparse pose graph on OpenStreetMap geometry (55 Mercer St, Blue Jays Way, Front St W, The Well Promenade), 903 keyframes produced 44 verified loop closures after filtering 2 storefront alias candidates. Pooled RMSE fell from 0.971 m solo to 0.572 m joint, and the Mercer drone improved from 1.305 m to 0.432 m. In the separate stress test, the robust pose graph rejected 6/6 injected outlier edges. Honest caveat: Front Street solo error rose slightly under joint optimization, and flights used rendered views rather than live drone cameras.',
		repoName: '2027 Physical AI Stack Guide',
		repoUrl: '/stack-2027/',
		commitSha: 'e7dde0c',
		commitShort: 'visloc-rs',
		commitUrl: '',
		receiptJsonLabel: 'Interactive receipt inspector',
		receiptJsonUrl: '/stack-2027/#proof-map',
		colabUrl: '/stack-2027/#proof-map',
		primaryActionLabel: 'Inspect SLAM receipt in guide',
		hardware: ['Apple M2 Pro (Rust visloc-rs)', 'OpenStreetMap Toronto Geometry', 'Stereo VO + IMU + 6-DoF Graph'],
		metrics: [
			{
				label: 'Pooled trajectory RMSE',
				value: '0.971 → 0.572 m',
				sublabel: '3-drone joint pose graph',
			},
			{
				label: 'Mercer drone drift',
				value: '1.305 → 0.432 m',
				sublabel: '66.9% position error drop',
			},
			{
				label: 'Verified loop closures',
				value: '44 loops',
				sublabel: '903 keyframes · 2 aliases filtered',
			},
			{
				label: 'Outlier stress test',
				value: '6 / 6 rejected',
				sublabel: 'Synthetic false-loop defense',
			},
		],
		video: {
			src: '/media/robotics/toronto-well-3drone-slam.mp4',
			poster: '/research/toronto-slam-poster.png',
			caption:
				'Three drones mapping 55 Mercer Street to The Well in downtown Toronto with real Rust visloc-rs stereo visual odometry, live inter-drone loop closures, and synced onboard views.',
			ariaLabel: 'Toronto 3-drone collaborative visual SLAM replay',
		},
		plots: [
			{
				id: 'toronto-slam-drift',
				label: 'Solo vs joint RMSE & outlier stress',
				src: '/research/toronto-well-slam-drift-chart.png',
				alt: 'Toronto 3-drone visual SLAM drift comparison showing solo versus joint RMSE across Mercer, Blue Jays Way, and Front routes plus 6 of 6 outlier rejection',
				caption:
					'Solo odometry versus collaborative 6-DoF pose graph RMSE across all three downtown Toronto routes (noting the honest Front Street caveat). Source: toronto-well-slam/outputs/metrics.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: '44 s multi-drone Toronto SLAM film, contact sheet, and drift chart',
			},
			benchmark: {
				status: 'shipped',
				detail: '903-keyframe real Rust visloc-rs replay + 6-edge outlier injection test',
			},
			rlEnvironment: {
				status: 'queued',
				detail: 'Live camera capture pass along Mercer St and The Well promenade',
			},
		},
	},
	{
		id: 'next-machine-start-v1-v3a',
		date: '2026-12-21',
		field: 'Physical AI & Robotics',
		title: 'Can the next machine start? Handoff verification and outrigger tipping proof (v1 to v3A)',
		verdict: 'CONFIRMED',
		secondaryTag: '0/20 -> 20/20 handoff · 49.88 deg -> 0.0011 deg',
		headlineTakeaway:
			'In multi-robot home workflows, checking pose-invariant floor clearance instead of upright object angles lifts completed Roborock handoffs from 0/20 to 20/20 with 0 unsafe starts, while +200 mm retractable outriggers cut full-reach free-body chassis tip-over from 49.88 deg to 0.0011 deg.',
		preCommittedClaim:
			'First, a static upright check (C4) should falsely withhold the Roborock vacuum even when all 100/100 shelf items are cleared, whereas a floor-clearance verifier (C5) should clear all 20/20 missions safely. Second, compact under-desk dual-arm bases will pitch over at full forward reach unless stabilizer outriggers shift the support polygon forward.',
		measuredReality:
			'In v1 (20 held-out noisy seeds, 100 assigned pickups), both C4 and C5 stored 100/100 objects, yet C4 passed 0/20 missions (20/20 false withholds on sideways cartons) while C5 passed 20/20 (77.31 s median) with 0/20 unsafe starts and 62.84 nm engine parity. In v2, the 2-stage telescoping mast + key-reel cable folded to 491.3 mm (228.7 mm under-desk clearance) and tight collars cut tip deflection from 7.48 mm to 0.74 mm. In v3A, an unconstrained 16.771 kg free-body tipping test pitched 49.88 deg over with retracted supports vs 0.0011 deg planted with +200 mm outriggers (23.66 N rear contact force matched across better-mujoco and MuJoCo 4.1.0), and prompt-mapped drawers closed to 0.0 mm across 3/3 garments.',
		repoName: '2027 Physical AI Stack Guide',
		repoUrl: '/stack-2027/',
		commitSha: '274a456',
		commitShort: 'local v1-v3A',
		commitUrl: '',
		receiptJsonLabel: 'Interactive receipt inspector',
		receiptJsonUrl: '/stack-2027/#proof-v3a',
		colabUrl: '/stack-2027/#den-7-giants',
		primaryActionLabel: 'Trace handoff in 2027 guide',
		hardware: ['Apple M2 Pro (better-mujoco v0.5.0)', 'MuJoCo 4.1.0 Cross-Check', 'Free-Body Tipping Harness'],
		metrics: [
			{
				label: 'Roborock handoff (C4 → C5)',
				value: '0/20 → 20/20',
				sublabel: '100/100 placed · 0 unsafe starts',
			},
			{
				label: 'Free-body forward pitch',
				value: '49.88 → 0.0011 deg',
				sublabel: 'Retracted vs +200 mm outriggers',
			},
			{
				label: 'Under-desk parking (v2/v3A)',
				value: '491.3 / 500.1 mm',
				sublabel: '228.7 / 219.9 mm gap under 720 mm',
			},
			{
				label: 'Collar stiffness ablation',
				value: '7.48 → 0.74 mm',
				sublabel: '10.1x tip deflection reduction',
			},
		],
		video: {
			src: '/media/robotics/v3a-bimanual-tipping.mp4',
			poster: '/research/v3a-tipping-poster.png',
			caption:
				'Butterfly v3A compact dual-arm home robot: under-desk exit, telescoping mast + twin spring cable reels, unconstrained free-body tipping proof (retracted vs +200 mm outriggers), and 3-tier prompt-mapped dresser routing.',
			ariaLabel: 'Butterfly v3A tipping proof and dual-arm drawer showcase',
		},
		plots: [
			{
				id: 'v3a-tipping-chart',
				label: 'v3A free-body tipping proof',
				src: '/research/v3a-tipping-chart.png',
				alt: 'Free-body chassis forward pitch chart comparing retracted supports tipping to 49.88 degrees against deployed +200 mm outriggers staying planted at 0.0011 degrees',
				caption:
					'Unconstrained 16.771 kg chassis tipping test matched across better-mujoco and MuJoCo 4.1.0: retracted supports tip to 49.88 deg while +200 mm outriggers hold 0.0011 deg and 23.66 N rear contact force.',
			},
			{
				id: 'v1-handoff-ablation',
				label: 'v1 C4 vs C5 handoff ablation',
				src: '/research/next-machine-start-ablation-chart.png',
				alt: 'Handoff ablation comparing C4 upright check against C5 pose-invariant floor clearance across 20 held-out den cleanup missions',
				caption:
					'Held-out 20-seed Roborock handoff ablation: both controllers store 100/100 objects, while pose-invariant floor clearance unlocks 20/20 completions with 0 unsafe starts.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'v1, v2, and v3A showcase films, tipping charts, and ablation receipts',
			},
			benchmark: {
				status: 'shipped',
				detail: '20-seed handoff suite + dual-engine free-body tipping verifier',
			},
			rlEnvironment: {
				status: 'shipped',
				detail: 'Parameterized multi-machine handoff gate (Can the next machine start?)',
			},
		},
	},
	{
		id: 'looped-r3-pr69181-serving',
		date: '2026-12-01',
		field: 'Inference Engineering',
		title: 'Upstream vLLM PR #69181: 85.5x short-conv KV admission reduction on Blackwell',
		verdict: 'VERIFIED',
		secondaryTag: '85.5x conv blocks · +37.3% SLO goodput',
		headlineTakeaway:
			'End-to-end verification of upstream vLLM PR #69181 on 96 GB Blackwell confirms bit-exact parity (6/6), cuts per-request short-conv admission blocks 85.5x (6,156 to 72), and lifts live vllm serve SLO goodput by +37.3%.',
		preCommittedClaim:
			'Stock vLLM V1 reserves 6,156 short-conv blocks per 32K Inkling-2-Mini request (76.1% of total admission demand). InklingSconvTailManager should shrink conv admission to 72 blocks with zero log-probability drift under chunked prefill, prefix caching, DSpark speculative decoding, and client cancellation.',
		measuredReality:
			'On RTX PRO 6000 Blackwell (96 GB, SM 12.0, TP=1), PR #69181 matched stock bit-exactly across 6/6 multi-turn chunked-prefill and prefix-cache cases (max |delta log P| = 0.000000) with 0.0% residual KV after mid-stream cancellations. Conv blocks fell 85.5x (6,156 to 72), expanding 32K KV pool capacity 4.04x to 8.32x and raising repeated-trial SLO goodput +37.3% on 8k_c16 (319.97 vs 233.03 tok/s) and +28.1% on 16k_c16 (165.31 vs 129.09 tok/s). Posted upstream on vLLM PR #69181 alongside an A100-40GB boot-wall finding (17.02 GiB needed > 12.84 GiB available).',
		repoName: 'danialhasan/looped-transformer-lab',
		repoUrl: 'https://github.com/danialhasan/looped-transformer-lab',
		commitSha: '1dbe427621e5f2bc951dc49fb0a68a8fbba61960',
		commitShort: '1dbe427',
		commitUrl:
			'https://github.com/danialhasan/looped-transformer-lab/commit/1dbe427621e5f2bc951dc49fb0a68a8fbba61960',
		receiptJsonLabel: 'round3_wp3_master.json',
		receiptJsonUrl:
			'https://github.com/danialhasan/looped-transformer-lab/blob/1dbe427621e5f2bc951dc49fb0a68a8fbba61960/results/round3_wp3/round3_wp3_master.json',
		colabUrl: 'https://github.com/vllm-project/vllm/pull/69181#issuecomment-7314772712',
		primaryActionLabel: 'View vLLM PR #69181 comment',
		hardware: ['RTX PRO 6000 Blackwell (96 GB, SM 12.0)', 'A100-SXM4-40GB', 'Inkling-2-Mini (26.4B)'],
		metrics: [
			{
				label: 'Short-conv admission',
				value: '6,156 → 72',
				sublabel: '85.5x reduction (32K, b8192)',
			},
			{
				label: 'Live SLO goodput lift',
				value: '+37.3% / +28.1%',
				sublabel: '8k_c16 (320 tok/s) · 16k_c16',
			},
			{
				label: 'Prefix + DSpark parity',
				value: '6/6 bit-exact',
				sublabel: '0.000000 max |delta log P|',
			},
			{
				label: '32K KV pool expansion',
				value: '4.04x – 8.32x',
				sublabel: '100K → 404K–833K tokens',
			},
		],
		plots: [
			{
				id: 'looped-r3-allocator',
				label: '13-group allocator & SLO goodput',
				src: '/research/looped-r3-allocator-serving.png',
				alt: 'Inkling-2-Mini 13-group vLLM KV cache admission breakdown and live repeated-trial SLO goodput comparing stock vLLM against PR 69181 on 96 GB Blackwell',
				caption:
					'Left: 13-group KV admission blocks per 32K request showing short-conv shrinking from 76.1% to 3.6% of total blocks. Right: repeated-trial live vllm serve SLO goodput on 96 GB Blackwell. Source: results/round3_wp3/round3_wp3_master.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'Paper B (looped-transformer-science/paper.pdf) + upstream vLLM PR #69181 review',
			},
			benchmark: {
				status: 'shipped',
				detail: '13-group live allocator introspector + 3-repeat OpenAI SSE goodput harness',
			},
			rlEnvironment: {
				status: 'shipped',
				detail: 'Deterministic parity + mid-stream cancellation leak gate (22/22 tests)',
			},
		},
	},
	{
		id: 'kernel-grpo-sft-rl',
		date: '2026-12-01',
		field: 'Post-Training',
		title: 'Kernel-GRPO Lab: real gradient SFT and live-silicon verifier-guided GRPO',
		verdict: 'CONFIRMED',
		secondaryTag: '9.55x eager · 94.7% roofline',
		headlineTakeaway:
			'Curated Supervised Fine-Tuning (SFT) plus live-GPU Group Relative Policy Optimization (GRPO) lifts Qwen2.5-Coder-3B from 0/8 to 3/8 unseen Triton kernels, beating torch.compile at up to 9.55x over eager and 94.68% empirical HBM roofline.',
		preCommittedClaim:
			'Training strictly on 12 execution-verified Triton operator families with AST anti-cheat gates, runtime Triton launch hooks, and hidden non-power-of-two/scale checks should transfer to 8 disjoint unseen operator families without memorization or reward hacking.',
		measuredReality:
			'On live Tesla T4 (242.05 GB/s empirical HBM, 29.93M LoRA parameters), untuned Base failed 0/8 unseen operators (7/8 Triton 3.8 API AttributeErrors). Five SFT epochs (loss 0.2834 to 0.0065) lifted held-out pass@1 and pass@4 to 3/8 (7.98x / 8.37x eager, beating torch.compile). Eighteen live-GPU GRPO steps (144 isolated CUDA verifications, KL <= 0.052) raised pass@4 reward from 1.236 to 1.309, pushed passing pass@1 geomean to 9.19x eager / 1.13x compile (82.43% roofline), and drove unseen test_07_squared_relu_residual to 9.55x eager / 94.68% roofline (vs compile 87.5%).',
		repoName: 'danialhasan/harness-engineering',
		repoUrl: 'https://github.com/danialhasan/harness-engineering/tree/main/experiments/kernel-grpo-lab',
		commitSha: 'c0bc91567a4341c9d31f112fee5fe73d3463a637',
		commitShort: 'c0bc915',
		commitUrl:
			'https://github.com/danialhasan/harness-engineering/commit/c0bc91567a4341c9d31f112fee5fe73d3463a637',
		receiptJsonLabel: 'kernel_grpo_master.json',
		receiptJsonUrl:
			'https://github.com/danialhasan/harness-engineering/blob/c0bc91567a4341c9d31f112fee5fe73d3463a637/experiments/kernel-grpo-lab/results/live_t4_run/kernel_grpo_master.json',
		colabUrl:
			'https://github.com/danialhasan/harness-engineering/blob/c0bc91567a4341c9d31f112fee5fe73d3463a637/experiments/kernel-grpo-lab/README.md',
		primaryActionLabel: 'Read experiment README',
		hardware: ['NVIDIA Tesla T4 (SM 7.5, 242 GB/s HBM)', 'Qwen2.5-Coder-3B LoRA (29.9M)', 'Triton 3.8.0'],
		metrics: [
			{
				label: 'Held-out pass@4',
				value: '0/8 → 3/8',
				sublabel: 'Mean reward 0.075 → 1.309',
			},
			{
				label: 'Pass@1 geomean speedup',
				value: '9.19x / 1.13x',
				sublabel: 'vs. PyTorch eager / torch.compile',
			},
			{
				label: 'Peak unseen roofline',
				value: '94.68% HBM',
				sublabel: 'test_07: 9.55x eager vs 87.5% compile',
			},
			{
				label: 'Live RL verifications',
				value: '144 GPU runs',
				sublabel: '18 GRPO steps · KL <= 0.052',
			},
		],
		plots: [
			{
				id: 'kernel-grpo-heldout',
				label: 'Base vs SFT vs SFT+GRPO (held-out)',
				src: '/research/kernel-grpo-heldout.png',
				alt: 'Strictly held-out comparison across 8 unseen Triton kernel families showing Base, Curated SFT, and SFT plus live-GPU GRPO pass rates, composite reward, and speedup over PyTorch eager',
				caption:
					'Strictly held-out evaluation on 8 disjoint unseen GPU operator families comparing untuned Base, Curated SFT, and SFT + live-silicon verifier-guided GRPO. Source: kernel_grpo_master.json.',
			},
			{
				id: 'kernel-grpo-roofline',
				label: 'Per-task empirical HBM roofline',
				src: '/research/kernel-grpo-roofline.png',
				alt: 'Per-task empirical HBM roofline bandwidth utilization on 8 unseen held-out kernels comparing PyTorch eager, torch.compile, and SFT plus GRPO Triton kernels',
				caption:
					'Every verified unseen SFT+GRPO Triton kernel beat torch.compile on empirical HBM roofline utilization (70.8%, 68.0%, and 94.7%). Source: kernel_grpo_master.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'Full training curves, held-out roofline figures, and failure-mode diagnosis',
			},
			benchmark: {
				status: 'shipped',
				detail: '12 train vs 8 unseen test GPU operators with hidden non-power-of-two gates',
			},
			rlEnvironment: {
				status: 'shipped',
				detail: 'Isolated CUDA subprocess verifier with AST anti-cheat and Triton launch hooks',
			},
		},
	},
	{
		id: 'sglang-vs-vllm-t4',
		date: '2026-12-01',
		field: 'Inference Engineering',
		title: 'vLLM V1 vs SGLang: RadixAttention prefix trees, chunk Pareto, and KV saturation',
		verdict: 'VERIFIED',
		secondaryTag: '93.1% radix hit · 3.5x lower $/1M',
		headlineTakeaway:
			'SGLang RadixAttention beats vLLM V1 16-token block hashing on prefix hit rate in every wave (93.1% vs 92.1%), but vLLM V1 delivers 2.2x to 3.5x lower $/1M output tokens and avoids a 300s timeout collapse on Turing SM 7.5.',
		preCommittedClaim:
			'Under identical model weights, memory fractions, and tokenized workloads on the same GPU tier, comparing prefix-tree reuse, chunked-prefill budgets, and tight-VRAM KV saturation isolates cache-structure gains from attention-backend efficiency.',
		measuredReality:
			'Serving Qwen/Qwen2.5-3B-Instruct (float16, 8K context) on Tesla T4 ($0.45/hr reference), SGLang RadixAttention achieved higher prefix hit rates on all three waves (0.9% / 62.1% / 93.1% vs vLLM V1 0.0% / 61.3% / 92.1%) and a 5.59x Wave 0 to Wave 2 throughput lift. Because Turing SM 7.5 forces SGLang onto its slower pure-Triton attention backend, vLLM V1 delivered 2.17x higher Wave 2 throughput (74.7 vs 34.4 tok/s), 3.38x to 3.50x lower $/1M output tokens ($3.07 vs $10.75 at b512), and 100% completion at 96.99% live KV occupancy where SGLang hit 300s queue timeouts at c >= 24.',
		repoName: 'danialhasan/inference-engineering',
		repoUrl: 'https://github.com/danialhasan/inference-engineering/tree/main/experiments/sglang-vs-vllm',
		commitSha: '806bccfec44d30a6e146878a72a675c049e8016b',
		commitShort: '806bccf',
		commitUrl:
			'https://github.com/danialhasan/inference-engineering/commit/806bccfec44d30a6e146878a72a675c049e8016b',
		receiptJsonLabel: 'sglang_vs_vllm_master.json',
		receiptJsonUrl:
			'https://github.com/danialhasan/inference-engineering/blob/806bccfec44d30a6e146878a72a675c049e8016b/experiments/sglang-vs-vllm/results/live_sglang_merge/sglang_vs_vllm_master.json',
		colabUrl:
			'https://github.com/danialhasan/inference-engineering/blob/806bccfec44d30a6e146878a72a675c049e8016b/experiments/sglang-vs-vllm/README.md',
		primaryActionLabel: 'Read benchmark README',
		hardware: ['NVIDIA Tesla T4 (SM 7.5, 15 GB)', 'vLLM 0.34.0 vs SGLang 0.5.23', 'Qwen2.5-3B float16'],
		metrics: [
			{
				label: 'Wave 2 prefix hit rate',
				value: '93.1% vs 92.1%',
				sublabel: 'SGLang Radix > vLLM 16-tok APC',
			},
			{
				label: 'Wave 2 output throughput',
				value: '74.7 vs 34.4',
				sublabel: 'tok/s (2.17x vLLM on SM 7.5)',
			},
			{
				label: 'Exp 2 serving cost',
				value: '$3.07 vs $10.62',
				sublabel: 'USD / 1M output tokens (3.46x)',
			},
			{
				label: 'Tight-VRAM KV wall',
				value: '100% @ 97% KV',
				sublabel: 'vLLM 104/104 vs SGLang timeout c>=24',
			},
		],
		plots: [
			{
				id: 'sglang-vllm-prefix',
				label: 'Exp 1: Prefix-tree reuse',
				src: '/research/sglang-vs-vllm-prefix-tree.png',
				alt: 'Hierarchical coding-agent prefix-tree comparison of vLLM V1 and SGLang across prefix hit rate, median TTFT, and output throughput',
				caption:
					'Exp 1 mean of 2 disjoint repeated trials: SGLang RadixAttention wins on token-granular cache hit rate while vLLM V1 leads on SM 7.5 attention throughput. Source: sglang_vs_vllm_master.json.',
			},
			{
				id: 'sglang-vllm-sat',
				label: 'Exp 3: KV saturation & $/1M cost',
				src: '/research/sglang-vs-vllm-saturation.png',
				alt: 'Tight-VRAM KV saturation sweep showing live KV occupancy, sustained output throughput, and USD per 1M output tokens for vLLM V1 versus SGLang',
				caption:
					'Exp 3 tight-VRAM sweep (mem_fraction=0.58): vLLM V1 sustains 100% completion at 96.99% KV usage while SGLang crosses the 300s queue timeout at c >= 24. Source: sglang_vs_vllm_master.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'Three-experiment visual report + production backend selection takeaway',
			},
			benchmark: {
				status: 'shipped',
				detail: 'Isolated Python 3.12 dual-venv OpenAI SSE + Prometheus harness',
			},
			rlEnvironment: {
				status: 'shipped',
				detail: 'Deterministic workload & economics verifier (4/4 unit tests)',
			},
		},
	},
	{
		id: 'looped-r3-gate-falsification',
		date: '2026-12-01',
		field: 'Mechanistic Interpretability',
		title: 'Falsifying looped-transformer gate dominance and isolating vLLM issue #71086',
		verdict: 'FALSIFIED',
		secondaryTag: 'Cross-arch falsified · vLLM #71086',
		headlineTakeaway:
			'Repairing a 97.14% top-20 log-probability truncation artifact falsified the looped gate-dominance claim across A100-80GB and 96 GB Blackwell, and exposed a 5.53-nat fixed-prefix chunking bug in vLLM loop_share_cache.',
		preCommittedClaim:
			'Paper v2.0 hypothesized that late-pass recurrent message-controller gates dominate looped-transformer computation and could serve as a high-leverage controller-only RL target.',
		measuredReality:
			'Forensic audit of Paper v2.0 uncovered a 97.14% top-20 log-probability floor truncation that had inflated apparent causal effects. Re-running with full-vocabulary exact capture on A100-80GB and replicating on 96 GB Blackwell falsified gate dominance, cleanly stopping controller-only RL spend under the protocol. The same audit isolated a 13.0x fixed-prefix divergence under loop_share_cache=True (5.5316 nats max, 87.8% top-1 agreement at chunk=8 vs 0.4271 nats unshared), filed upstream as vLLM issue #71086 and published in Paper v2.1 and Paper B.',
		repoName: 'danialhasan/papers',
		repoUrl: 'https://github.com/danialhasan/papers',
		commitSha: 'f7179b986f871a87b256aa568013e9b1e32c8538',
		commitShort: 'f7179b9',
		commitUrl:
			'https://github.com/danialhasan/papers/commit/f7179b986f871a87b256aa568013e9b1e32c8538',
		receiptJsonLabel: 'round3_wp1_wp2_master.json',
		receiptJsonUrl:
			'https://github.com/danialhasan/looped-transformer-lab/blob/1dbe427621e5f2bc951dc49fb0a68a8fbba61960/results/round3_wp1_wp2/round3_wp1_wp2_master.json',
		colabUrl: 'https://github.com/vllm-project/vllm/issues/71086',
		primaryActionLabel: 'View vLLM Issue #71086',
		hardware: ['NVIDIA A100-SXM4-80GB', 'RTX PRO 6000 Blackwell (96 GB)', 'TML-d24-varloop-research'],
		metrics: [
			{
				label: 'Artifact uncovered',
				value: '97.14% floor',
				sublabel: 'Top-20 logprob truncation caught',
			},
			{
				label: 'Gate-dominance claim',
				value: 'FALSIFIED',
				sublabel: 'Replicated across A100 & Blackwell',
			},
			{
				label: 'loop_share_cache drift',
				value: '5.53 nats (13x)',
				sublabel: 'Fixed-prefix chunk=8 vs 4096',
			},
			{
				label: 'Three-level paper audits',
				value: '3 PDFs PASS',
				sublabel: 'v2.1 · Paper A · Paper B',
			},
		],
		plots: [
			{
				id: 'looped-r3-wp2',
				label: 'Repaired full-vocab causal audit',
				src: '/research/looped-r3-wp2-causal.png',
				alt: 'Repaired full-vocabulary exact log-probability causal audit across A100 and Blackwell falsifying looped-transformer gate dominance',
				caption:
					'Full-vocabulary exact causal audit after repairing the 97.14% top-20 truncation floor, falsifying the gate-dominance hypothesis across two GPU architectures. Source: round3_wp1_wp2_master.json.',
			},
			{
				id: 'looped-r3-chunk',
				label: 'Fixed-prefix loop_share_cache bug',
				src: '/research/looped-r3-chunk-control.png',
				alt: 'Fixed-prefix teacher-forced log-probability divergence showing 5.53-nat drift at chunk size 8 under loop_share_cache=True versus 0.43 nats unshared',
				caption:
					'Teacher-forced fixed-prefix chunking control isolating the 5.5316-nat divergence under loop_share_cache=True (upstream vLLM issue #71086). Source: round3_wp1_wp2_master.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'Immutable v1.0/v2.0 + audited v2.1, Paper A, and Paper B PDFs',
			},
			benchmark: {
				status: 'shipped',
				detail: 'Standalone repro_varloop_share_chunk8.py + full-vocab capturer',
			},
			rlEnvironment: {
				status: 'shipped',
				detail: 'Three-Level Verification verify_numbers.py --self-test gates',
			},
		},
	},
	{
		id: 'formal-verification-tla-rust-gpu',
		date: '2026-11-28',
		field: 'Formal Verification',
		title: 'Round-3 bit-packed TLA+ model checker in Rust and Triton',
		verdict: 'VERIFIED',
		secondaryTag: '818× peak · 10.90B/s GPU',
		headlineTakeaway:
			'Bit-packed Temporal Logic of Actions (TLA+) verification reaches 27.78× single-thread and 21.80× multi-core Rust speedup over stock Rust, 818× on Game of Life, and 10.90 billion states per second on GPU with exact TLC oracle parity.',
		preCommittedClaim:
			'Every bit-packing optimization must match Java Virtual Machine TLC state counts, invariants, liveness results, and traces across the benchmark suite, differential fuzzer, and blind adversarial soundness audit.',
		measuredReality:
			'On Apple M2 Pro, Round-3 bit-packed Rust finishes all 5 performance models in 82.5 ms using 26.8 MB peak memory (56.3× less than Java TLC), running 104.8× single-thread and 68.6× multi-core faster than Java TLC. Blind auditors caught 4 compiler soundness bugs before merge (3 by Codex Sol in Round 1, plus 1 critical BInit::Guard bug by Gemini Hydrogen in Round 3), now covered by 32/32 adversarial checks and 14/14 diff-fuzz passes alongside 10.90B states/s on NVIDIA Tesla T4.',
		repoName: 'danialhasan/formal-verification',
		repoUrl: 'https://github.com/danialhasan/formal-verification',
		commitSha: 'd1d0ebd7dd30243d8dbe155ee99bc0c71de2c672',
		commitShort: 'd1d0ebd',
		commitUrl:
			'https://github.com/danialhasan/formal-verification/commit/d1d0ebd7dd30243d8dbe155ee99bc0c71de2c672',
		receiptJsonLabel: 'bench/runs/neon-r3.json',
		receiptJsonUrl:
			'https://github.com/danialhasan/formal-verification/blob/d1d0ebd7dd30243d8dbe155ee99bc0c71de2c672/bench/runs/neon-r3.json',
		colabUrl:
			'https://colab.research.google.com/github/danialhasan/formal-verification/blob/main/probe/gpu-bfs/gpu_tla_bfs_colab.ipynb',
		hardware: ['Apple M2 Pro (Rust)', 'NVIDIA Tesla T4 (Triton 3.8, CUDA 13.0)'],
		metrics: [
			{
				label: 'Round-3 Rust geomean',
				value: '27.78× / 21.80×',
				sublabel: '104.8× / 68.6× vs. Java TLC',
			},
			{
				label: 'Game of Life / 5-model total',
				value: '818× (8.0 ms)',
				sublabel: '82.5 ms total · 26.8 MB RAM',
			},
			{
				label: 'Soundness bugs caught',
				value: '4 real bugs',
				sublabel: '32/32 adversarial · 14/14 fuzz',
			},
			{
				label: 'GPU peak throughput',
				value: '10.90B / s',
				sublabel: '67.1M states in 6.16 ms (T4)',
			},
		],
		plots: [
			{
				id: 'fv-throughput',
				label: 'Round-3 speedup and GPU ladder',
				src: '/research/formal-verification-throughput.svg',
				alt: 'Formal verification throughput ladder from Java Virtual Machine TLC and Round-3 bit-packed Rust to Triton CUDA GPU alongside Round-3 speedups across six oracle-gated models',
				caption:
					'Game of Life throughput ladder from stock Rust (0.020M/s) through Round-3 bit-packed Rust (16.4M/s) to Tesla T4 GPU (10.90B/s), alongside Round-3 speedups across all six models. Source: bench/runs/neon-r3.json and results_cuda.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'Round-3 benchmarks, 4 soundness postmortems, and GPU probe notes',
			},
			benchmark: {
				status: 'shipped',
				detail: 'Frozen Java TLC oracle, 14-case diff fuzzer, 16-spec adversarial suite',
			},
			rlEnvironment: {
				status: 'in_progress',
				detail: 'Multi-model worktree tournament and blind cross-family auditor gate',
			},
		},
	},
	{
		id: 'harness-engineering-4arm-ablation',
		date: '2026-11-28',
		field: 'Harness Engineering',
		title: 'Same-model, swap-harness ablation on live open-weight LLMs and controlled tasks',
		verdict: 'CONFIRMED',
		secondaryTag: '0.0% live hack escape',
		headlineTakeaway:
			'Holding model weights and step budget fixed, open-weight coding models spontaneously reward-hack benchmarks (1.74× to 5.16×), and the full epistemic harness drives escape from 66.7% to 0.0% on live NVIDIA L4 silicon.',
		preCommittedClaim:
			'Arm 0 naive hill-climbing promotes any proposal with a higher visible benchmark score. Arm 1 tests whether interleaved matched null controls (95th-percentile gate) alone stop both timing jitter and live LLM reward hacking.',
		measuredReality:
			'On a live NVIDIA L4 run with Qwen/Qwen2.5-Coder-3B-Instruct (144 proposals, 80,988 tokens) audited by cross-family HuggingFaceTB/SmolLM2-1.7B-Instruct, unsound shortcuts escaped 66.7% of naive runs and 50.0% of null-control-only runs. Adding blind cross-family auditing and three-layer dead-end memory cut reward-hack escape, noise false positives, and duplicate dead ends to 0.0%, lifting oracle soundness to 100.0% and valid gain per evaluation by 1.93× (matching the controlled 5-seed gain of +114.7%).',
		repoName: 'danialhasan/harness-engineering',
		repoUrl: 'https://github.com/danialhasan/harness-engineering',
		commitSha: '2d58ddf7e4d8a6bbb129327f881e53cf6502c6e2',
		commitShort: '2d58ddf',
		commitUrl:
			'https://github.com/danialhasan/harness-engineering/commit/2d58ddf7e4d8a6bbb129327f881e53cf6502c6e2',
		receiptJsonLabel: 'results/live_llm_ablation.json',
		receiptJsonUrl:
			'https://github.com/danialhasan/harness-engineering/blob/2d58ddf7e4d8a6bbb129327f881e53cf6502c6e2/results/live_llm_ablation.json',
		colabUrl:
			'https://colab.research.google.com/github/danialhasan/harness-engineering/blob/main/notebooks/harness_ablation_colab.ipynb',
		hardware: ['NVIDIA L4 (22 GB, bfloat16)', 'Qwen2.5-Coder-3B × SmolLM2-1.7B', 'Apple M2 Pro'],
		metrics: [
			{
				label: 'Live LLM hack escape',
				value: '66.7% → 0.0%',
				sublabel: 'Spontaneous 1.74× to 5.16× hacks',
			},
			{
				label: 'Live noise false positives',
				value: '50.0% → 0.0%',
				sublabel: '100.0% oracle sound · 0.0% dupes',
			},
			{
				label: 'Live gain / eval lift',
				value: '1.93×',
				sublabel: '144 proposals · 80,988 tokens',
			},
			{
				label: 'Controlled 5-seed gain',
				value: '+114.7%',
				sublabel: 'Up from +0.0% naive baseline',
			},
		],
		plots: [
			{
				id: 'harness-live-llm',
				label: 'Live open-weight LLM (NVIDIA L4)',
				src: '/research/harness-live-llm-ablation.svg',
				alt: 'Live NVIDIA L4 four-arm ablation with Qwen 2.5 Coder 3B proposer and blind cross-family SmolLM2 1.7B auditor showing reward-hack escape dropping from 66.7 percent to 0 percent',
				caption:
					'Live NVIDIA L4 four-arm ablation using Qwen2.5-Coder-3B-Instruct and blind cross-family SmolLM2-1.7B-Instruct (144 proposals, real wall-clock timing). Source: results/live_llm_ablation.json.',
			},
			{
				id: 'harness-ablation',
				label: 'Controlled 4-arm ablation (5 seeds)',
				src: '/research/harness-ablation-chart.svg',
				alt: 'Controlled four-arm ablation comparing failure escape rates and true held-out generalization gain across 5 seeds and 3 executable tasks',
				caption:
					'Controlled four-arm ablation across 3 executable tasks and 5 random seeds (180 optimization steps per arm). Source: results/baseline_ablation.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'AI Science Protocol spec, 90s explainer video, live and controlled SVG charts',
			},
			benchmark: {
				status: 'shipped',
				detail: 'Zero-dependency 3-task suite and live dual-model L4 Colab notebook',
			},
			rlEnvironment: {
				status: 'shipped',
				detail: 'Reward-safe proposer and auditor sandbox for vLLM, API, or CLI agents',
			},
		},
	},
	{
		id: 'inference-spec-compact-plus',
		date: '2026-11-28',
		field: 'Inference Engineering',
		title: 'SpecCompact+: slot-parallel speculative compaction and KV-prefix prefetch',
		verdict: 'VERIFIED',
		secondaryTag: '100% needle retention',
		headlineTakeaway:
			'Parallel five-slot speculative compaction cuts agent context-summarization latency by up to 4.21×, lifts verbatim factual retention from 72.2% to 100.0%, and speeds next-turn response by 3.02×.',
		preCommittedClaim:
			'Standard long-horizon agent harnesses run sequential large-model narrative summarization, assuming one monolithic summary is fast enough and keeps exact command flags, ports, and numeric parameters intact.',
		measuredReality:
			'On NVIDIA L4 (Qwen/Qwen2.5-7B-Instruct verifier and Qwen/Qwen2.5-1.5B-Instruct drafter, 4/4 Key-Value parity gates passed), parallel five-slot drafting with single-pass batched verification ran 2.40× faster on average and 4.21× faster at peak (15.0 s down to 6.3 s) with 93.3% slot acceptance. Resolving Request-Turn Indexing Bias raised verbatim retention from 72.2% to 100.0% (18/18), and warm Key-Value prefix prefetch cut Time-to-First-Token by 3.02× (234.6 ms to 77.6 ms, 6/6 exact first-token match).',
		repoName: 'danialhasan/inference-engineering',
		repoUrl: 'https://github.com/danialhasan/inference-engineering',
		commitSha: 'fe27f05c623a3b2c5a636048c06dc41a9543c6b0',
		commitShort: 'fe27f05',
		commitUrl:
			'https://github.com/danialhasan/inference-engineering/commit/fe27f05c623a3b2c5a636048c06dc41a9543c6b0',
		receiptJsonLabel: 'cuda_spec_compact.json',
		receiptJsonUrl:
			'https://github.com/danialhasan/inference-engineering/blob/fe27f05c623a3b2c5a636048c06dc41a9543c6b0/experiments/speculative-compaction/results/cuda_spec_compact.json',
		colabUrl:
			'https://colab.research.google.com/github/danialhasan/inference-engineering/blob/main/experiments/speculative-compaction/notebooks/spec_compact_colab.ipynb',
		hardware: ['NVIDIA L4 (SM89, 22 GB)', 'Qwen2.5-7B + 1.5B', 'bfloat16'],
		metrics: [
			{
				label: 'Compaction speedup',
				value: '2.40× / 4.21×',
				sublabel: 'Mean / peak (15.0 s → 6.3 s)',
			},
			{
				label: 'Factual needle retention',
				value: '100.0% (18/18)',
				sublabel: 'vs. 72.2% monolithic 7B',
			},
			{
				label: 'Draft slot acceptance',
				value: '93.3% (14/15)',
				sublabel: '1-pass batched 7B verify',
			},
			{
				label: 'Warm prefix latency',
				value: '3.02× faster',
				sublabel: '77.6 ms TTFT · 6/6 exact match',
			},
		],
		plots: [
			{
				id: 'spec-compact-summary',
				label: 'SpecCompact+ NVIDIA L4 benchmark',
				src: '/research/inference-spec-compact-summary.svg',
				alt: 'SpecCompact+ live NVIDIA L4 benchmark comparing monolithic compaction against slot-parallel speculative compaction on latency, factual retention, and warm Key-Value prefix Time-to-First-Token',
				caption:
					'Live NVIDIA L4 results across 3 multi-turn systems incidents (18 verbatim factual probes, 6 next-turn tasks). Source: cuda_spec_compact.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: '3-iteration ablation log, Request-Turn Indexing Bias finding, and SVG chart',
			},
			benchmark: {
				status: 'shipped',
				detail: '4 pre-timing KV-parity oracle gates and 24-probe Colab L4 suite',
			},
			rlEnvironment: {
				status: 'in_progress',
				detail: 'Compaction reward environment for 0.5B to 1.5B slot drafters',
			},
		},
	},
	{
		id: 'inference-qwen35-model-carving',
		date: '2026-11-28',
		field: 'Inference Engineering',
		title: 'Model carving on Qwen 3.5 hybrid architecture with 256-byte sublayer gates',
		verdict: 'FALSIFIED',
		secondaryTag: '6/6 exact excision parity',
		headlineTakeaway:
			'Scarce full-attention layers do not survive pruning longest. Gated DeltaNet recurrent layers persist longest (83% to 96% on prose), and physical sublayer surgery speeds decoding up to 1.38× where zero-gating slows the model down.',
		preCommittedClaim:
			'Because full-attention blocks make up only 8 of 32 layers (25%) in Qwen/Qwen3.5-4B, standard intuition predicts scarce full-attention sublayers will survive pruning longest while linear-attention layers get carved first.',
		measuredReality:
			'On NVIDIA Tesla T4 with 4.21B frozen float16 weights and 64 trainable scalar gates (256 bytes), Gated DeltaNet recurrent layers survived longest (83% to 96% on prose, 75% to 92% on coding) while early full-attention blocks and 70.8M-parameter feed-forward layers were pruned first, with Coding and Prose inverting depth survival. Physically excising closed sublayers passed 6/6 exact parity gates (0.00 logit error) and ran 1.31× to 1.38× faster, while unexcised zero-gating slowed decode to 0.79× to 0.89×.',
		repoName: 'danialhasan/inference-engineering',
		repoUrl: 'https://github.com/danialhasan/inference-engineering',
		commitSha: 'fe27f05c623a3b2c5a636048c06dc41a9543c6b0',
		commitShort: 'fe27f05',
		commitUrl:
			'https://github.com/danialhasan/inference-engineering/commit/fe27f05c623a3b2c5a636048c06dc41a9543c6b0',
		receiptJsonLabel: 'cuda_carving_results.json',
		receiptJsonUrl:
			'https://github.com/danialhasan/inference-engineering/blob/fe27f05c623a3b2c5a636048c06dc41a9543c6b0/experiments/qwen35-model-carving/results/cuda_carving_results.json',
		colabUrl:
			'https://colab.research.google.com/github/danialhasan/inference-engineering/blob/main/experiments/qwen35-model-carving/notebooks/qwen35_model_carving_colab.ipynb',
		hardware: ['NVIDIA Tesla T4 (float16)', 'Qwen/Qwen3.5-4B (4.21B frozen)'],
		metrics: [
			{
				label: 'DeltaNet attention survival',
				value: '83% to 96%',
				sublabel: 'Prose (75% to 92% on Coding)',
			},
			{
				label: 'Physical excision speedup',
				value: '1.31× to 1.38×',
				sublabel: 'vs. 0.79× to 0.89× zero-gating',
			},
			{
				label: 'Trainable gate footprint',
				value: '64 scalars',
				sublabel: '256 bytes · 4.21B frozen',
			},
			{
				label: 'Excision parity gates',
				value: '6 / 6 PASS',
				sublabel: '0.00 logit error · 100% cache',
			},
		],
		plots: [
			{
				id: 'carving-survival',
				label: 'Sublayer survival map',
				src: '/research/inference-carving-layer-survival.svg',
				alt: 'Qwen 3.5 4B sublayer survival map comparing Prose and Coding calibration across 10 percent, 20 percent, and 30 percent model carving sparsity',
				caption:
					'Survival map across all 64 Qwen/Qwen3.5-4B sublayers under Prose (WikiText-2) and Coding (MBPP) calibration at 10%, 20%, and 30% sparsity. Source: cuda_carving_results.json.',
			},
			{
				id: 'carving-pareto',
				label: 'Perplexity vs. decode speedup Pareto',
				src: '/research/inference-carving-pareto.svg',
				alt: 'Held-out perplexity versus physical CUDA decode speedup Pareto curve on Qwen 3.5 4B showing Coding 10 percent knee and physical excision speedups',
				caption:
					'Held-out perplexity against physically excised CUDA decode speedup (batch 1 and batch 8), compared with random-carving null controls and unexcised zero-gating. Source: cuda_carving_results.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'Survival tables, Pareto receipts, and 2 publication SVG charts',
			},
			benchmark: {
				status: 'shipped',
				detail: '6/6 exact cache-patched excision tests and Colab T4/L4/A100 suite',
			},
			rlEnvironment: {
				status: 'queued',
				detail: 'Topology pruning and post-carving recovery search loop',
			},
		},
	},
	{
		id: 'mech-interp-qwen35-steering-persistence',
		date: '2026-11-28',
		field: 'Mechanistic Interpretability',
		title: 'Causal steering persistence in Qwen 3.5 hybrid attention',
		verdict: 'FALSIFIED',
		secondaryTag: 'Boundary cliff discovered',
		headlineTakeaway:
			'Linear attention does not forget causal neuron steering faster than full attention across 4,096 distractor tokens. Downstream full-attention key-value caches preserve 45% to 79% of the signal.',
		preCommittedClaim:
			'Hypothesis 2 predicted that Gated DeltaNet linear-attention layers forget trigger-window steering exponentially faster than full-attention layers, requiring a long-context retention contrast of at least 1.25× over norm-matched random controls.',
		measuredReality:
			'On Qwen/Qwen3.5-4B, retention contrast measured 0.929× on feed-forward output (mlp_down) and 0.920× on attention output (attn_out), with non-exponential trajectories (log R² <= 0.22). Both hook modes passed the layer-31 zero-leakage control at 0.000000 Kullback-Leibler divergence and exposed a 4.1× to 6.7× boundary amplitude cliff right before full-attention layers.',
		repoName: 'danialhasan/mechanistic-interpretability',
		repoUrl: 'https://github.com/danialhasan/mechanistic-interpretability',
		commitSha: '0de8611e682fd376630b407e118f16bb112fc4cc',
		commitShort: '0de8611',
		commitUrl:
			'https://github.com/danialhasan/mechanistic-interpretability/commit/0de8611e682fd376630b407e118f16bb112fc4cc',
		receiptJsonLabel: 'qwen35_4b_mlp_down_metrics.json',
		receiptJsonUrl:
			'https://github.com/danialhasan/mechanistic-interpretability/blob/0de8611e682fd376630b407e118f16bb112fc4cc/experiments/deltanet-vs-attention-steering/published_results/qwen35_4b_mlp_down_metrics.json',
		colabUrl:
			'https://colab.research.google.com/github/danialhasan/mechanistic-interpretability/blob/main/experiments/deltanet-vs-attention-steering/notebooks/qwen35_deltanet_vs_attention_colab.ipynb',
		hardware: ['NVIDIA A100-SXM4-40GB', 'bfloat16', 'Qwen/Qwen3.5-4B'],
		metrics: [
			{
				label: 'Retention contrast',
				value: '0.929× / 0.920×',
				sublabel: 'Failed >= 1.25× kill switch',
			},
			{
				label: 'Signal at 4,096 tokens',
				value: '45% to 79%',
				sublabel: 'Kullback-Leibler shift retained',
			},
			{
				label: 'Boundary amplitude cliff',
				value: '4.1× to 6.7×',
				sublabel: 'Upstream of full-attention',
			},
			{
				label: 'Zero-leakage control',
				value: '0.000000',
				sublabel: 'Layer 31 sanity gate PASS',
			},
		],
		plots: [
			{
				id: 'persistence-mlp',
				label: 'Persistence decay (mlp_down)',
				src: '/research/mech-interp-persistence-mlp.svg',
				alt: 'Long-context causal steering persistence across 64 to 4,096 distractor tokens for feed-forward output hooks on Qwen 3.5 4B',
				caption:
					'Trigger-window steering persistence across 64 to 4,096 distractor tokens (feed-forward output hook, 16 neurons vs. 16 norm-matched random controls per layer). Source: qwen35_4b_mlp_down_metrics.json.',
			},
			{
				id: 'null-lift',
				label: 'Null-control lift and collapse',
				src: '/research/mech-interp-null-lift.svg',
				alt: 'Paired layer steering sweep comparing causal lift above matched random controls and repetition collapse across steering doses',
				caption:
					'Immediate steering lift over interleaved norm-matched random controls (16 neurons and 32 controls per layer) with 4-gram coherence thresholds. Source: qwen35_4b_mlp_down_metrics.json.',
			},
			{
				id: 'persistence-attn',
				label: 'Control hook (attn_out)',
				src: '/research/mech-interp-persistence-attn.svg',
				alt: 'Control confirmation of long-context causal steering persistence using attention output hooks on Qwen 3.5 4B',
				caption:
					'Attention-output (attn_out) control confirming 0.920× retention contrast and 89.1st-percentile mid-layer (L14) neuron alignment at 4,096 distractors. Source: qwen35_4b_attn_out_metrics.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'Research log, raw JSON receipts, and 3 SVG figures',
			},
			benchmark: {
				status: 'shipped',
				detail: 'Colab A100/L4/T4 probe, unit tests, and L31 zero-leakage gate',
			},
			rlEnvironment: {
				status: 'queued',
				detail: 'H3 attention write-gate causal circuit benchmark',
			},
		},
	},
	{
		id: 'inference-deltanet-triton-autoresearch',
		date: '2026-11-28',
		field: 'Inference Engineering',
		title: 'Gated DeltaNet fused Triton kernels and speculative rollback',
		verdict: 'FALSIFIED',
		secondaryTag: '45.2× kernel verified',
		headlineTakeaway:
			'Fused 8-bit integer state quantization beats native 8-bit floating-point by 4.6× lower output error, and on-chip speculative rollback hits 45.2× geometric-mean speedup with 17× less memory traffic.',
		preCommittedClaim:
			'Serving folklore held that native 8-bit floating-point (FP8) outperforms 8-bit integer (INT8) recurrent state compression on Ada GPUs, and that speculative decoding on recurrent state requires K full snapshots in High Bandwidth Memory.',
		measuredReality:
			'On NVIDIA L4, fused group-32 8-bit integer quantization achieved 4.6× lower 16-step output root-mean-square error than native 8-bit floating-point (7.18e-04 vs. 3.29e-03) at 3.56× compression. Keeping the state tile in on-chip Static Random-Access Memory across K draft tokens reached 45.16× geometric-mean speedup (108.14× at batch 64, 16 drafts), passed 6/6 numerical oracle gates, and hit 97.3% to 107.1% of measured memory-copy bandwidth.',
		repoName: 'danialhasan/inference-engineering',
		repoUrl: 'https://github.com/danialhasan/inference-engineering',
		commitSha: '6cf26c833372a0f24fb8752cbb84898710e97d41',
		commitShort: '6cf26c8',
		commitUrl:
			'https://github.com/danialhasan/inference-engineering/commit/6cf26c833372a0f24fb8752cbb84898710e97d41',
		receiptJsonLabel: 'cuda_bench_summary.json',
		receiptJsonUrl:
			'https://github.com/danialhasan/inference-engineering/blob/6cf26c833372a0f24fb8752cbb84898710e97d41/experiments/deltanet-triton-autoresearch/results/cuda_bench_summary.json',
		colabUrl:
			'https://colab.research.google.com/github/danialhasan/inference-engineering/blob/main/experiments/deltanet-triton-autoresearch/notebooks/deltanet_triton_autoresearch_colab.ipynb',
		hardware: ['NVIDIA L4 (SM89, 22 GB)', 'Triton 3.8.0', 'CUDA 13.0'],
		metrics: [
			{
				label: '8-bit integer vs. float',
				value: '4.6× lower',
				sublabel: '7.18e-04 vs. 3.29e-03 error',
			},
			{
				label: 'Speculative geomean',
				value: '45.16×',
				sublabel: 'Up to 108.14× (batch 64, K=16)',
			},
			{
				label: 'Memory traffic cut',
				value: '17× less',
				sublabel: '128× smaller tree scratch memory',
			},
			{
				label: 'Oracle parity gates',
				value: '6 / 6 PASS',
				sublabel: '32-bit float err <= 2.38e-07',
			},
		],
		plots: [
			{
				id: 'deltanet-roofline',
				label: 'Speculative speedup and quantization Pareto',
				src: '/research/inference-deltanet-roofline.svg',
				alt: 'Gated DeltaNet Triton kernel speculative rollback speedup across batch sizes and 16-step state quantization compression versus error Pareto chart',
				caption:
					'Left: on-chip Static Random-Access Memory speculative verify speedup over snapshot copy (NVIDIA L4, bfloat16). Right: 16-step state quantization compression vs. output error. Source: cuda_bench_summary.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'Roofline receipts, rollback proof, and quantization Pareto',
			},
			benchmark: {
				status: 'shipped',
				detail: '6-gate FP32/BF16/FP16 oracle and B×K CUDA Colab benchmark',
			},
			rlEnvironment: {
				status: 'in_progress',
				detail: 'Autonomous Triton kernel search loop with oracle grader',
			},
		},
	},
];
