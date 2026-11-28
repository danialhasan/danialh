<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
	<section class="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
		<p class="font-mono text-xs font-semibold uppercase tracking-wider text-[#64748b]">
			404 · Route Not Found
		</p>
		<h1 class="mt-3 text-3xl font-semibold tracking-tight text-[#0f172a]">
			This page does not exist.
		</h1>
		<p class="mt-3 text-sm text-[#475569]">
			Return home or inspect the live empirical receipts in the Open Research Lab.
		</p>
		<div class="mt-6 flex justify-center gap-3">
			<RouterLink
				to="/"
				class="rounded-md bg-[#0f172a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1e3a5f]"
			>
				Home
			</RouterLink>
			<RouterLink
				to="/research"
				class="rounded-md border border-[#cbd5e1] bg-white px-4 py-2 text-sm font-medium text-[#0f172a] hover:border-slate-400"
			>
				Open Research Lab
			</RouterLink>
		</div>
	</section>
</template>
