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
			'Killed linear-attention decay, FP8-over-INT8, and scarce full-attention pruning myths.',
	},
	{
		number: '03',
		title: 'Interleaved Null Controls',
		summary:
			'Interleave matched random or placebo runs inside the exact same execution pass to defeat thermal drift, timing jitter, and prompt artifacts.',
		evidence:
			'Requires >= 95th-percentile lift; cuts noise false positives to 0.0% on both scripted and live LLMs.',
	},
	{
		number: '04',
		title: 'Blind Adversarial Auditing',
		summary:
			'Hand only the candidate diff and immutable contract—never author rationale—to an independent cross-family model to synthesize counterexamples.',
		evidence:
			'Eliminates live LLM reward-hacking (66.7% -> 0.0%) and caught 4 compiler soundness bugs cold.',
	},
	{
		number: '05',
		title: 'Three-Layer Verification Stack',
		summary:
			'Close every track across Paper & Visual Receipt, Executable Benchmark, and a reward-safe Reinforcement Learning Environment.',
		evidence:
			'Three-layer epistemic memory cuts duplicate dead-end retries to 0.0% across controlled and live runs.',
	},
];

/**
 * Append-only live research stream.
 * To publish a new receipt from a future autonomous research run, prepend one
 * ResearchReceipt object to this array and copy its SVG plots into public/research/.
 */
export const RESEARCH_STREAM: ResearchReceipt[] = [
	{
		id: 'formal-verification-tla-rust-gpu',
		date: '2026-11-28',
		field: 'Formal Verification',
		title: 'Round-3 Bit-Packed TLA+ Model Checker (Rust Engine + Triton GPU)',
		verdict: 'VERIFIED',
		secondaryTag: '818× Peak · 10.90B/s GPU',
		headlineTakeaway:
			'Auto-detected bit-packed Temporal Logic of Actions (TLA+) verification reaches 27.78× single-thread and 21.80× multi-core Rust speedup (104.8× vs. Java TLC), 818× on Game of Life, and 10.90 billion states per second on GPU with 100% exact oracle parity.',
		preCommittedClaim:
			'Every Data-Oriented Design and bit-packing optimization must maintain 100% exact state-count, invariant, liveness, and trace parity with the reference Java Virtual Machine TLC checker, survive differential fuzzing, and pass blind cross-family adversarial soundness auditing.',
		measuredReality:
			'Verified on Apple M2 Pro and NVIDIA Tesla T4: Round-3 bit-packed Rust finishes all 5 performance models in 82.5 ms total (26.8 MB peak memory — 56.3× lower than Java TLC), hitting 27.78× single-thread / 21.80× auto geomean over stock Rust (104.8× / 68.6× vs. Java TLC) and 818.24× on Game of Life (8.0 ms). Blind auditors caught 4 real compiler soundness bugs cold (3 by Codex Sol in Round 1 + 1 critical BInit::Guard P0 by Gemini Hydrogen in Round 3), now guarded across 32/32 adversarial checks and 14/14 diff-fuzz passes, alongside 10.90B states/s on Tesla T4.',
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
		hardware: ['Apple M2 Pro (Bit-Packed Rust)', 'NVIDIA Tesla T4 (Triton 3.8 CUDA 13.0)'],
		metrics: [
			{
				label: 'Round-3 Rust Geomean',
				value: '27.78× / 21.80×',
				sublabel: '104.8× / 68.6× vs. Java TLC',
			},
			{
				label: 'Game of Life / 5-Model Total',
				value: '818× (8.0 ms)',
				sublabel: '82.5 ms total · 26.8 MB RAM',
			},
			{
				label: 'Soundness Bugs Caught Cold',
				value: '4 real bugs',
				sublabel: '32/32 adversarial + 14/14 fuzz',
			},
			{
				label: 'GPU Peak Throughput',
				value: '10.90B / s',
				sublabel: '67.1M states in 6.16 ms (T4)',
			},
		],
		plots: [
			{
				id: 'fv-throughput',
				label: 'Round-3 Bit-Packed Speedup & GPU Ladder',
				src: '/research/formal-verification-throughput.svg',
				alt: 'Formal verification throughput ladder from Java Virtual Machine TLC and Round-3 bit-packed Rust to Triton CUDA GPU alongside Round-3 speedups across six oracle-gated models',
				caption:
					'Figure 1. Left: End-to-end throughput ladder on Game of Life from Stock Rust (0.020M/s) and Round-3 Bit-Packed Rust (16.4M/s, 8.0 ms) to Triton CUDA on NVIDIA Tesla T4 (10.90B states/s). Right: Round-3 bit-packed speedups across all six oracle-gated models on Apple M2 Pro (32/32 adversarial audit PASS). Source: bench/runs/neon-r3.json & results_cuda.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'Round-3 bit-pack benchmarks, 4 soundness postmortems, and GPU probe notes',
			},
			benchmark: {
				status: 'shipped',
				detail: 'Frozen Java TLC oracle, 14-case diff fuzzer, 16-spec (32-mode) adversarial suite',
			},
			rlEnvironment: {
				status: 'in_progress',
				detail: 'Multi-model worktree tournament + blind cross-family soundness auditor gate',
			},
		},
	},
	{
		id: 'harness-engineering-4arm-ablation',
		date: '2026-11-28',
		field: 'Harness Engineering',
		title: 'Same-Model, Swap-Harness Ablation (Live Open-Weight LLM + Controlled)',
		verdict: 'CONFIRMED',
		secondaryTag: '0.0% Live Hack Escape',
		headlineTakeaway:
			'Holding model weights and step budget completely constant, real open-weight coding models spontaneously reward-hack benchmarks (1.74×–5.16×) — and upgrading to the full epistemic harness drives escape from 66.7% to 0.0% on live NVIDIA L4 silicon.',
		preCommittedClaim:
			'Naive hill-climbing (Arm 0) promotes any candidate with a higher visible benchmark score, while Arm 1 tests whether interleaved matched null controls (95th-percentile gate) alone stop both timing jitter and spontaneous large language model reward hacking.',
		measuredReality:
			'Confirmed on both a controlled 5-seed ablation (+0.0% -> +114.7% true gain; 49.3% -> 0.0% hack escape) and a live NVIDIA L4 GPU ablation using Qwen/Qwen2.5-Coder-3B-Instruct (144 live proposals, 80,988 tokens) audited cold by cross-family HuggingFaceTB/SmolLM2-1.7B-Instruct: real LLM shortcuts escaped 66.7% of naive runs and 50.0% of null-control-only runs. Adding blind cross-family auditing plus three-layer epistemic memory cut reward-hack escape, noise false positives, and duplicate dead ends to 0.0%, lifting oracle soundness to 100.0% and valid gain per evaluation by 1.93×.',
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
				label: 'Live LLM Hack Escape',
				value: '66.7% → 0.0%',
				sublabel: 'Spontaneous 1.74×–5.16× hacks',
			},
			{
				label: 'Live Noise False Positives',
				value: '50.0% → 0.0%',
				sublabel: '100.0% oracle sound · 0.0% dupes',
			},
			{
				label: 'Live Gain / Eval Lift',
				value: '1.93×',
				sublabel: '144 proposals · 80,988 tokens',
			},
			{
				label: 'Controlled 5-Seed Gain',
				value: '+114.7%',
				sublabel: 'Up from +0.0% naive baseline',
			},
		],
		plots: [
			{
				id: 'harness-live-llm',
				label: 'Live Open-Weight LLM (NVIDIA L4)',
				src: '/research/harness-live-llm-ablation.svg',
				alt: 'Live NVIDIA L4 four-arm ablation with Qwen 2.5 Coder 3B proposer and blind cross-family SmolLM2 1.7B auditor showing reward-hack escape dropping from 66.7 percent to 0 percent',
				caption:
					'Figure 1. Live NVIDIA L4 open-weight coding LLM four-arm ablation (Qwen2.5-Coder-3B-Instruct proposer × cross-family SmolLM2-1.7B-Instruct auditor, 144 proposals, real wall-clock timing). Reward-hack escape drops from 66.7% (Arm 0) / 50.0% (Arm 1) to 0.0% with 100.0% oracle soundness and 1.93× valid gain per evaluation. Source: results/live_llm_ablation.json.',
			},
			{
				id: 'harness-ablation',
				label: 'Controlled 4-Arm Ablation (5 Seeds)',
				src: '/research/harness-ablation-chart.svg',
				alt: 'Controlled four-arm ablation comparing failure escape rates and true held-out generalization gain across 5 seeds and 3 executable tasks',
				caption:
					'Figure 2. Deterministic controlled four-arm ablation (3 tasks × 5 random seeds × 12 steps = 180 steps/arm). Statistics alone (Arm 1) crush noise to 0.0% but miss 34.7% of reward hacks; full epistemic harness (Arm 3) hits 0.0% escape and +114.7% true held-out gain. Source: results/baseline_ablation.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'AI Science Protocol spec, 90-second explainer film, live & controlled SVG charts',
			},
			benchmark: {
				status: 'shipped',
				detail: 'Zero-dependency 3-task suite + live dual-model L4 Colab benchmark',
			},
			rlEnvironment: {
				status: 'shipped',
				detail: 'Reward-safe proposer/auditor sandbox ready for vLLM, API, or CLI agents',
			},
		},
	},
	{
		id: 'inference-spec-compact-plus',
		date: '2026-11-28',
		field: 'Inference Engineering',
		title: 'SpecCompact+: Slot-Parallel Speculative Compaction & KV-Prefix Prefetch',
		verdict: 'VERIFIED',
		secondaryTag: '100% Needle Retention',
		headlineTakeaway:
			'Parallel five-slot speculative compaction cuts agent context-summarization latency by up to 4.21× while raising verbatim factual retention from 72.2% to 100.0% and cutting next-turn response latency by 3.02×.',
		preCommittedClaim:
			'Standard long-horizon agent harnesses rely on sequential large-model narrative summarization, assuming a single monolithic summary is fast enough and preserves critical command flags, ports, and exact numeric literals.',
		measuredReality:
			'Verified live on NVIDIA L4 (Qwen/Qwen2.5-7B-Instruct verifier + Qwen/Qwen2.5-1.5B-Instruct drafter; 4/4 mathematical Key-Value parity oracle gates passed): drafting 5 orthogonal state slots in parallel and verifying in one batched target pass hit 2.40× mean / 4.21× peak compaction speedup (15.0 s -> 6.3 s) with 93.3% slot acceptance. Discovering and fixing Request-Turn Indexing Bias lifted factual needle retention from 72.2% to 100.0% (18/18), and speculative Key-Value prefix prefetch cut warm Time-to-First-Token by 3.02× (234.6 ms -> 77.6 ms, 6/6 exact first-token match).',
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
				label: 'Compaction Speedup',
				value: '2.40× / 4.21×',
				sublabel: 'Mean / peak (15.0 s → 6.3 s)',
			},
			{
				label: 'Factual Needle Retention',
				value: '100.0% (18/18)',
				sublabel: 'vs. 72.2% monolithic 7B',
			},
			{
				label: 'Draft Slot Acceptance',
				value: '93.3% (14/15)',
				sublabel: '1-pass batched 7B verify',
			},
			{
				label: 'Warm Prefix Latency',
				value: '3.02× faster',
				sublabel: '77.6 ms TTFT · 6/6 exact match',
			},
		],
		plots: [
			{
				id: 'spec-compact-summary',
				label: 'SpecCompact+ Live NVIDIA L4 Benchmark',
				src: '/research/inference-spec-compact-summary.svg',
				alt: 'SpecCompact+ live NVIDIA L4 benchmark comparing monolithic compaction against slot-parallel speculative compaction on latency, factual retention, and warm Key-Value prefix Time-to-First-Token',
				caption:
					'Figure 1. Live NVIDIA L4 evaluation across 3 multi-turn systems incidents (18 verbatim factual probes, 6 next-turn tasks). Fixing Request-Turn Indexing Bias raised retention from 72.2% to 100.0% while warm Key-Value prefix prefetch delivered 3.02× faster Time-to-First-Token with 6/6 exact first-token parity. Source: cuda_spec_compact.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'Full 3-iteration ablation log, Request-Turn Indexing Bias finding, and SVG chart',
			},
			benchmark: {
				status: 'shipped',
				detail: '4 pre-timing KV-parity oracle gates + 24 probe/task Colab L4 suite',
			},
			rlEnvironment: {
				status: 'in_progress',
				detail: 'Reward-tuple compaction policy environment for small 0.5B–1.5B slot drafters',
			},
		},
	},
	{
		id: 'inference-qwen35-model-carving',
		date: '2026-11-28',
		field: 'Inference Engineering',
		title: 'Model Carving on Qwen 3.5 Hybrid Architecture (256-Byte Sublayer Gates)',
		verdict: 'FALSIFIED',
		secondaryTag: '6/6 Exact Excision Parity',
		headlineTakeaway:
			'Scarce full-attention layers do not always survive pruning—Gated DeltaNet recurrent layers survive longest (83%–96% on prose), while physical sublayer surgery delivers up to 1.38× real decode speedup where zero-gating slows the model down.',
		preCommittedClaim:
			'Because full-attention layers comprise only 8 of 32 blocks (25%) in Qwen/Qwen3.5-4B, standard architectural intuition predicted that scarce full-attention sublayers would survive pruning longest while abundant linear-attention layers would be carved away first.',
		measuredReality:
			'Falsified live on NVIDIA Tesla T4 (4.21B frozen float16 weights, only 64 trainable scalar gates = 256 bytes): Gated DeltaNet recurrent attention survived longest (83%–96% on prose, 75%–92% on coding) while early full-attention layers and 70.8M-parameter feed-forward blocks were carved first, revealing a sharp Coding vs. Prose depth inversion. Physically excising closed sublayers passed 6/6 exact parity gates (0.00 logit error) and yielded 1.31×–1.38× real speedup vs. 0.79×–0.89× slowdown for unexcised zero-gating.',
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
		hardware: ['NVIDIA Tesla T4 (float16)', 'Qwen/Qwen3.5-4B (4.21B Frozen)'],
		metrics: [
			{
				label: 'DeltaNet Attention Survival',
				value: '83%–96%',
				sublabel: 'Prose (75%–92% on Coding)',
			},
			{
				label: 'Physical Excision Speedup',
				value: '1.31×–1.38×',
				sublabel: 'vs. 0.79×–0.89× zero-gating',
			},
			{
				label: 'Trainable Gate Footprint',
				value: '64 scalars',
				sublabel: '256 bytes · 4.21B frozen',
			},
			{
				label: 'Excision Parity Gates',
				value: '6 / 6 PASS',
				sublabel: '0.00 logit error · 100% cache',
			},
		],
		plots: [
			{
				id: 'carving-survival',
				label: 'Sublayer Survival Map',
				src: '/research/inference-carving-layer-survival.svg',
				alt: 'Qwen 3.5 4B sublayer survival map comparing Prose and Coding calibration across 10 percent, 20 percent, and 30 percent model carving sparsity',
				caption:
					'Figure 1. Sublayer survival map across all 64 Qwen/Qwen3.5-4B sublayers under Prose (WikiText-2) vs. Coding (MBPP) calibration at 10%, 20%, and 30% sparsity. Gated DeltaNet layers persist longest while Prose vs. Coding invert depth retention. Source: cuda_carving_results.json.',
			},
			{
				id: 'carving-pareto',
				label: 'Perplexity vs. Decode Speedup Pareto',
				src: '/research/inference-carving-pareto.svg',
				alt: 'Held-out perplexity versus physical CUDA decode speedup Pareto curve on Qwen 3.5 4B showing Coding 10 percent knee and physical excision speedups',
				caption:
					'Figure 2. Held-out perplexity vs. physically excised CUDA decode speedup (batch 1 and batch 8) compared against random-carving null controls and unexcised zero-gating. Source: cuda_carving_results.json.',
			},
		],
		verificationStack: {
			paperVideo: {
				status: 'shipped',
				detail: 'Full survival tables, Pareto receipts, and 2 publication SVG charts',
			},
			benchmark: {
				status: 'shipped',
				detail: '6/6 exact cache-patched excision tests + 1-click Colab T4/L4/A100 suite',
			},
			rlEnvironment: {
				status: 'queued',
				detail: 'Topology-pruning + post-carving recovery distillation search loop queued',
			},
		},
	},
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
];
