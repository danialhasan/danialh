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
			'Killed 3 myths: linear-attention decay, FP8 over INT8, and scarce attention survival.',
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
