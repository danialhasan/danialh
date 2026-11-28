export interface ProofItem {
	id: string;
	org: string;
	tag: string;
	title: string;
	body: string;
	image?: string;
	imageAlt?: string;
	imagePosition?: string;
	fallbackKicker?: string;
	fallbackTitle?: string;
}

export interface LedgerEntry {
	num: string;
	title: string;
	meta?: string;
	body: string;
	to?: string;
}

export const PROFILE = {
	name: 'Danial Hasan',
	location: 'Toronto',
	eyebrow: 'Toronto · Applied AI Engineering & Open Research Lab',
	headline: 'Open falsification science on real silicon and production AI engineering.',
	subheadline:
		'I build verified agent harnesses, high-throughput formal verification and inference systems, and the context, evaluations, and review workflows teams need to ship AI coding tools in production.',
	roles: [
		'Co-founder of Remedys.ai',
		'Builder of Squad',
		'Fractional Chief Technology Officer',
		'Open Research Builder & Workshop Host',
	],
	portrait: '/media/proof/ai-labs-danial-hasan.jpeg',
	email: 'danial@remedys.ai',
	links: {
		github: 'https://github.com/danialhasan',
		remedys: 'https://remedys.ai',
		squad: 'https://trysquad.ai',
		workshop: 'https://luma.com/x18r7e9n',
	},
};

export const PROOF_ITEMS: ProofItem[] = [
	{
		id: 'aws-remedys',
		org: 'AWS × Remedys',
		tag: 'Live session · Toronto',
		title: 'Led an AWS Toronto session on practical AI agent workflows.',
		body: 'Led the live demonstration, panel, and practical exercises helping software developers move from ad-hoc experiments to reliable delivery.',
		fallbackKicker: 'AWS Toronto',
		fallbackTitle: 'Practical Agent Workflows',
	},
	{
		id: 'buildfuture-codex',
		org: 'BuildFuture',
		tag: 'Toronto Tech Week',
		title: 'Shared six months of research on using Codex in production.',
		body: 'Walked through real production workflows for requirements, implementation, harness verification, and engineering review.',
		image: '/media/proof/buildfuture-codex-product-harness.webp',
		imageAlt:
			'Danial Hasan presenting Using Codex for Product and Harness Engineering at BuildFuture Toronto',
		imagePosition: 'object-[center_35%]',
	},
	{
		id: 'rootly-swarms',
		org: 'Rootly',
		tag: 'Builder community',
		title: 'Explained context engineering for multi-agent work.',
		body: 'Broke down the verification and context architecture behind multi-agent software systems for Toronto engineering leaders.',
		image: '/media/proof/rootly-agent-swarms-workshop.webp',
		imageAlt:
			'Danial Hasan presenting Context Engineering for Agent Swarms at the Rootly Toronto workshop',
		imagePosition: 'object-center',
	},
	{
		id: 'ecu-research-coaching',
		org: 'Research coaching',
		tag: 'University workshop',
		title: 'Helped PhD researchers adopt AI agents in scientific workflows.',
		body: 'Taught explicit problem definition, falsification review methods, and reproducible agent workflows that support academic research.',
		image: '/media/proof/ecu-codex-workshop.webp',
		imageAlt:
			'Cover slide for Danial Hasan workshop titled Using Codex Effectively',
		imagePosition: 'object-contain bg-[#12161f] p-1.5',
	},
];

export const WHAT_I_DO: LedgerEntry[] = [
	{
		num: 'A',
		title: 'Run open falsification research on real silicon',
		meta: 'Formal Verification · Inference Kernels · Mechanistic Interpretability · Harnesses',
		body: 'Public experiments executed on real graphics and central processors with pre-committed kill switches, interleaved null controls, blind cross-family auditing, and 1-click Google Colab reproductions.',
		to: '/research',
	},
	{
		num: 'B',
		title: 'Build AI delivery systems with engineering teams',
		meta: 'Platform Strategy · Model Context Protocol · Evaluations · Delivery',
		body: 'I work with a small number of engineering teams each year that already have AI tools and codebases, turning ad-hoc usage into a verified delivery system.',
		to: '/work',
	},
	{
		num: 'C',
		title: 'Speak, write, and lead practical engineering workshops',
		meta: 'Talks · Field Notes · Team Working Sessions',
		body: 'Hands-on workshops and essays covering context engineering, harness verification, and evidence-backed human review for production software teams and researchers.',
		to: '/speaking',
	},
];
