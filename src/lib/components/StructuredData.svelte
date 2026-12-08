<script lang="ts">
	// What search engines are told about the site and about Walka (JSON-LD):
	// see src/lib/structured-data.ts. <StructuredData parts={['software']} />
	//
	// A <script type="application/ld+json"> is data, not code: the browser
	// does not run it, so the page's Content-Security-Policy has nothing to
	// say about it and it needs no hash.
	import { SITE_URL } from '$app/env/public';
	import { forScript, structuredData, type Part } from '#lib/structured-data.ts';

	let { parts }: { parts: Part[] } = $props();

	const data = $derived(structuredData(SITE_URL, parts));
</script>

<svelte:head>
	{#if data}
		{@html `<script type="application/ld+json">${forScript(data)}</script>`}
	{/if}
</svelte:head>
