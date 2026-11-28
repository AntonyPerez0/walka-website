<script lang="ts">
	import { resolve } from '$app/paths';
	import SectionHead from '#lib/components/SectionHead.svelte';
	import { reveal } from '#lib/reveal.ts';

	const STEPS = [
		{
			title: 'The addon keeps a note.',
			text: 'In the game, it marks your walking sessions and knows which character they belong to. It draws nothing on the screen: the game saves its notes to a file when you log out or type /reload.'
		},
		{
			title: 'Walka listens to the treadmill.',
			text: 'Over Bluetooth it reads the speed, distance and steps the treadmill reports, and records your walk - with a game or without. It sends the treadmill no commands.'
		},
		{
			title: 'Walka reads the saved file.',
			text: 'Once the game has saved, a walk that overlaps a session in that file is filed under its character. Then the game loads the measured numbers at the next login or /reload.'
		}
	];
</script>

<section class="how">
	<div class="container">
		<SectionHead label="How it works" title="The addon keeps a note. The treadmill reports. Walka files the walk.">
			<p>
				An addon cannot use Bluetooth, files or the network. What it can do is keep notes, which the game saves to a file
				of its own. Walka reads that file - and never sends input to the game: no key presses, no mouse input, no memory
				reading, and no looking at the screen.
			</p>
		</SectionHead>

		<p class="file">
			<span class="file-icon" aria-hidden="true"></span>
			<span class="visually-hidden">The one file of the game's that Walka reads:</span>
			<code>WTF\<wbr />Account\<wbr />...\<wbr />SavedVariables\<wbr />Walka.lua</code>
		</p>

		<ol class="stages">
			{#each STEPS as step, i (step.title)}
				<li use:reveal={i * 110}>
					<span class="stud" aria-hidden="true"><span>{i + 1}</span></span>
					<h3>{step.title}</h3>
					<p>{step.text}</p>
				</li>
			{/each}
		</ol>

		<p class="onward"><a class="more" href={resolve('how-it-works/')}>How it works, in full</a></p>
	</div>
</section>

<style>
	.how {
		padding-block: var(--section);
		border-block: 1px solid var(--line);
		background: var(--bg-raised);
	}

	/* The file the game saves for the addon: the one thing Walka reads of the game. */
	.file {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		width: fit-content;
		max-width: 100%;
		margin-top: clamp(2rem, 5vw, 3.25rem);
		padding: 0.7rem 1rem;
		border: 1px solid var(--line-strong);
		border-radius: 4px;
		background: var(--surface);
	}

	.file code {
		padding: 0;
		background: none;
		overflow-wrap: anywhere;
	}

	/* a sheet with its corner turned down */
	.file-icon {
		flex: none;
		width: 1.1rem;
		height: 1.4rem;
		border: 1.5px solid var(--gold);
		clip-path: polygon(0 0, 65% 0, 100% 28%, 100% 100%, 0 100%);
		background: linear-gradient(225deg, var(--gold) 0 22%, transparent 22%);
	}

	/* (Not called .steps: that name is the numbered list of base.css, which
	   would add numerals and rules of its own to these three.) */
	.stages {
		position: relative;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		--g: clamp(1.5rem, 4vw, 3.5rem);
		gap: 2rem var(--g);
		margin-top: clamp(2.5rem, 5vw, 3.5rem);
	}

	/* The road between the studs, drawn as the Share picture draws a road:
	   a full line while the walk is recorded, dashes for the wait until the
	   game saves its file. It ends at the third stud. */
	.stages::before {
		content: '';
		position: absolute;
		top: calc(1.25rem - 1px);
		left: 1.25rem;
		width: calc((200% + 2 * var(--g)) / 3);
		height: 2px;
		background:
			linear-gradient(90deg, var(--gold) 0 50%, transparent 50%),
			repeating-linear-gradient(90deg, var(--gold) 0 5px, transparent 5px 11px);
		opacity: 0.6;
	}

	li {
		position: relative;
		display: grid;
		align-content: start;
		gap: 0.55rem;
	}

	/* a numbered stud, as the Share picture marks every tenth level */
	.stud {
		position: relative;
		display: grid;
		place-items: center;
		width: 2.5rem;
		height: 2.5rem;
		margin-bottom: 0.9rem;
		background: var(--metal);
		transform: rotate(45deg);
	}

	.stud::before {
		content: '';
		position: absolute;
		inset: 2px;
		background: var(--bg-raised);
	}

	.stud span {
		position: relative;
		color: var(--gold);
		font: 700 0.9375rem/1 var(--font-text);
		transform: rotate(-45deg);
	}

	li p {
		max-width: 24rem;
	}

	.onward {
		margin-top: clamp(2rem, 4vw, 3rem);
	}

	@media (max-width: 52rem) {
		.stages {
			grid-template-columns: 1fr;
			gap: 2.25rem;
		}

		/* Here the road runs down, from each stud to the next one - however
		   many lines the words beside it take. */
		.stages::before {
			content: none;
		}

		li:not(:last-child)::before {
			content: '';
			position: absolute;
			top: 1.25rem;
			bottom: -3.5rem; /* the gap between two steps, and half a stud */
			left: calc(1.25rem - 1px);
			width: 2px;
			background: var(--gold);
			opacity: 0.6;
		}

		li:nth-child(2)::before {
			background: repeating-linear-gradient(180deg, var(--gold) 0 5px, transparent 5px 11px);
		}

		li {
			grid-template-columns: 2.5rem 1fr;
			column-gap: 1.25rem;
		}

		.stud {
			grid-row: 1 / span 2;
			margin-bottom: 0;
		}

		h3,
		li p {
			grid-column: 2;
		}
	}
</style>
