<script lang="ts">
	// For an account that has not agreed to the terms of use as they are now
	// (src/lib/terms.ts): asked once, before its pages open.
	//
	// Nobody is shut out of what is theirs. "Not now" opens the account page
	// all the same, with the ways to save, to hide and to delete.
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { account, say } from '#lib/account/account.svelte.ts';

	let agreed = $state(false);
	let busy = $state(false);
	let problem = $state('');

	// Asked for from the account page ("Read what is new"): the button that was pressed is gone, so the
	// heading takes its place for whoever goes by keyboard or listens.
	let heading: HTMLHeadingElement;
	onMount(() => {
		if (document.activeElement === document.body && account.readNow) heading.focus({ preventScroll: false });
		account.readNow = false;
	});

	async function goOn(event: SubmitEvent) {
		event.preventDefault();
		busy = true;
		problem = '';
		try {
			await account.agreeToTerms();
		} catch (error) {
			problem = say(error);
		}
		busy = false;
	}
</script>

<section class="app">
	<div class="container">
		<header class="app-head">
			<p class="label">Your account</p>
			<h1 tabindex="-1" bind:this={heading}>The terms of use</h1>
			<p class="lede">They have changed, or your yes to them has not been noted yet. Please read them, and say whether you agree.</p>
		</header>

		<form class="panel" onsubmit={goOn}>
			<!-- What is new in this version: written anew whenever TERMS_VERSION changes. -->
			<ul class="plain">
				<li><strong>They are an agreement.</strong> Accounts used to be opened with the words &quot;I have read the terms&quot;. If you tick the box below, they are an agreement between you and the site's owner.</li>
				<li><strong>Which law applies.</strong> The law of California, United States. If the law of the place where you live protects you as a consumer in a way that no agreement can take away, you keep that protection.</li>
				<li><strong>Changes do not reach back.</strong> A change never applies to anything from before the day it was put on the page.</li>
			</ul>
			<p class="estimate">Nothing in your account has changed. If you switched on that Walka sends your walks, it goes on doing so.</p>
			<label class="tick">
				<input type="checkbox" bind:checked={agreed} required />
				<span>I agree to the <a href={resolve('terms/')}>terms of use</a>.</span>
			</label>
			{#if problem}<p class="notice notice--bad" role="alert">{problem}</p>{/if}
			<div class="panel-foot">
				<button class="button" type="submit" disabled={busy || !agreed}>Open my account</button>
				<a href={resolve('account/')} onclick={() => (account.notNow = true)}>Not now: only save my data, hide my page or delete my account</a>
			</div>
		</form>
	</div>
</section>

<style>
	h1:focus {
		outline: none;
	}

	.plain {
		display: grid;
		gap: 0.75rem;
		margin: 0;
		padding: 0;
		color: var(--ink-2);
		font-size: var(--text-small);
		line-height: 1.6;
		list-style: none;
	}

	.plain strong {
		color: var(--ink);
	}
</style>
