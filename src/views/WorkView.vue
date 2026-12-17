<script setup lang="ts">
import PageIntro from '@/components/PageIntro.vue';
import SiteLink from '@/components/SiteLink.vue';
import TopicList from '@/components/TopicList.vue';
import Icon from '@/components/Icon.vue';
import { PROFILE } from '@/data/profile';

const helpAreas = [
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

const principles = [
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
</script>
<template>
	<div class="wrap inside">
		<PageIntro :phase="7">
			<h1>Work with me</h1>
			<p class="copy">
				Through <a :href="PROFILE.links.hasanlabs">HasanLabs</a>, I advise founders and engineering
				teams on AI architecture, real-world evaluations, and verified delivery workflows.
			</p>
			<a class="inline-link" :href="'mailto:' + PROFILE.consultingEmail"
				>Email {{ PROFILE.consultingEmail }} <Icon name="arrow"
			/></a>
		</PageIntro>
		<TopicList title="What I help with" :items="helpAreas" />
		<TopicList title="How I work" :items="principles" />
		<section class="topics">
			<h2>Workshops</h2>
			<p class="copy">
				For a hands-on session with your team, see my
				<SiteLink to="/speaking">workshop topics and formats</SiteLink>.
			</p>
		</section>
	</div>
</template>
