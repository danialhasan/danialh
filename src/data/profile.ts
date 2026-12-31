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

export const PROFILE = {
	name: 'Danial Hasan',
	location: 'Toronto',
	portrait: '/media/proof/ai-labs-danial-hasan.jpeg',
	email: 'danial@hasanlabs.ai',
	consultingEmail: 'danial@hasanlabs.ai',
	links: {
		appear: 'https://joinappear.com',
		hasanlabs: 'https://hasanlabs.ai',
		github: 'https://github.com/danialhasan',
		x: 'https://x.com/danialhasan',
		linkedin: 'https://www.linkedin.com/in/dhasandev',
		remedys: 'https://remedys.ai',
		squad: 'https://trysquad.ai',
		tpi: 'https://lu.ma/torontophysicalintelligence',
		workshop: 'https://luma.com/x18r7e9n',
	},
};

export const PROOF_ITEMS: ProofItem[] = [
	{
		id: 'aws-remedys',
		org: 'AWS × Remedys',
		tag: 'Live session · Toronto',
		title: 'Led an AWS Toronto session on practical AI agent workflows.',
		body: 'Ran the live demonstration, panel, and hands-on exercises for software engineers moving agents from prototypes into daily delivery.',
		fallbackKicker: 'AWS Toronto',
		fallbackTitle: 'Practical agent workflows',
	},
	{
		id: 'buildfuture-codex',
		org: 'BuildFuture',
		tag: 'Toronto Tech Week',
		title: 'Shared six months of research on using Codex in production.',
		body: 'Walked through real workflows for specifications, implementation, verification harnesses, and engineering review.',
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
		body: 'Broke down the context and verification architecture behind multi-agent software systems for Toronto engineering leaders.',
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
		body: 'Taught problem definition, falsification checks, and reproducible agent workflows for academic research.',
		image: '/media/proof/ecu-codex-workshop.webp',
		imageAlt: 'Cover slide for Danial Hasan workshop titled Using Codex Effectively',
		imagePosition: 'object-contain bg-[#12161f] p-1.5',
	},
];
