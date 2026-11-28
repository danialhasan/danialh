<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
	<section class="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
		<p class="font-mono text-xs font-semibold uppercase tracking-wider text-[#64748b] dark:text-[#8b96a9]">
			404 · Route Not Found
		</p>
		<h1 class="mt-3 text-3xl font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9]">
			This page does not exist.
		</h1>
		<p class="mt-3 text-sm text-[#475569] dark:text-[#94a3b8]">
			Return home or inspect the live empirical receipts in the Open Research Lab.
		</p>
		<div class="mt-6 flex justify-center gap-3">
			<RouterLink
				to="/"
				class="rounded-md bg-[#0f172a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1e3a5f] dark:bg-[#f1f5f9] dark:text-[#0b0d11] dark:hover:bg-white"
			>
				Home
			</RouterLink>
			<RouterLink
				to="/research"
				class="rounded-md border border-[#cbd5e1] bg-white px-4 py-2 text-sm font-medium text-[#0f172a] hover:border-slate-400 dark:border-[#333b4d] dark:bg-[#13161d] dark:text-[#f1f5f9] dark:hover:border-[#4b5563]"
			>
				Open Research Lab
			</RouterLink>
		</div>
	</section>
</template>
