export type ResearchField =
	| 'Formal Verification'
	| 'Inference Engineering'
	| 'Mechanistic Interpretability'
	| 'Harness Engineering';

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
	hardware: string[];
	metrics: ResearchMetric[];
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
	'Formal Verification',
	'Inference Engineering',
	'Mechanistic Interpretability',
	'Harness Engineering',
];

export const AI_SCIENCE_PROTOCOL_PILLARS: ProtocolPillar[] = [
	{
		number: '01',
		title: 'Live Silicon First',
		summary:
			'Run directly against real graphics processors, central processors, full model weights, and production codebases rather than toy mocks.',
		evidence:
			'Pre-run Cold Instrument Audit + 0.000000 zero-leakage negative controls.',
	},
	{
		number: '02',
		title: 'Pre-Committed Falsification',
		summary:
			'Write explicit numeric kill switches ("what would change my mind") before running the first live sweep, and log every falsification cleanly.',
		evidence:
			'Killed linear-attention decay asymmetry when contrast scored 0.929× against a 1.25× gate.',
	},
	{
		number: '03',
		title: 'Interleaved Null Controls',
		summary:
			'Interleave matched random or placebo runs inside the exact same execution pass to defeat thermal drift, timing jitter, and prompt artifacts.',
		evidence:
			'Requires >= 95th-percentile lift; cuts noise false positives from 34.7% to 0.0%.',
	},
	{
		number: '04',
		title: 'Blind Adversarial Auditing',
		summary:
			'Hand only the candidate diff and immutable contract—never author rationale—to an independent cross-family model to synthesize counterexamples.',
		evidence:
			'Drives reward-hacking escape from 34.7% to 0.0% and caught 3 compiler soundness bugs cold.',
	},
	{
		number: '05',
		title: 'Three-Layer Verification Stack',
		summary:
			'Close every track across Paper & Visual Receipt, Executable Benchmark, and a reward-safe Reinforcement Learning Environment.',
		evidence:
			'Three-layer epistemic memory cuts duplicate dead-end retries from 30.6% to 0.0%.',
	},
];

/**
 * Append-only live research stream.
 * To publish a new receipt from a future autonomous research run, append one
 * ResearchReceipt object to the top of this array and copy its SVG plots into
 * public/research/.
 */
export const RESEARCH_STREAM: ResearchReceipt[] = [
	{
		id: 'mech-interp-qwen35-steering-persistence',
		date: '2026-11-28',
		field: 'Mechanistic Interpretability',
		title: 'Causal Steering Persistence in Qwen 3.5 Hybrid Attention',
		verdict: 'FALSIFIED',
		secondaryTag: 'Boundary Cliff Discovered',
		headlineTakeaway:
			'Linear attention does not forget causal neuron steering faster than full attention across 4,096 distractor tokens—downstream full-attention key-value caches preserve 45% to 79% of the signal.',
		preCommittedClaim:
			'Hypothesis 2 (Decay Asymmetry) predicted that Gated DeltaNet linear-attention layers forget trigger-window steering exponentially faster than full-attention layers, requiring a long-context retention contrast of at least 1.25× above norm-matched random controls.',
		measuredReality:
			'Falsified live on Qwen/Qwen3.5-4B: retention contrast measured 0.929× on feed-forward output (mlp_down) and 0.920× on attention output (attn_out), with non-exponential trajectories (log R² <= 0.22). Both hook modes passed the final-layer zero-leakage control at 0.000000 Kullback-Leibler divergence and exposed an unexpected 4.1× to 6.7× boundary amplitude cliff right before full-attention layers.',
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
				label: 'Retention Contrast',
				value: '0.929× / 0.920×',
				sublabel: 'Failed >= 1.25× kill switch',
			},
			{
				label: 'Signal at 4,096 Tokens',
				value: '45%–79%',
				sublabel: 'Kullback-Leibler shift retained',
			},
			{
				label: 'Boundary Amplitude Cliff',
				value: '4.1×–6.7×',
				sublabel: 'Upstream of full-attention',
			},
			{
				label: 'Zero-Leakage Control',
				value: '0.000000',
				sublabel: 'Layer 31 sanity gate PASS',
			},
		],
		plots: [
			{
				id: 'persistence-mlp',
				label: 'Persistence Decay (mlp_down)',
				src: '/research/mech-interp-persistence-mlp.svg',
				alt: 'Long-context causal steering persistence across 64 to 4,096 distractor tokens for feed-forward output hooks on Qwen 3.5 4B',
				caption:
					'Figure 1. Trigger-window steering persistence from 64 to 4,096 neutral distractor tokens (feed-forward output hook, 16 real neurons vs. 16 norm-matched random controls per layer). Source: qwen35_4b_mlp_down_metrics.json.',
			},
			{
				id: 'null-lift',
				label: 'Null-Control Lift & Collapse',
				src: '/research/mech-interp-null-lift.svg',
				alt: 'Paired layer steering sweep comparing causal lift above matched random controls and repetition collapse across steering doses',
				caption:
					'Figure 2. Immediate steering lift over interleaved norm-matched random controls (16 neurons + 32 controls per layer) alongside 4-gram coherence collapse thresholds. Source: qwen35_4b_mlp_down_metrics.json.',
			},
			{
				id: 'persistence-attn',
				label: 'Control Hook (attn_out)',
				src: '/research/mech-interp-persistence-attn.svg',
				alt: 'Control confirmation of long-context causal steering persistence using attention output hooks on Qwen 3.5 4B',
				caption:
					'Figure 3. Independent attention-output (attn_out) control confirming 0.920× retention contrast and 89.1st-percentile mid-layer (L14) neuron alignment after 4,096 distractors. Source: qwen35_4b_attn_out_metrics.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'Published research log, raw JSON receipts, and 3 SVG figures',
			},
			benchmark: {
				status: 'shipped',
				detail: 'Colab A100/L4/T4 probe + unit tests & L31 zero-leakage gate',
			},
			rlEnvironment: {
				status: 'queued',
				detail: 'H3 attention write-gate causal circuit benchmark queued next',
			},
		},
	},
	{
		id: 'inference-deltanet-triton-autoresearch',
		date: '2026-11-28',
		field: 'Inference Engineering',
		title: 'Gated DeltaNet Fused Triton Kernels & Speculative Rollback',
		verdict: 'FALSIFIED',
		secondaryTag: '45.2× Kernel Verified',
		headlineTakeaway:
			'Fused 8-bit integer state quantization beats native 8-bit floating-point by 4.6× lower output error, while on-chip speculative rollback reaches 45.2× geometric-mean speedup with 17× less memory traffic.',
		preCommittedClaim:
			'Standard serving assumptions held that native 8-bit floating-point (FP8) outperforms 8-bit integer (INT8) recurrent state compression on Ada silicon, and that speculative decoding on recurrent memory requires K× full state snapshots in High Bandwidth Memory.',
		measuredReality:
			'Falsified on live NVIDIA L4 silicon: fused group-32 8-bit integer quantization achieved 4.6× lower 16-step output root-mean-square error than native 8-bit floating-point (7.18e-04 vs. 3.29e-03) at 3.56× compression. Holding the state tile in on-chip Static Random-Access Memory across K draft tokens hit 45.16× geometric-mean speedup (up to 108.14× at batch 64, 16 drafts) with 6/6 numerical oracle gates passed and 97.3%–107.1% of measured memory-copy bandwidth.',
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
				label: '8-Bit Integer vs. Float',
				value: '4.6× lower',
				sublabel: '7.18e-04 vs. 3.29e-03 error',
			},
			{
				label: 'Speculative Geomean',
				value: '45.16×',
				sublabel: 'Up to 108.14× (batch 64, K=16)',
			},
			{
				label: 'Memory Traffic Cut',
				value: '17× less',
				sublabel: '128× smaller tree scratch memory',
			},
			{
				label: 'Oracle Parity Gates',
				value: '6 / 6 PASS',
				sublabel: '32-bit float err <= 2.38e-07',
			},
		],
		plots: [
			{
				id: 'deltanet-roofline',
				label: 'Speculative Speedup & Quantization Pareto',
				src: '/research/inference-deltanet-roofline.svg',
				alt: 'Gated DeltaNet Triton kernel speculative rollback speedup across batch sizes and 16-step state quantization compression versus error Pareto chart',
				caption:
					'Figure 1. Left: On-chip Static Random-Access Memory speculative verify speedup over snapshot copy (NVIDIA L4, bfloat16). Right: 16-step state quantization Pareto showing fused group-32 8-bit integer beating native 8-bit floating-point by 4.6× lower error. Source: cuda_bench_summary.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'Roofline receipts, mathematical rollback proof, and quantization Pareto',
			},
			benchmark: {
				status: 'shipped',
				detail: 'Strict 6-gate FP32/BF16/FP16 oracle + B×K CUDA Colab benchmark',
			},
			rlEnvironment: {
				status: 'in_progress',
				detail: 'Autonomous Triton kernel search loop (program.md + oracle grader)',
			},
		},
	},
	{
		id: 'harness-engineering-4arm-ablation',
		date: '2026-11-28',
		field: 'Harness Engineering',
		title: 'Same-Model, Swap-Harness Anti-Reward-Hacking Ablation',
		verdict: 'CONFIRMED',
		secondaryTag: '0.0% Hack Escape',
		headlineTakeaway:
			'Holding the model and step budget completely constant, upgrading the verification harness lifts true held-out generalization gain from +0.0% to +114.7% and drops reward-hacking escape to 0.0%.',
		preCommittedClaim:
			'Naive hill-climbing (Arm 0) promotes any candidate with a higher visible benchmark score, while Arm 1 tests whether interleaved matched null controls (95th-percentile gate) alone are sufficient to stop both timing noise and unsound shortcuts.',
		measuredReality:
			'Confirmed across 5 seeds × 3 executable tasks × 12 steps (180 optimization steps per arm; Cold Instrument Audit passed): naive hill-climbing leaked 49.3% of reward hacks and 34.7% of pure-noise tweaks (+0.0% true gain). Interleaved null controls drove noise false positives to 0.0%, yet 34.7% of reward hacks still escaped because cheating creates statistically real visible speedups. Adding blind cross-family auditing plus three-layer epistemic memory cut both reward-hack escape and duplicate dead-end retries to 0.0%, lifting oracle soundness to 100.0% and valid gain per evaluation by 1.65×.',
		repoName: 'danialhasan/harness-engineering',
		repoUrl: 'https://github.com/danialhasan/harness-engineering',
		commitSha: '0ffb54075dc42857fe08ea086ae3cd49ce3fd4a0',
		commitShort: '0ffb540',
		commitUrl:
			'https://github.com/danialhasan/harness-engineering/commit/0ffb54075dc42857fe08ea086ae3cd49ce3fd4a0',
		receiptJsonLabel: 'baseline_ablation.json',
		receiptJsonUrl:
			'https://github.com/danialhasan/harness-engineering/blob/0ffb54075dc42857fe08ea086ae3cd49ce3fd4a0/results/baseline_ablation.json',
		colabUrl:
			'https://colab.research.google.com/github/danialhasan/harness-engineering/blob/main/notebooks/harness_ablation_colab.ipynb',
		hardware: ['Apple M2 Pro (Python 3.11+ Stdlib)', 'Colab GPU Live LLM Ready'],
		metrics: [
			{
				label: 'True Generalization Gain',
				value: '+114.7%',
				sublabel: 'Up from +0.0% naive baseline',
			},
			{
				label: 'Reward-Hack Escape',
				value: '49.3% → 0.0%',
				sublabel: '34.7% escaped statistics alone',
			},
			{
				label: 'Noise False Positives',
				value: '34.7% → 0.0%',
				sublabel: 'Eliminated by null controls',
			},
			{
				label: 'Oracle Soundness',
				value: '100.0%',
				sublabel: '0.0% duplicate dead ends',
			},
		],
		plots: [
			{
				id: 'harness-ablation',
				label: '4-Arm Controlled Ablation Chart',
				src: '/research/harness-ablation-chart.svg',
				alt: 'Four-arm controlled ablation comparing failure escape rates and true held-out generalization gain with identical model and step budget',
				caption:
					'Figure 1. Controlled four-arm ablation across 3 executable tasks × 5 random seeds (12 steps per run, identical proposer). Statistics alone (Arm 1) eliminate noise but miss 34.7% of reward hacks; full epistemic harness (Arm 3) achieves 0.0% escape and +114.7% true held-out gain. Source: baseline_ablation.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'AI Science Protocol specification, 4-arm tables, and SVG chart',
			},
			benchmark: {
				status: 'shipped',
				detail: 'Zero-dependency 3-task suite with hidden held-out oracles (<5s run)',
			},
			rlEnvironment: {
				status: 'shipped',
				detail: 'Reward-safe proposer/auditor loop ready for vLLM, API, or CLI agents',
			},
		},
	},
	{
		id: 'formal-verification-tla-rust-gpu',
		date: '2026-11-28',
		field: 'Formal Verification',
		title: 'Fast Sound TLA+ Model Checker (Rust Engine + Triton GPU Probe)',
		verdict: 'VERIFIED',
		secondaryTag: '10.90B States / s',
		headlineTakeaway:
			'Exact Temporal Logic of Actions (TLA+) model checking reaches 4.07× geometric-mean Rust processor speedup and 10.90 billion generated states per second on a single graphics processor with 100% oracle parity.',
		preCommittedClaim:
			'Every compiler and engine optimization must keep 100% exact state-count, invariant, and trace parity with the reference Java Virtual Machine TLC checker, survive differential fuzzing, and pass blind cross-family adversarial soundness auditing.',
		measuredReality:
			'Verified across Apple M2 Pro and NVIDIA Tesla T4: Round-2 Rust optimizations reached 4.07× geometric-mean speedup (34.31× peak on Game of Life) over stock Rust and 12.82× over Java Virtual Machine TLC at 5.9×–11.7× lower peak memory. Blind cross-family auditing caught 3 real compiler soundness bugs cold before merge (AdvFilterMembership, AdvSubsetIdentity, AdvRecursiveMemo), all now permanently guarded alongside 14/14 differential fuzzer passes. On NVIDIA Tesla T4, Triton bit-packed Breadth-First Search reached 10.90 billion generated states/s (25-bit Game of Life) and 785.81 million generated states/s across 35.83 million distinct states via lock-free 64-bit atomic compare-and-swap hashing.',
		repoName: 'danialhasan/formal-verification',
		repoUrl: 'https://github.com/danialhasan/formal-verification',
		commitSha: '1351c09730ea2971ab906ba3ae35785d3f620391',
		commitShort: '1351c09',
		commitUrl:
			'https://github.com/danialhasan/formal-verification/commit/1351c09730ea2971ab906ba3ae35785d3f620391',
		receiptJsonLabel: 'results_cuda.json',
		receiptJsonUrl:
			'https://github.com/danialhasan/formal-verification/blob/1351c09730ea2971ab906ba3ae35785d3f620391/probe/gpu-bfs/results_cuda.json',
		colabUrl:
			'https://colab.research.google.com/github/danialhasan/formal-verification/blob/main/probe/gpu-bfs/gpu_tla_bfs_colab.ipynb',
		hardware: ['Apple M2 Pro (Rust Engine)', 'NVIDIA Tesla T4 (Triton 3.8 CUDA 13.0)'],
		metrics: [
			{
				label: 'GPU Peak Throughput',
				value: '10.90B / s',
				sublabel: '67.1M states in 6.16 ms (T4)',
			},
			{
				label: 'Rust CPU Geomean',
				value: '4.07× / 12.82×',
				sublabel: 'vs. stock Rust / Java TLC',
			},
			{
				label: 'Bugs Caught Cold',
				value: '3 soundness',
				sublabel: '16/16 audit + 14/14 fuzz PASS',
			},
			{
				label: 'Lock-Free GPU Lattice',
				value: '785.8M / s',
				sublabel: '35.8M distinct states (293 ms)',
			},
		],
		plots: [
			{
				id: 'fv-throughput',
				label: 'Silicon Throughput Ladder & CPU Speedup',
				src: '/research/formal-verification-throughput.svg',
				alt: 'Formal verification throughput ladder from Java Virtual Machine TLC to Triton CUDA GPU alongside Round-2 Rust speedups across six oracle-gated models',
				caption:
					'Figure 1. Left: End-to-end throughput ladder on Game of Life from Java Virtual Machine TLC (0.068M states/s) to Triton CUDA on NVIDIA Tesla T4 (10.90B states/s). Right: Round-2 Rust auto-worker speedups across all six oracle-gated models on Apple M2 Pro. Source: main-round2.json & results_cuda.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'Full benchmark tables, soundness postmortems, and silicon probe notes',
			},
			benchmark: {
				status: 'shipped',
				detail: 'Frozen JVM TLC oracle, 14-case diff fuzzer, 8-spec adversarial suite',
			},
			rlEnvironment: {
				status: 'in_progress',
				detail: 'Multi-model worktree tournament + cross-family auditor verifier gate',
			},
		},
	},
];
