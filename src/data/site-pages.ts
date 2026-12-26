export interface TopicEntry {
	title: string;
	body: string;
}

export interface ExternalPost {
	title: string;
	summary: string;
	href: string;
	date: string;
	eyeline: string;
}

export interface ExperimentNote {
	id: string;
	title: string;
	body: string;
}

export interface DataDropEntry {
	slug: string;
	path: string;
	date: string;
	category: string;
	formatLabel?: string;
	title: string;
	summary: string;
	headlineStats: string[];
	dataJsonRelative: string;
	staticMarkdownRelative?: string;
}

export const SPEAKING_TOPICS: TopicEntry[] = [
	{
		title: 'How to use AI agents to improve software delivery',
		body: 'Why adoption stalls after demos, which platform and harness pieces are missing, and how engineering leaders measure real throughput.',
	},
	{
		title: 'How context engineering improves agent work',
		body: 'How internal knowledge, repository layout, Model Context Protocol (MCP) servers, and explicit contracts build a reliable delivery system.',
	},
	{
		title: 'How to review and verify AI agent work',
		body: 'Using acceptance criteria, interleaved controls, traces, screenshots, and blind adversarial audits so engineers verify work without redoing it.',
	},
];

export const SPEAKING_FORMATS: TopicEntry[] = [
	{
		title: 'Conference or community talk',
		body: 'Technical talk giving engineering audiences a concrete model for AI product engineering and harness verification.',
	},
	{
		title: 'Team working session',
		body: 'Session with engineering leaders and product teams to find where AI adoption is stuck and design the fix.',
	},
	{
		title: 'Hands-on workshop',
		body: 'Participants build a workflow, verification evidence requirement, or first agent-assisted change in working code.',
	},
];

export const WORK_HELP_AREAS: TopicEntry[] = [
	{
		title: 'AI platform strategy',
		body: 'Turn scattered tool licenses, experiments, and prompts into one engineering delivery system teams use.',
	},
	{
		title: 'Context and Model Context Protocol (MCP) design',
		body: 'Give agents controlled, structured access to code, product specs, customer context, and internal services.',
	},
	{
		title: 'Evaluation and verification evidence',
		body: 'Build executable test harnesses and review receipts so engineering leaders see verifiable proof before release.',
	},
	{
		title: 'Delivery workflow design',
		body: 'Design the exact handoffs for requirements, human decisions, automated verification gates, and release approval.',
	},
];

export const WORK_PRINCIPLES: TopicEntry[] = [
	{
		title: 'Hands-on engineering',
		body: 'I read the code, write the harness configuration, build the evaluations, and help ship the first real software change.',
	},
	{
		title: 'Works across your tools',
		body: 'Whether your team uses Codex, Claude Code, Cursor, Copilot, or Windsurf, context and verification methods outlast any single tool.',
	},
	{
		title: 'Tested on real production systems',
		body: 'Every workflow is grounded in production engineering, public hardware benchmarks, and real messy failure data.',
	},
	{
		title: 'Your team owns the system',
		body: 'After rollout, your engineers own the configuration, evaluation suite, and review cadence with no dependency on me.',
	},
];

export const EXTERNAL_POSTS: ExternalPost[] = [
	{
		title: 'How a $5 Wi-Fi Chip Learned to Speak 5G',
		summary:
			'Three open-source projects taught ESP32 Wi-Fi chips to act as a 4G phone, a 5G phone, and a 4G cell tower. How the radio trick works, and why every step is a race against a deadline.',
		href: 'https://hasanlabs.ai/blog/esp32-software-defined-5g',
		date: '2026-12-22',
		eyeline: 'Systems & Wireless · 20 min read · hasanlabs.ai',
	},
];

export const WRITING_EXPERIMENT_NOTES: ExperimentNote[] = [
	{
		id: 'harness-engineering-4arm-ablation',
		title: 'What happens when the model stays the same?',
		body: 'I kept the model weights and step budget fixed. Then I changed the checks around the agent. The same coding models that cheated a weak benchmark failed to fool an independent check.',
	},
	{
		id: 'inference-spec-compact-plus',
		title: 'Can an agent keep exact facts when it compresses context?',
		body: 'A summary can drop a name or number that matters on the next turn. I split compaction across five parallel slots to keep exact facts and cut wait time.',
	},
	{
		id: 'inference-qwen35-model-carving',
		title: 'Which layers survive pruning?',
		body: 'I expected the scarce full-attention layers in Qwen 3.5 to survive the longest. On prose, the recurrent layers lasted longer. Removing a layer and zeroing its output also changed speed in very different ways.',
	},
];

export const DATA_DROPS: DataDropEntry[] = [
	{
		slug: 'science-integrity-ledger',
		path: '/drops/science-integrity-ledger/',
		date: '2026-12-26',
		category: 'Open Data Drop',
		formatLabel: 'Interactive ledger, CSV & JSONL',
		title: 'Open Scientific Integrity Ledger',
		summary:
			'192 verified Tier 1 public records combining 40 highly cited journal retractions (with 5,146 post-retraction citations tracked in OpenAlex) and 152 Federal Register Office of Research Integrity final-action findings matched to 366 distinct NIH RePORTER core project numbers, backed by SHA-256 source receipts.',
		headlineStats: [
			'192 Tier 1 Records (40 journal retractions + 152 Federal Register ORI official findings)',
			'5,146 Post-Retraction Citations (32.4% of 15,864 OpenAlex citations across 40 retracted papers)',
			'366 Matched NIH Core Grants across 136 ORI notices with SHA-256 receipts (195 primary files)',
		],
		dataJsonRelative: 'public/drops/science-integrity-ledger/data/drop2.json',
		staticMarkdownRelative: 'public/drops/science-integrity-ledger/index.md',
	},
	{
		slug: 'physical-ai-capital-2026',
		path: '/drops/physical-ai-capital-2026/',
		date: '2026-12-25',
		category: 'Open Data Drop #01',
		formatLabel: 'Interactive dataset & CSVs',
		title: 'North America Physical AI Capital & Procurement Map (2026)',
		summary:
			'Cross-joining 1.33M Canadian federal procurement rows, 255 Ontario robotics and AI grants, 208 US FY2026 DoD/NASA simulation and robotics awards ($1.064B USD), and H2 2026 SEC Form D robotics filings ($203.1M USD) with zero paid scrapers and a live lead-time audit.',
		headlineStats: [
			'34 Ontario Dual-Winners ($87.88M CAD in federal contracts + 2026 grants)',
			'17 US H2 2026 Operating Robotics Startups ($147.8M sold) + 16 VC Funds/SPVs ($55.2M)',
			'162 Canada Robotics/Sim/AI Contracts ($91.97M CAD) & 208 US FY2026 Awards ($1.064B USD)',
		],
		dataJsonRelative: 'public/drops/physical-ai-capital-2026/data/drop1.json',
	},
];
