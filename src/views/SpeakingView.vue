<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { PROFILE } from '@/data/profile';

const topics = [
	{
		num: 'A',
		title: 'How to use AI agents to improve software delivery',
		body: 'Why adoption stalls after initial demos, which platform and harness pieces are missing, and how engineering leaders measure real throughput.',
	},
	{
		num: 'B',
		title: 'How context engineering improves agent work',
		body: 'How internal knowledge, repository structure, Model Context Protocol (MCP) servers, and explicit task contracts create reliable delivery systems.',
	},
	{
		num: 'C',
		title: 'How to review and verify AI agent work',
		body: 'Using acceptance criteria, interleaved controls, traces, screenshots, and blind adversarial review so engineers verify work without repeating it.',
	},
];

const formats = [
	{
		num: '01',
		title: 'Conference or community talk',
		body: 'Practical technical talk giving engineering audiences a concrete mental model for AI product engineering and harness verification.',
	},
	{
		num: '02',
		title: 'Team working session',
		body: 'Focused session with engineering leaders and product teams to diagnose where AI adoption is blocked and design the concrete fix.',
	},
	{
		num: '03',
		title: 'Hands-on workshop',
		body: 'Participants design a real workflow, verification evidence requirement, or first agent-assisted software change in working code.',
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
					Speaking &amp; Workshops
				</p>
				<h1
					class="mt-3 text-3xl font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9] sm:text-4xl"
				>
					Talks and working sessions on production AI delivery.
				</h1>
				<p class="mt-4 text-base leading-relaxed text-[#475569] dark:text-[#94a3b8]">
					I help engineering teams, founders, and builder communities put AI agents to work reliably—explaining the verification and harness engineering behind the tools.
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
						Useful topics
					</h2>
				</div>
				<div class="editorial-card mt-5 divide-y divide-[#e2e5ea] dark:divide-[#242936]">
					<div
						v-for="topic in topics"
						:key="topic.num"
						class="flex items-start gap-4 p-5 sm:p-6"
					>
						<span class="mt-0.5 font-mono text-xs font-semibold text-[#1d4ed8] dark:text-[#60a5fa]">
							{{ topic.num }}
						</span>
						<div>
							<h3 class="text-base font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
								{{ topic.title }}
							</h3>
							<p class="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-[#94a3b8]">
								{{ topic.body }}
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
						Formats
					</h2>
				</div>
				<div class="editorial-card mt-5 divide-y divide-[#e2e5ea] dark:divide-[#242936]">
					<div
						v-for="format in formats"
						:key="format.num"
						class="flex items-start gap-4 p-5 sm:p-6"
					>
						<span class="mt-0.5 font-mono text-xs font-semibold text-[#64748b] dark:text-[#8b96a9]">
							{{ format.num }}
						</span>
						<div>
							<h3 class="text-base font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
								{{ format.title }}
							</h3>
							<p class="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-[#94a3b8]">
								{{ format.body }}
							</p>
						</div>
					</div>
				</div>
			</section>

			<section class="editorial-card flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center">
				<div>
					<h2 class="text-lg font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
						Invite me to speak to your team.
					</h2>
					<p class="mt-1 text-sm text-[#475569] dark:text-[#94a3b8]">
						Send details about the audience, format, dates, and outcome you need.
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
						to="/work"
						class="rounded-md border border-[#cbd5e1] bg-white px-4 py-2 text-sm font-medium text-[#0f172a] hover:border-slate-400 dark:border-[#333b4d] dark:bg-[#13161d] dark:text-[#f1f5f9] dark:hover:border-[#4b5563]"
					>
						Work with me
					</RouterLink>
				</div>
			</section>
		</div>
	</div>
</template>
