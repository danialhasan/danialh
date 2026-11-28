<script setup lang="ts">
import { RouterLink } from 'vue-router';

const themes = [
	{
		num: 'A',
		title: 'AI product engineering',
		body: 'How autonomous coding agents change product delivery—focusing on explicit release goals, verifiable evidence, human decision boundaries, and measurable engineering outcomes.',
	},
	{
		num: 'B',
		title: 'Context engineering',
		body: 'How to give agents structured, bounded access to product specifications, codebases, Model Context Protocol (MCP) tools, and workflow state without polluting context windows.',
	},
	{
		num: 'C',
		title: 'Evaluations, harnesses, and empirical evidence',
		body: 'How to define pre-committed success criteria, interleave matched null controls, run blind adversarial audits, and record reproducible machine-readout receipts.',
	},
];
</script>

<template>
	<div>
		<section class="topo-backdrop border-b border-[#e2e5ea]">
			<div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
				<p class="font-mono text-xs font-semibold uppercase tracking-wider text-[#1e3a5f]">
					Writing &amp; Field Notes
				</p>
				<h1 class="mt-3 text-3xl font-semibold tracking-tight text-[#0f172a] sm:text-4xl">
					Notes about practical AI product engineering.
				</h1>
				<p class="mt-4 text-base leading-relaxed text-[#475569]">
					I write about how engineering teams use AI in production—covering context, evaluations, verification harnesses, human review, and clear product language.
				</p>
			</div>
		</section>

		<div class="mx-auto max-w-4xl space-y-12 px-5 pt-12 sm:px-8">
			<section>
				<div class="flex items-baseline gap-3 border-b border-[#e2e5ea] pb-3">
					<span class="font-mono text-xs font-semibold text-[#64748b]">01</span>
					<h2 class="text-xl font-semibold text-[#0f172a]">Current themes</h2>
				</div>
				<div class="editorial-card mt-5 divide-y divide-[#e2e5ea]">
					<div
						v-for="item in themes"
						:key="item.num"
						class="flex items-start gap-4 p-5 sm:p-6"
					>
						<span class="mt-0.5 font-mono text-xs font-semibold text-[#1d4ed8]">
							{{ item.num }}
						</span>
						<div>
							<h3 class="text-base font-semibold text-[#0f172a]">
								{{ item.title }}
							</h3>
							<p class="mt-1.5 text-sm leading-relaxed text-[#475569]">
								{{ item.body }}
							</p>
						</div>
					</div>
				</div>
			</section>

			<section>
				<div class="flex items-baseline gap-3 border-b border-[#e2e5ea] pb-3">
					<span class="font-mono text-xs font-semibold text-[#64748b]">02</span>
					<h2 class="text-xl font-semibold text-[#0f172a]">
						Lessons from real work
					</h2>
				</div>
				<div class="editorial-card mt-5 space-y-4 p-6 text-sm leading-relaxed text-[#334155] sm:text-base">
					<p>
						I learn fastest when a workflow fails, a benchmark leaks reward hacks, or a review record does not actually prove the claimed result.
					</p>
					<p>
						Alongside these essays, my live empirical notes and raw machine-readout receipts are published directly in the
						<RouterLink to="/research" class="font-medium text-[#1d4ed8] hover:underline">
							Open Research Lab
						</RouterLink>
						so every claim can be reproduced on real hardware.
					</p>
				</div>
			</section>
		</div>
	</div>
</template>
