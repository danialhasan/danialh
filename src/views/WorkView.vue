<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { PROFILE } from '@/data/profile';

const helpAreas = [
	{
		num: 'A',
		title: 'AI platform strategy',
		body: 'Turn scattered tool licenses, experiments, and prompts into one coherent engineering delivery system teams actually use.',
	},
	{
		num: 'B',
		title: 'Context and Model Context Protocol (MCP) design',
		body: 'Give agents controlled, structured access to code, product specs, customer context, and internal services.',
	},
	{
		num: 'C',
		title: 'Evaluation and verification evidence',
		body: 'Build executable test harnesses and review receipts for your codebase so engineering leaders see verifiable proof before release.',
	},
	{
		num: 'D',
		title: 'Delivery workflow design',
		body: 'Design the exact handoffs for requirements, human decisions, automated verification gates, and production approval.',
	},
];

const principles = [
	{
		num: '01',
		title: 'I do the hands-on engineering work',
		body: 'I read the code, write the harness configuration, build the evaluations, and help ship the first real software change.',
	},
	{
		num: '02',
		title: 'Works across your existing tools',
		body: 'Whether your team uses Codex, Claude Code, Cursor, Copilot, or Windsurf, context and verification methods outlast any single tool.',
	},
	{
		num: '03',
		title: 'Methods tested in Squad and OpenResearch',
		body: 'Every workflow is battle-tested first in Squad at Remedys.ai and across public empirical research tracks.',
	},
	{
		num: '04',
		title: 'Your team owns the system',
		body: 'After the initial rollout, your engineers own the configuration, evaluation suite, and review cadence with zero dependency on me.',
	},
];
</script>

<template>
	<div>
		<section class="topo-backdrop border-b border-[#e2e5ea] dark:border-[#242936]">
			<div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
				<p
					class="font-mono text-xs font-semibold uppercase tracking-wider text-[#1e3a5f] dark:text-[#93c5fd]"
				>
					Advisory &amp; Hands-On Engineering
				</p>
				<h1
					class="mt-3 text-3xl font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9] sm:text-4xl"
				>
					I build the delivery system around your AI tools.
				</h1>
				<p class="mt-4 text-base leading-relaxed text-[#475569] dark:text-[#94a3b8]">
					I work with a small number of engineering teams each year. These teams already have AI coding tools—they need better context, evaluations, verification harnesses, and review evidence.
				</p>
			</div>
		</section>

		<div class="mx-auto max-w-4xl space-y-12 px-5 pt-12 sm:px-8">
			<section>
				<div
					class="flex items-baseline gap-3 border-b border-[#e2e5ea] pb-3 dark:border-[#242936]"
				>
					<span class="font-mono text-xs font-semibold text-[#64748b] dark:text-[#8b96a9]">
						01
					</span>
					<h2 class="text-xl font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
						What I help with
					</h2>
				</div>
				<div class="editorial-card mt-5 divide-y divide-[#e2e5ea] dark:divide-[#242936]">
					<div
						v-for="item in helpAreas"
						:key="item.num"
						class="flex items-start gap-4 p-5 sm:p-6"
					>
						<span class="mt-0.5 font-mono text-xs font-semibold text-[#1d4ed8] dark:text-[#60a5fa]">
							{{ item.num }}
						</span>
						<div>
							<h3 class="text-base font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
								{{ item.title }}
							</h3>
							<p class="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-[#94a3b8]">
								{{ item.body }}
							</p>
						</div>
					</div>
				</div>
			</section>

			<section>
				<div
					class="flex items-baseline gap-3 border-b border-[#e2e5ea] pb-3 dark:border-[#242936]"
				>
					<span class="font-mono text-xs font-semibold text-[#64748b] dark:text-[#8b96a9]">
						02
					</span>
					<h2 class="text-xl font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
						How I work
					</h2>
				</div>
				<div class="editorial-card mt-5 divide-y divide-[#e2e5ea] dark:divide-[#242936]">
					<div
						v-for="item in principles"
						:key="item.num"
						class="flex items-start gap-4 p-5 sm:p-6"
					>
						<span class="mt-0.5 font-mono text-xs font-semibold text-[#64748b] dark:text-[#8b96a9]">
							{{ item.num }}
						</span>
						<div>
							<h3 class="text-base font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
								{{ item.title }}
							</h3>
							<p class="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-[#94a3b8]">
								{{ item.body }}
							</p>
						</div>
					</div>
				</div>
			</section>

			<section class="editorial-card flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center">
				<div>
					<h2 class="text-lg font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
						Start with the workflow.
					</h2>
					<p class="mt-1 text-sm text-[#475569] dark:text-[#94a3b8]">
						Email me about your product, where AI adoption is stuck, and the result you need.
					</p>
				</div>
				<div class="flex shrink-0 gap-2.5">
					<a
						:href="`mailto:${PROFILE.email}`"
						class="rounded-md bg-[#0f172a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1e3a5f] dark:bg-[#f1f5f9] dark:text-[#0b0d11] dark:hover:bg-white"
					>
						Email me
					</a>
					<RouterLink
						to="/speaking"
						class="rounded-md border border-[#cbd5e1] bg-white px-4 py-2 text-sm font-medium text-[#0f172a] hover:border-slate-400 dark:border-[#333b4d] dark:bg-[#13161d] dark:text-[#f1f5f9] dark:hover:border-[#4b5563]"
					>
						Invite me to speak
					</RouterLink>
				</div>
			</section>
		</div>
	</div>
</template>
