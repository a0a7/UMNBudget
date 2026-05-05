<script lang="ts">
	import { budgetModes, formatMillions, formatDelta, type BudgetMode, type BudgetItem } from '$lib/data';

	// --- State ---
	let selectedModeId = $state('system');
	let adjustments = $state<Record<string, number>>({}); // item.id -> % change from base

	// --- Derived ---
	const mode = $derived(budgetModes.find((m) => m.id === selectedModeId) as BudgetMode);

	function getAdjusted(item: BudgetItem): number {
		const pct = adjustments[item.id] ?? 0;
		return item.baseValue * (1 + pct / 100);
	}

	const totalBaseRevenue = $derived(mode.revenues.reduce((s, i) => s + i.baseValue, 0));
	const totalBaseExpense = $derived(mode.expenses.reduce((s, i) => s + i.baseValue, 0));
	const totalAdjRevenue = $derived(mode.revenues.reduce((s, i) => s + getAdjusted(i), 0));
	const totalAdjExpense = $derived(mode.expenses.reduce((s, i) => s + getAdjusted(i), 0));
	const balance = $derived(totalAdjRevenue - totalAdjExpense);
	const baseBalance = $derived(totalBaseRevenue - totalBaseExpense);

	// For the progress bar: show revenue vs expense ratio
	const revPct = $derived(Math.min(100, (totalAdjRevenue / Math.max(totalAdjRevenue, totalAdjExpense)) * 100));

	function resetAll() {
		adjustments = {};
	}

	function resetItem(id: string) {
		const next = { ...adjustments };
		delete next[id];
		adjustments = next;
	}

	// Category colors
	const categoryColors: Record<string, string> = {
		'Government Funding': 'bg-blue-100 text-blue-800',
		'Student Revenue': 'bg-purple-100 text-purple-800',
		'Grants & Contracts': 'bg-green-100 text-green-800',
		'Private Support': 'bg-yellow-100 text-yellow-800',
		Investment: 'bg-cyan-100 text-cyan-800',
		Auxiliary: 'bg-orange-100 text-orange-800',
		Clinical: 'bg-red-100 text-red-800',
		Other: 'bg-gray-100 text-gray-700',
		'Academic Mission': 'bg-indigo-100 text-indigo-800',
		Support: 'bg-teal-100 text-teal-800',
		Administration: 'bg-amber-100 text-amber-800',
		Facilities: 'bg-lime-100 text-lime-800',
		'Student Aid': 'bg-rose-100 text-rose-800',
		Capital: 'bg-slate-100 text-slate-700'
	};

	function catColor(cat: string): string {
		return categoryColors[cat] ?? 'bg-gray-100 text-gray-700';
	}

	let expandedItem = $state<string | null>(null);

	function toggleExpand(id: string) {
		expandedItem = expandedItem === id ? null : id;
	}
</script>

<svelte:head>
	<title>UMN Budget Simulator</title>
</svelte:head>

<!-- Header -->
<header class="border-b border-gray-200 bg-white px-4 py-4 shadow-sm">
	<div class="mx-auto max-w-5xl">
		<h1 class="text-xl font-semibold text-gray-900">University of Minnesota Budget Simulator</h1>
		<p class="mt-0.5 text-sm text-gray-500">
			Explore and adjust the FY2024 operating budget. Data sourced from the Board of Regents–approved
			FY2024 Operating Budget and FY2023 Annual Financial Report.
		</p>
	</div>
</header>

<main class="mx-auto max-w-5xl px-4 py-6">
	<!-- Mode tabs -->
	<div class="mb-6 flex gap-2 rounded-lg border border-gray-200 bg-gray-50 p-1 w-fit">
		{#each budgetModes as bm}
			<button
				onclick={() => { selectedModeId = bm.id; adjustments = {}; }}
				class="rounded-md px-4 py-1.5 text-sm font-medium transition-colors
					{selectedModeId === bm.id
						? 'bg-white text-gray-900 shadow-sm'
						: 'text-gray-500 hover:text-gray-700'}"
			>
				{bm.label}
			</button>
		{/each}
	</div>

	<!-- Balance summary card -->
	<div class="mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
		<div class="flex flex-wrap items-start justify-between gap-4">
			<div>
				<p class="text-sm font-medium text-gray-500">Balance (Revenue − Expenses)</p>
				<p class="mt-1 text-3xl font-bold {balance >= 0 ? 'text-emerald-600' : 'text-red-600'}">
					{formatDelta(balance)}
				</p>
				{#if balance !== baseBalance}
					<p class="mt-0.5 text-xs text-gray-400">
						Baseline: {formatDelta(baseBalance)}
					</p>
				{/if}
			</div>
			<div class="flex gap-6 text-right">
				<div>
					<p class="text-xs font-medium uppercase tracking-wide text-gray-400">Total Revenue</p>
					<p class="mt-0.5 text-lg font-semibold text-gray-800">{formatMillions(totalAdjRevenue)}</p>
					{#if Math.abs(totalAdjRevenue - totalBaseRevenue) > 0.01}
						<p class="text-xs {totalAdjRevenue > totalBaseRevenue ? 'text-emerald-600' : 'text-red-500'}">
							{formatDelta(totalAdjRevenue - totalBaseRevenue)}
						</p>
					{/if}
				</div>
				<div>
					<p class="text-xs font-medium uppercase tracking-wide text-gray-400">Total Expenses</p>
					<p class="mt-0.5 text-lg font-semibold text-gray-800">{formatMillions(totalAdjExpense)}</p>
					{#if Math.abs(totalAdjExpense - totalBaseExpense) > 0.01}
						<p class="text-xs {totalAdjExpense < totalBaseExpense ? 'text-emerald-600' : 'text-red-500'}">
							{formatDelta(totalAdjExpense - totalBaseExpense)}
						</p>
					{/if}
				</div>
			</div>
		</div>

		<!-- Balance bar -->
		<div class="mt-4">
			<div class="mb-1 flex justify-between text-xs text-gray-400">
				<span>Revenue coverage</span>
				<span>{((totalAdjRevenue / totalAdjExpense) * 100).toFixed(1)}%</span>
			</div>
			<div class="h-3 w-full overflow-hidden rounded-full bg-gray-100">
				<div
					class="h-full rounded-full transition-all duration-300 {balance >= 0 ? 'bg-emerald-500' : 'bg-red-500'}"
					style="width: {revPct}%"
				></div>
			</div>
		</div>

		<div class="mt-3 flex justify-end">
			<button
				onclick={resetAll}
				class="rounded-md border border-gray-200 px-3 py-1 text-xs font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors"
			>
				Reset all changes
			</button>
		</div>
	</div>

	<!-- Two-column layout: Revenue | Expenses -->
	<div class="grid grid-cols-1 gap-6 md:grid-cols-2">
		<!-- REVENUE -->
		<section>
			<h2 class="mb-3 flex items-center gap-2 text-base font-semibold text-gray-800">
				<span class="inline-block h-3 w-3 rounded-full bg-emerald-500"></span>
				Revenue
				<span class="ml-auto text-sm font-normal text-gray-400">{formatMillions(totalAdjRevenue)}</span>
			</h2>
			<div class="flex flex-col gap-3">
				{#each mode.revenues as item}
					{@const adj = adjustments[item.id] ?? 0}
					{@const adjusted = getAdjusted(item)}
					{@const changed = adj !== 0}
					<div class="rounded-lg border {changed ? 'border-emerald-200 bg-emerald-50/40' : 'border-gray-200 bg-white'} p-3 shadow-sm transition-colors">
						<div class="flex items-start justify-between gap-2">
							<div class="min-w-0 flex-1">
								<div class="flex flex-wrap items-center gap-1.5">
									<button
										class="text-sm font-medium text-gray-800 hover:text-gray-600 text-left"
										onclick={() => toggleExpand(item.id)}
									>
										{item.label}
									</button>
									<span class="rounded-full px-1.5 py-0.5 text-xs {catColor(item.category)}">
										{item.category}
									</span>
								</div>
								{#if expandedItem === item.id}
									<p class="mt-1 text-xs text-gray-500">{item.description}</p>
								{/if}
							</div>
							<div class="text-right shrink-0">
								<span class="text-sm font-semibold text-gray-700">{formatMillions(adjusted)}</span>
								{#if changed}
									<p class="text-xs {adj > 0 ? 'text-emerald-600' : 'text-red-500'}">
										{adj > 0 ? '+' : ''}{adj.toFixed(0)}%
									</p>
								{/if}
							</div>
						</div>
						<div class="mt-2 flex items-center gap-2">
							<span class="w-10 shrink-0 text-right text-xs text-gray-400">−{item.adjustRange}%</span>
							<input
								type="range"
								min={-item.adjustRange}
								max={item.adjustRange}
								step="1"
								value={adj}
								oninput={(e) => {
									const v = Number((e.target as HTMLInputElement).value);
									adjustments = { ...adjustments, [item.id]: v };
								}}
								class="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-gray-200 accent-emerald-500"
							/>
							<span class="w-10 shrink-0 text-xs text-gray-400">+{item.adjustRange}%</span>
							{#if changed}
								<button
									onclick={() => resetItem(item.id)}
									class="shrink-0 rounded p-0.5 text-gray-400 hover:text-gray-600"
									title="Reset"
								>
									<svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
										<path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
									</svg>
								</button>
							{/if}
						</div>
						<!-- Proportion bar -->
						<div class="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-gray-100">
							<div
								class="h-full rounded-full bg-emerald-400 transition-all duration-200"
								style="width: {Math.min(100, (adjusted / totalAdjRevenue) * 100).toFixed(1)}%"
							></div>
						</div>
					</div>
				{/each}
			</div>
		</section>

		<!-- EXPENSES -->
		<section>
			<h2 class="mb-3 flex items-center gap-2 text-base font-semibold text-gray-800">
				<span class="inline-block h-3 w-3 rounded-full bg-red-500"></span>
				Expenses
				<span class="ml-auto text-sm font-normal text-gray-400">{formatMillions(totalAdjExpense)}</span>
			</h2>
			<div class="flex flex-col gap-3">
				{#each mode.expenses as item}
					{@const adj = adjustments[item.id] ?? 0}
					{@const adjusted = getAdjusted(item)}
					{@const changed = adj !== 0}
					<div class="rounded-lg border {changed ? 'border-red-200 bg-red-50/40' : 'border-gray-200 bg-white'} p-3 shadow-sm transition-colors">
						<div class="flex items-start justify-between gap-2">
							<div class="min-w-0 flex-1">
								<div class="flex flex-wrap items-center gap-1.5">
									<button
										class="text-sm font-medium text-gray-800 hover:text-gray-600 text-left"
										onclick={() => toggleExpand(item.id)}
									>
										{item.label}
									</button>
									<span class="rounded-full px-1.5 py-0.5 text-xs {catColor(item.category)}">
										{item.category}
									</span>
								</div>
								{#if expandedItem === item.id}
									<p class="mt-1 text-xs text-gray-500">{item.description}</p>
								{/if}
							</div>
							<div class="text-right shrink-0">
								<span class="text-sm font-semibold text-gray-700">{formatMillions(adjusted)}</span>
								{#if changed}
									<p class="text-xs {adj < 0 ? 'text-emerald-600' : 'text-red-500'}">
										{adj > 0 ? '+' : ''}{adj.toFixed(0)}%
									</p>
								{/if}
							</div>
						</div>
						<div class="mt-2 flex items-center gap-2">
							<span class="w-10 shrink-0 text-right text-xs text-gray-400">−{item.adjustRange}%</span>
							<input
								type="range"
								min={-item.adjustRange}
								max={item.adjustRange}
								step="1"
								value={adj}
								oninput={(e) => {
									const v = Number((e.target as HTMLInputElement).value);
									adjustments = { ...adjustments, [item.id]: v };
								}}
								class="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-gray-200 accent-red-500"
							/>
							<span class="w-10 shrink-0 text-xs text-gray-400">+{item.adjustRange}%</span>
							{#if changed}
								<button
									onclick={() => resetItem(item.id)}
									class="shrink-0 rounded p-0.5 text-gray-400 hover:text-gray-600"
									title="Reset"
								>
									<svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
										<path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
									</svg>
								</button>
							{/if}
						</div>
						<!-- Proportion bar -->
						<div class="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-gray-100">
							<div
								class="h-full rounded-full bg-red-400 transition-all duration-200"
								style="width: {Math.min(100, (adjusted / totalAdjExpense) * 100).toFixed(1)}%"
							></div>
						</div>
					</div>
				{/each}
			</div>
		</section>
	</div>

	<!-- Footer note -->
	<p class="mt-8 text-center text-xs text-gray-400">
		Figures are in millions USD. Data based on the University of Minnesota FY2024 Board of Regents–approved
		Operating Budget and FY2023 Annual Financial Report. Adjustments are illustrative only.
	</p>
</main>
