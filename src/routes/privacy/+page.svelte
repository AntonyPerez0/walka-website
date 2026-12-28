<script lang="ts">
	// This page is built two ways, and each must say only what is true of it.
	//
	// WITHOUT accounts (no SUPABASE_URL at build time: src/env.ts) the site
	// has none, and part three is "What is planned". WITH accounts, part
	// three is "Your account, if you make one", in the present tense.
	//
	// So every sentence about accounts stands inside {#if ACCOUNTS.on} ...
	// {:else} ... {/if} - the description, the short version and the lists of
	// sections too. After changing either side, build both ways and read both.
	//
	// What part three says is taken from docs/data-model.md and from
	// supabase/migrations: when a table or a rule changes there, it changes
	// here, and the date below with it.
	import { ACCOUNTS_REGION, CONTACT, MAIL_SENDER } from '$app/env/public';
	import { resolve } from '$app/paths';
	import { ACCOUNTS, WAY_NAMES, type Way } from '#lib/account/config.ts';
	import Article from '#lib/components/Article.svelte';
	import Callout from '#lib/components/Callout.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { mailServiceOf } from '#lib/contact-mail.ts';
	import { CLOUDFLARE_PRIVACY, COUNTED, NAME_KEPT_AT, OWN_NAME } from '#lib/own-name.ts';
	import { LINKS } from '#lib/site.ts';

	// The date of the last change to the words of this page. It stands at the
	// top and again under "Changes": change it whenever the text changes.
	const UPDATED = { iso: '2026-12-28', text: '28 December 2026' };

	const GITHUB_PRIVACY = 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement';

	// what has changed on this page, and when
	const HISTORY = `${LINKS.websiteRepo}/commits/HEAD/src/routes/privacy/+page.svelte`;

	// The company that runs the database and the sign-in, in its own words.
	const SUPABASE = {
		privacy: 'https://supabase.com/privacy',
		processing: 'https://supabase.com/legal/customer-resources/data-processing-addendum',
		others: 'https://supabase.com/legal/customer-resources/subprocessor-list'
	};
	// Who runs the site and answers for its accounts: what the law calls the controller.
	const OWNER = 'Antony Perez';
	// The company that carries mail to CONTACT.
	const mailService = mailServiceOf(CONTACT);

	const OPEN_FOOD_FACTS_PRIVACY = 'https://world.openfoodfacts.org/privacy';

	// The ways to sign in that this build has switched on (SIGN_IN), and
	// where each of the other sites says what it does with a sign-in.
	type OtherSite = Exclude<Way, 'email'>;
	const byEmail = ACCOUNTS.ways.includes('email');
	const otherSites = ACCOUNTS.ways.filter((way): way is OtherSite => way !== 'email');
	const SITE_PRIVACY: Record<OtherSite, string> = {
		discord: 'https://discord.com/privacy',
		google: 'https://policies.google.com/privacy',
		github: GITHUB_PRIVACY
	};
	/** "Discord", "Discord or Google", "Discord, Google or GitHub" */
	const oneOf = (names: string[]) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} or ${names[names.length - 1]}`);
	const otherNames = oneOf(otherSites.map((way) => WAY_NAMES[way]));

	const DESCRIPTION = ACCOUNTS.on
		? 'Walka sends nothing unless you switch sending on. An account is opt-in, private until you say so, yours to take out or delete. What is kept, where, who sees it.'
		: COUNTED
			? 'Walka sends nothing unless you sign in and switch sending on. No accounts, cookies or ads here; page views are counted. What is kept, where, what is planned.'
			: 'Walka sends nothing unless you sign in and switch sending on. This site has no accounts, cookies, analytics or ads. What is kept, where, and what is planned.';

	// "The short version" stands above the article, so it is not in its list.
	const SECTIONS = [
		{ id: 'walka', label: 'Walka, the program' },
		{ id: 'this-website', label: 'This website' },
		ACCOUNTS.on ? { id: 'your-account', label: 'Your account, if you make one' } : { id: 'planned', label: 'What is planned' },
		{ id: 'children', label: 'Children' },
		{ id: 'your-rights', label: 'Your rights, and who to ask' },
		{ id: 'changes', label: 'Changes to this page' }
	];

	// The two long parts have a line of their own headings under their first
	// words, so that one answer is one step away.
	const IN_WALKA = [
		{ id: 'what-it-keeps', label: 'What it keeps, and where' },
		{ id: 'dashboard', label: 'The dashboard' },
		{ id: 'screen', label: 'What it reads of the game' },
		{ id: 'share-picture', label: 'The Share picture' },
		{ id: 'probe-report', label: 'The probe report' },
		{ id: 'sending', label: 'Sending your walks to your Walka account' },
		{ id: 'updates', label: 'The update check' },
		{ id: 'heart-rate-network', label: 'Heart rate over the local network' },
		{ id: 'what-leaves', label: 'What leaves your computer' }
	];

	const IN_WEBSITE = [
		{ id: 'host', label: 'Who hosts it, and what a host sees' },
		...(COUNTED ? [{ id: 'page-views', label: 'Counting page views' }] : []),
		{ id: 'in-your-browser', label: 'What is kept in your browser' },
		{ id: 'downloads-page', label: 'The downloads page' },
		{ id: 'links', label: 'Links to other sites' }
	];

	// Part three, on a site with accounts.
	const IN_ACCOUNT = [
		{ id: 'account-keeps', label: 'What is kept' },
		{ id: 'who-sees-it', label: 'Who sees it' },
		{ id: 'public-page', label: 'Your public page' },
		{ id: 'health', label: 'Body numbers and the food diary' },
		{ id: 'where-it-is-kept', label: 'Where it is kept' },
		{ id: 'legal-basis', label: 'On what legal basis' },
		{ id: 'signing-in', label: 'Signing in' },
			{ id: 'camera', label: 'The camera, and photos of food' },
			{ id: 'other-services', label: 'Other services your browser talks to' },
		{ id: 'take-out-delete', label: 'Taking it out, and deleting it' },
		{ id: 'adults', label: 'For adults only' },
		{ id: 'estimates', label: 'Estimates, not advice' }
	];
</script>

<Seo title="Privacy" description={DESCRIPTION} />

<PageHero label="Nothing is sent unless you say so" title="Privacy">
	{#if ACCOUNTS.on}
		<p>
			Walka runs on your computer, and sends nothing unless you sign in to your Walka account in Walka and switch
			sending on yourself. This website sets no cookies{#if COUNTED}, counts page views without them,{:else} and has no
				analytics,{/if} and has an account on it only if you make one - the rest is below, in plain words.
		</p>
	{:else}
		<p>
			Walka runs on your computer, and sends nothing unless you sign in to a Walka account in Walka and switch sending on
			yourself. This website has no accounts and no cookies, and {#if COUNTED}counts page views without them{:else}no
				analytics{/if} - the rest is below, in plain words.
		</p>
	{/if}
	<p class="updated">Last updated: <time datetime={UPDATED.iso}>{UPDATED.text}</time></p>
</PageHero>

<!-- The short version: a raised band on the article's own two columns (as on
     the terms page) - the statements where the text will be, and the way
     into the rest of the page where the list of sections will be. -->
<section class="short" id="short-version" aria-labelledby="short-version-title">
	<div class="container columns">
		<div class="statements">
			<h2 id="short-version-title">The short version</h2>
			{#if ACCOUNTS.on}
				<ul class="points">
					<li>
						<strong>Walka sends nothing unless you switch it on.</strong> What it records stays on your computer -
						unless you sign in to your Walka account in Walka and switch sending on, after one question. Then sixteen
						things of each walk go to your account; the samples, the heart rate, the treadmill and your character
						never do. You can also add walks on this website yourself. Apart from that, Walka only asks GitHub whether a
						new version is out, and that can be switched off.
					</li>
					<li>
						<strong>An account is opt-in.</strong> Walka needs none, and neither do these pages. Without one, the site
						holds no data about you.
					</li>
					<li>
						<strong>Private until you say otherwise.</strong> Nothing in your account is shown to anyone until you switch
						your page to public.
					</li>
					<li>
						<strong>Yours to take and to delete.</strong> You can save everything as a file, and delete the account with
						everything in it, at any time.
					</li>
					{#if COUNTED}
						<li>
							<strong>No cookies, no advertising, and no selling of data.</strong> Page views are counted, by Cloudflare
							Web Analytics, without cookies: the site's maker sees how many, not who.
						</li>
						<li>
							<strong>GitHub hosts the site and the downloads, Cloudflare passes the pages on and counts them, and Supabase
								keeps the accounts.</strong> A page that is not an account page asks no other company for anything.
						</li>
					{:else}
						<li><strong>No cookies, no analytics, no advertising, and no selling of data.</strong></li>
						<li>
							<strong>GitHub hosts the site and the downloads; Supabase keeps the accounts.</strong> A page that is not an
							account page asks no other company for anything.
						</li>
					{/if}
				</ul>
			{:else}
				<ul class="points">
					<li>
						<strong>Walka sends nothing unless you switch it on.</strong> What it records stays on your computer, unless
						you sign in to a Walka account (on walka.dev) in Walka and switch sending on yourself. Apart from that, Walka
						only asks GitHub whether a new version is out, and that can be switched off.
					</li>
					{#if COUNTED}
						<li><strong>This website has no accounts, no cookies and no advertising.</strong></li>
						<li>
							<strong>GitHub hosts the site and the downloads, and Cloudflare passes the pages on.</strong> Opening a page
							asks no other company for anything.
						</li>
						<li>
							<strong>Page views are counted</strong>, by Cloudflare Web Analytics, without cookies: the site's maker sees
							how many, not who, and holds no data about you.
						</li>
					{:else}
						<li><strong>This website has no accounts, no cookies, no analytics and no advertising.</strong></li>
						<li>
							<strong>GitHub hosts the site and the downloads.</strong> Opening a page asks no other company for anything.
						</li>
						<li><strong>The site's maker gets no visitor statistics</strong> and holds no data about you.</li>
					{/if}
					<li>
						<strong>Accounts are planned, and are not open yet.</strong> If they come, they will be opt-in, private
						by default, and yours to export and delete.
					</li>
				</ul>
			{/if}
		</div>

		{#if ACCOUNTS.on}
			<p class="rest">
				The rest of this page says the same at length, in three parts: <a href="#walka">Walka, the program</a>,
				<a href="#this-website">this website</a>, and <a href="#your-account">your account</a>, if you make one.
			</p>
		{:else}
			<p class="rest">
				The rest of this page says the same at length, in three parts: <a href="#walka">Walka, the program</a>,
				<a href="#this-website">this website</a> as it is today, and <a href="#planned">what is planned</a>.
			</p>
		{/if}
	</div>
</section>

{#snippet inPart(of: string, headings: { id: string; label: string }[])}
	<nav class="in-part" aria-label="In this part: {of}">
		<p class="in-part-label" aria-hidden="true">In this part</p>
		<ul>
			{#each headings as heading (heading.id)}
				<li><a href="#{heading.id}">{heading.label}</a></li>
			{/each}
		</ul>
	</nav>
{/snippet}

<Article sections={SECTIONS}>
	<section id="walka" class="prose">
		<p class="label part">Part one</p>
		<h2>Walka, the program</h2>
		<p class="lead">
			Walka runs on your computer, in two pieces: the program you download and open, and the addon in the game. The
			program listens to your walking pad over Bluetooth, and to a heart-rate sensor if you add one. Nothing is
			uploaded unless you sign in to your Walka account in Walka and switch sending on yourself: then your walks go to
			that account and nowhere else (<a href="#sending">what goes, and when</a>). Never signed in, Walka sends nothing of
			yours. What it does ask over the internet is GitHub, whether a new version is out (<a href="#updates">the update
			check</a>), and you can switch that off.
		</p>
		<p>
			Walka is an early version, and you use it at your own risk. It is not a safety device or a medical device. That is the
			subject of the <a href={LINKS.disclaimer}>disclaimer</a>, not of this page.
		</p>

		{@render inPart('Walka, the program', IN_WALKA)}

		<h3 id="what-it-keeps">What it keeps, and where</h3>
		<dl class="kept">
			<div>
				<dt>
					<strong>Walka's own folder:</strong>
					<span><code>%APPDATA%\Walka</code> on Windows,</span>
					<span><code>~/Library/Application Support/Walka</code> on a Mac</span>
				</dt>
				<dd>
					<p>
						<strong>Your settings</strong>, among them the weight and height you entered (your age and sex too, if you
						entered them), and which treadmill and heart-rate sensor are yours.
					</p>
					<p>
						<strong>Your walks:</strong> when and how long, distance, steps, calories, speed, and heart rate if you use a
						sensor. A walk is recorded whenever the belt moves, with a game or without. Closing Walka ends the recording.
						Walks made with the demo, the simulated treadmill or a recording played back are kept too, marked as made
						up: they count for nothing with a real treadmill, and are never sent.
					</p>
					<p>
						<strong>Your characters' journey numbers,</strong> as the game last saved them, with each character's name.
						The realm is read from the game's file only to tell your characters apart.
					</p>
					<p>
						<strong><code>walka.log</code>:</strong> what it connected to, and
						what went wrong. It can hold your treadmill's name and Bluetooth address, and it stays on your computer
						unless you send it to somebody.
					</p>
					<p>
						<strong><code>walka-account.json</code>,</strong> once you have signed in to your Walka account in Walka:
						which Walka account is signed in (the address of its database, its e-mail address, its id there, and whether
						you signed in with Discord, GitHub or Google), whether sending is on and what you chose when you switched it
						on, and what became of each walk - sent, there already, or not taken, and why. While sending is on it also
						holds a mark: a random text that is a key to nothing. When you sign out it keeps only the account's id and
						what became of each walk (so that signing in again sends none of them twice): the e-mail address, how you
						signed in and what you chose are taken out.
					</p>
					<p>
						<strong>That you confirmed the safety notice</strong> (since version 0.14): which version of it, and when.
						The notice asks you to say that you are 18 or older. It is never sent anywhere.
					</p>
					<p>And a few small working files.</p>
				</dd>
			</div>
			<div>
				<dt>
					<strong>Windows' Credential Manager,</strong>
					<span>or your Mac's keychain</span>
				</dt>
				<dd>
					<p>
						<strong>The sign-in to your Walka account,</strong> if you signed in in Walka - never in a file of Walka's,
						and never in <code>walka.log</code>. While sending is on, the mark beside it. Signing out in Walka removes
						both; deleting Walka does not. The sign-in is the whole account, not a key for walks alone: whoever has it
						can read everything in your account, make your page public and delete the account.
					</p>
				</dd>
			</div>
			<div>
				<dt><strong>The game's folder</strong></dt>
				<dd>
					<p>
						In the Walka addon's folder: the addon, and <code>CompanionData.lua</code>, a file the program writes so
						that the numbers in the game agree - your measured walks (with average and highest heart rate), your weight
						and height, the treadmill's name.
					</p>
					<p>
						And what the addon itself records: its walking sessions, each character's journey and its road. The game
						saves those with your other addon settings, at a logout or <code>/reload</code>, and Walka only reads them.
					</p>
				</dd>
			</div>
			<div>
				<dt><strong>Walka's window, or your browser</strong></dt>
				<dd>
					<p>
						Your choices on the dashboard's Share page, and whether <em>Getting started</em> is hidden - kept by what
						shows the dashboard: Walka's own window, or your browser, in its own storage for the dashboard's address.
					</p>
				</dd>
			</div>
			<div>
				<dt><strong>Walka's reports folder</strong></dt>
				<dd>
					<p>
						The report and the recording of <em>Check my treadmill</em>, if you run it: small files you can download from
						the dashboard. (Run as <code>probe</code> from a command prompt, the window says where they were saved.)
					</p>
				</dd>
			</div>
		</dl>
		<p>
			Of the game's files the program touches only Walka's own: the addon folder, and the addon's saved file, which it
			only reads.
		</p>
		<p>
			These are ordinary files on your own computer. So another program that runs on your computer, or someone with
			access to it, can read them: Walka cannot defend against that.
		</p>
		<p>
			A walk can be deleted on the dashboard's <em>History</em> page: its file is removed from Walka's folder and it is
			left out of the file the game loads. That cannot be undone. The addon's own note of that session, in the game's
			saved settings, is not removed by this.
		</p>
		<p>
			Unless you switch sending on, Walka puts none of this anywhere else, so there is nobody to ask for a copy or a
			deletion: the files are yours. What sending puts into your Walka account is under
			<a href="#sending">Sending your walks</a>.
		</p>

		<h3 id="dashboard">The dashboard</h3>
		<p>
			The dashboard is a page that Walka itself serves on your computer, at <code>127.0.0.1:8787</code>, and shows in a
			window of its own. It is only reachable from the computer itself: it shows your walks, weight and height and has no password, so it is not
			offered to other devices on your network.
		</p>
		<p>
			The page loads nothing from anywhere else. In its own words, while sending is off: &quot;Runs on this computer.
			Nothing is uploaded.&quot; While it is on: &quot;Runs on this computer. Your walks are sent to your Walka
			account.&quot;
		</p>
		<p>
			Walka's own window is drawn with what your system already has for showing pages inside programs: <em>Microsoft
			Edge WebView2</em> on Windows, WebKit on a Mac. Nothing is downloaded for it.
		</p>

		<h3 id="screen">What it reads of the game</h3>
		<p>
			Not your screen: Walka takes no screenshots, and does not capture the game window or anything else on screen. To
			count a walk for your character it reads the file the game saves for the Walka addon, when you log out or type
			<code>/reload</code>. The long version is under
			<a href="{resolve('how-it-works/')}#what-walka-looks-at">What Walka reads, exactly</a>.
		</p>
		<ul>
			<li>
				<strong>Two files, and only these:</strong> the addon's saved file
				(<code class="long">WTF\<wbr />Account\<wbr />...\<wbr />SavedVariables\<wbr />Walka.lua</code>), and each
				character's own <code>Walka.lua</code> further down, for its road. It only reads them.
			</li>
			<li>
				<strong>What it takes from them:</strong> the walking sessions the addon marked (when each began and ended, the
				character's name and realm), and each character's journey: level, time played, how far it has travelled, the
				walking you did while playing it, and its road. Not whether it is fighting, dead or resting.
			</li>
			<li>
				<strong>The realm</strong> is used only to tell your characters apart. It is never shown, sent or logged.
			</li>
		</ul>
		<p>
			Up to version 0.10 Walka read a strip of squares that the addon drew in the corner of the game window, and on a
			Mac it asked to record the screen for that. It no longer does either. If you allowed it then, you can switch Walka
			off under <em>System Settings → Privacy &amp; Security → Screen &amp; System Audio Recording</em>.
		</p>

		<h3 id="share-picture">The Share picture</h3>
		<p>
			The dashboard's Share page turns your journey into a picture you can post. It is
			<a href="{resolve('how-it-works/')}#private-by-default">private by default</a>:
		</p>
		<ul>
			<li>
				The picture is drawn on your computer, from numbers that are already on it. The picture is not uploaded
				and nothing is posted for you.
			</li>
			<li>
				Your character's name, and the small line with your weight and average pace, are <strong>off</strong> until you
				tick them.
			</li>
			<li>
				The road is read from a file on your computer and goes no further than the page that draws it. On the picture it
				is a line on a simplified map and the names of the continents (or of another land your road is on) - no zones,
				no place names, no coordinates.
			</li>
			<li>The downloaded file is named after the date, never after the character.</li>
			<li>
				The realm is in the game's file, but the program uses it only to tell your characters apart and to find a
				character's road: neither the realm nor the folder names are shown, kept, passed on or logged.
			</li>
		</ul>

		<h3 id="probe-report">The probe report</h3>
		<p>
			<em>Check my treadmill</em> on the dashboard (or <code>Walka.exe probe --record</code>) listens to your treadmill
			and saves a small text report and a recording of what it sent, for
			<a href="{resolve('downloads/')}#probe">a treadmill that is not listed, or not behaving</a>. Both are made to be
			posted in public. The report lists fitness machines only - not the headphones, watches and televisions that are
			also in Bluetooth range, yours or a neighbour's - with their addresses cut short, and without the treadmill's
			serial number; the recording holds the probed device only.
		</p>
		<p>
			Run from a command prompt, the window shows everything: that is for your eyes. Post the files, not a screenshot of
			the window.
		</p>

		<h3 id="sending">Sending your walks to your Walka account</h3>
		<p>
			Since version 0.8.0 (25 November 2026), Walka can send your walks to your Walka account on walka.dev. It is
			optional and off until you switch it on. If you never sign in, Walka's account part sends nothing and asks
			nobody.
		</p>
		<ul>
			<li>
				<strong>Two steps, both yours.</strong> In Walka, <em>Settings → Walka account</em>: sign in with Discord,
				GitHub or Google, in your own browser. Signing in sends no walk. Then <em>Send my walks to my Walka
				account...</em>, which asks one question first: it names the Walka account, says what goes and how many walks,
				and lets you choose all of them or only walks from now on. Until the account has taken its first step on
				<a href={resolve('account/')}>walka.dev/account/</a> (<em>I am 18 or older</em>), sending cannot be switched on.
			</li>
			<li>
				<strong>What goes, of each walk - sixteen things:</strong> a random number made for the walk; that it came from
				Walka; the walk's name on your computer, which is its local start time; when it started and when it ended; the
				calendar day; how far your computer's clock was from world time; how long the belt moved; the distance, the steps
				and the calories (estimates); how many of the calories were on top of sitting; whether the walk had been filed
				under a walking session in the game when it went (the game says so only when it saves); and how the steps, the distance and the calories were come by (for the calories: from speed
				or from heart rate - the word, not the heart rate).
			</li>
			<li>
				<strong>What never goes:</strong> the speed and heart-rate samples, the heart rate, the top speed, the
				treadmill's name, your character (its name, its realm and its road), and your weight, height, age and sex. A made-up
				walk - from the demo, the simulated treadmill or a recording played back - is never sent; Walka marks it so
				when it is recorded.
			</li>
			<li>
				<strong>When.</strong> When Walka starts, and after each walk is saved, without asking again. If your page on
				walka.dev is public, a walk shows on it as soon as it is sent.
			</li>
			<li>
				<strong>Whose walks.</strong> Every walk recorded on that computer goes to the one Walka account that is signed
				in, whoever walked.
			</li>
			<li>
				<strong>One way only.</strong> Walka never changes or deletes anything in your Walka account, and nothing in the
				account changes or deletes a file on your computer. A walk you delete in Walka stays in the account until you
				delete it there; a walk you delete in the account stays on your computer and is not sent again.
			</li>
			<li>
				<strong>To stop:</strong> <em>Stop sending</em> or <em>Sign out</em>, in Walka. From that moment no walk is
				sent; a request that was already on its way is not called back, and ends by itself within 20 seconds. Neither
				deletes anything in your account.
			</li>
			<li>
				<strong>Staying signed in.</strong> A computer where Walka is signed in stays signed in until somebody signs out
				on it, in Walka, the Walka account is deleted, or the sign-in ends. <em>Sign out</em> on this website does not
				sign Walka out. And <em>Sign out</em> in Walka takes the sign-in off that computer at once, but tells this
				site only when it has a sign-in in hand that has not run out (one from the last hour or so); otherwise the
				sign-in stays valid here, unused, until it runs out.{#if ACCOUNTS.on}
					{' '}<a href={resolve('account/')}>Your account page</a> lists every browser and every Walka signed in to your
					account, and can sign out one of them, every other one, or all of them; a Walka signed out there stops sending
					when it next renews its sign-in, within the hour.{/if}
			</li>
			<li>
				<strong>What else a request carries.</strong> Each one names Walka and its version (<code>Walka/0.13.0</code>,
				say) and nothing else about your computer - but, like anything asked over the internet, it arrives with your IP
				address. Walka's requests reach the database through Cloudflare, as a browser's do.
			</li>
			<li>
				<strong>What the sign-in keeps of it.</strong> For each computer where Walka is signed in, a session: when it
				began, when it was last renewed, the IP address and the name <code>Walka/</code> and its version; each renewal is
				noted in its log. Discord, GitHub or Google learn of each sign-in made from Walka. And signing in from Walka
				makes a sign-in record for a person who has none, as signing in here does.
			</li>
		</ul>
		<p>
			Where Walka keeps the sign-in, and what <code>walka-account.json</code> holds, is above, under
			<a href="#what-it-keeps">What it keeps</a>. Walka's own words are in its docs:
			<a href={LINKS.walkaAccount}>Your Walka account (on walka.dev)</a>.
		</p>

		<h3 id="updates">The update check</h3>
		<p>
			Walka asks GitHub, at every start and then once a day while it runs, which release of Walka is the newest. The
			request goes to GitHub's public API, names the program and its version (<code>Walka/0.13.0</code>, say) and
			nothing about you, and carries no cookies - but, like anything asked over the internet, it arrives with your IP
			address, under <a href={GITHUB_PRIVACY}>GitHub's privacy statement</a>.
		</p>
		<p>
			When a new version is out, nothing is downloaded until you press <strong>Update now</strong>; the new version then
			comes from the release on GitHub, and is checked against its checksums before it is put in place.
			<em>Settings → Updates</em> switches the question off; then Walka asks nothing. Run from its source code, it is
			off unless you switch it on.
		</p>

		<h3 id="heart-rate-network">Heart rate over the local network</h3>
		<p>
			Off until you switch it on in <em>Settings → Heart-rate sensor</em>. It is for a watch app that sends your heart
			rate to a web address. Switched on, Walka listens on a port of its own (8788) that other devices on your home
			network can reach - that is its point - and takes a heart rate there and nothing else, at an address with a
			pairing code in it. After ten wrong codes an address is locked out for ten minutes. The heart rate is used like
			one from a Bluetooth sensor: shown live, and kept with the walk on your computer. The dashboard itself stays
			reachable from your computer only.
		</p>

		<h3 id="what-leaves">What leaves your computer</h3>
		{#if ACCOUNTS.on}
			<p>
				Of yours, only what you send yourself: your walks, if you <a href="#sending">switch sending on</a>; a Share
				picture you post, a walk you download as a TCX file and import somewhere by hand, a walk you add to
				<a href="#your-account">an account on this website</a>, a probe report or a <code>walka.log</code> you attach
				to an issue (the log can hold your treadmill's name and Bluetooth address). From then on it is with the place
				you gave it to, under that place's rules.
			</p>
		{:else}
			<p>
				Of yours, only what you send yourself: your walks, if you <a href="#sending">switch sending on</a>; a Share
				picture you post, a walk you download as a TCX file and import somewhere by hand, a probe report or a <code>walka.log</code>
				you attach to an issue (the log can hold your treadmill's name and Bluetooth address). From then on it is with the
				place you gave it to, under that place's rules.
			</p>
		{/if}
		<p>
			Besides that, Walka asks GitHub for the newest version (<a href="#updates">the update check</a>), and - if you
			switch it on - listens for a heart rate on your home network (<a href="#heart-rate-network">above</a>).
		</p>
		<p>
			If you find a way to read what Walka stores from outside the computer, to make Walka send what you did not switch
			on, or to send anything anywhere but to the Walka account you signed in to, that is a security problem. Please <a href={LINKS.reportVulnerability}>report it in private</a>.
		</p>
	</section>

	<section id="this-website" class="prose">
		<p class="label part">Part two</p>
		<h2>This website</h2>
		{#if ACCOUNTS.on}
			{#if COUNTED}
				<p class="lead">
					This site is plain files. It has no comments, no cookies, no advertising and no social-media widgets. It does
					count page views, with Cloudflare Web Analytics (<a href="#page-views">below</a>). Its account pages are the
					only ones with forms, and the only ones that talk to a database: they are the subject of
					<a href="#your-account">part three</a>.
				</p>
				<p>
					Everything a page needs - fonts, scripts, pictures - is served by the site itself. The one thing from
					elsewhere is Cloudflare's counting script; apart from it, opening a page that is not an account page asks no
					other company for anything.
				</p>
			{:else}
				<p class="lead">
					This site is plain files. It has no comments, no cookies, no analytics, no advertising, no trackers and no
					social-media widgets. Its account pages are the only ones with forms, and the only ones that talk to a
					database: they are the subject of <a href="#your-account">part three</a>.
				</p>
				<p>
					Everything a page needs - fonts, scripts, pictures - is served by the site itself. Opening a page that is not
					an account page asks no other company for anything.
				</p>
			{/if}
		{:else if COUNTED}
			<p class="lead">
				This site is plain files. It has no accounts, no forms, no comments, no cookies, no advertising and no
				social-media widgets. It does count page views, with Cloudflare Web Analytics (<a href="#page-views">below</a>).
			</p>
			<p>
				Everything a page needs - fonts, scripts, pictures - is served by the site itself. The one thing from elsewhere
				is Cloudflare's counting script; apart from it, opening a page asks no other company for anything.
			</p>
		{:else}
			<p class="lead">
				This site is plain files. It has no accounts, no forms, no comments, no cookies, no analytics, no advertising, no
				trackers and no social-media widgets.
			</p>
			<p>
				Everything a page needs - fonts, scripts, pictures - is served by the site itself. Opening a page asks no other
				company for anything.
			</p>
		{/if}

		{@render inPart('This website', IN_WEBSITE)}

		<h3 id="host">Who hosts it, and what a host sees</h3>
		<p>
			The files are kept in a <a href={LINKS.websiteRepo}>public repository</a> on GitHub, built by a GitHub Actions
			workflow and served by GitHub Pages.
		</p>
		<p>
			Like any web host, GitHub receives your IP address and your browser's details when a page is fetched, and may keep
			logs. The site's maker cannot see those logs and gets no visitor statistics{#if OWN_NAME}{' '}from GitHub{/if}.
			What GitHub does with them is in <a href={GITHUB_PRIVACY}>GitHub's privacy statement</a>.
		</p>
		{#if OWN_NAME}
			<p>
				The site's name, <code>{OWN_NAME}</code>, is registered at {NAME_KEPT_AT}, whose name servers tell the internet
				where the site is. Every page of this site also passes through {NAME_KEPT_AT}'s network: your browser asks
				{NAME_KEPT_AT} for it, and {NAME_KEPT_AT} fetches it from GitHub and passes it on. So {NAME_KEPT_AT} too
				receives your IP address and your browser's details with each page, as a host does. What it does with them is
				in <a href={CLOUDFLARE_PRIVACY}>Cloudflare's privacy policy</a>.{#if ACCOUNTS.on}
					{' '}(The database behind the account pages is another matter: <a href="#other-services">part three</a> says
					who carries what is sent to it.){/if}
			</p>
			<p>
				<strong>Google's count</strong> came with the name, and is the other one the site's maker can see, besides the
				count of page views (<a href="#page-views">below</a>). To whoever has
				proved that a name is theirs, Google shows how often that name's pages were shown, and how often clicked, in
				Google's own search results. The maker of this site has proved it{#if otherSites.includes('google')}
					{' '}(Google asks for that before its sign-in screen may say "Walka"){/if}. Those are Google's counts of what
				happens on Google's search page. This site sends Google nothing for them, and they say nothing about what
				anybody does here.
			</p>
		{/if}

		{#if COUNTED}
			<h3 id="page-views">Counting page views</h3>
			<p>
				The site counts how often its pages are viewed, with <strong>Cloudflare Web Analytics</strong>. Cloudflare
				puts a small script of its own into every page on the way to you; your browser fetches it from
				<code>static.cloudflareinsights.com</code>, and it sends one report of the view to
				<code>cloudflareinsights.com</code>. The report holds the page's address and the address of the page you came
				from - each without the part after a <code>?</code> or a <code>#</code>, so the name in a walker's page address
				is not sent - your browser's details, and how long the page took to load. Like anything sent over the internet,
				it arrives with your IP address.
			</p>
			<p>
				<strong>No cookies.</strong> The script sets no cookie and keeps nothing in your browser. Cloudflare says that
				Web Analytics "does not use any client-side state, such as cookies or localStorage, to collect usage metrics",
				that it does not "fingerprint" anyone by IP address or browser, and that it does not follow anybody from one
				site to another.
			</p>
			<p>
				<strong>What the site's maker sees</strong> is totals, in Cloudflare's dashboard: how many page views and
				visits, by page, by the site people came from, and by country, browser, operating system and kind of device,
				and how fast the pages load. Not a list of visitors, and nothing that says who you are.
			</p>
			<p>
				What Cloudflare does with the reports is in <a href={CLOUDFLARE_PRIVACY}>its privacy policy</a>. A content
				blocker that stops <code>static.cloudflareinsights.com</code> stops the count, and every page works the same
				without it.
			</p>
		{/if}

		<h3 id="in-your-browser">What is kept in your browser</h3>
		{#if ACCOUNTS.on}
			<p>
				The site sets no cookies. On every page, one thing about you is kept in your own browser: your choice of light
				or dark, if you use the switch. It is in the browser's local storage under the name <code>walka-theme</code>,
				and it is never sent anywhere.{#if COUNTED}{' '}The script that counts page views keeps nothing in your
					browser.{/if}
			</p>
		{:else}
			<p>
				The site sets no cookies. One thing about you is kept in your own browser: your choice of light or dark, if you
				use the switch. It is in the browser's local storage under the name <code>walka-theme</code>, and it is never sent
				anywhere.{#if COUNTED}{' '}The script that counts page views keeps nothing in your browser.{/if}
			</p>
		{/if}
		<p>
			To remove it, use the switch again to go back to what your system uses, or clear this site's data in your
			browser's settings.
		</p>
		<p>
			The downloads page also keeps GitHub's answer about the latest version (see below) in that tab's session storage,
			and uses it for an hour so that it does not have to ask again. That is a version number, a date, the address of
			the release page, file sizes and the time of asking - nothing about you - and the browser drops it when the tab is
			closed.
		</p>
		<p>
			The site also keeps, in that tab's session storage, how far down each page you were, so that going back puts a
			page where you left it. That is never sent anywhere, and the browser drops it when the tab is closed.
		</p>
		{#if ACCOUNTS.on}
			<p>
				The account pages keep more there, and only for those who use them. A walker's public page keeps your choice of
				miles or kilometres, under the name <code>walka-units</code>, in the same way as light or dark. A browser that
				is signed in keeps the sign-in, and the food diary a copy of your diary: see
				<a href="#account-browser">what a signed-in browser keeps</a>.
			</p>
		{/if}

		<h3 id="downloads-page">The downloads page</h3>
		<p>
			One page talks to GitHub beyond fetching the page. The <a href={resolve('downloads/')}>downloads page</a> asks
			GitHub's public API which Walka version is the latest, to show its number, its date and the sizes of the files.
			GitHub sees that request as it sees any other.
		</p>
		<p>
			The download buttons themselves are links to files on GitHub. When you use one you are on GitHub, and
			<a href={GITHUB_PRIVACY}>GitHub's privacy statement</a> applies there.
		</p>

		<h3 id="links">Links to other sites</h3>
		<p>
			This site links to other sites, GitHub first of all. When you follow a link, the site you arrive at sees your
			visit as it sees any other, and its own privacy rules apply. This site asks your browser to tell that site no more
			than this site's address - not the page you were on.
		</p>
	</section>

	{#if ACCOUNTS.on}
	<section id="your-account" class="prose">
		<p class="label part">Part three</p>
		<h2>Your account, if you make one</h2>
		<p class="lead">
			An account is for sharing your walking progress and for the food diary. Walka itself needs none, and neither do
			the other pages of this site. An account exists only if you make one. It holds what you put into it, and the record of your signing in.
		</p>
		<p>
			A walk gets into your account in two ways: Walka sends it, if you signed in to your account in Walka and switched
			sending on (<a href="#sending">what goes, and when</a>), or you add it on this website yourself. Without that
			switch, Walka sends nothing.
		</p>
		<p>
			The accounts are run by the site's owner, {OWNER}: the one maintainer who makes Walka and this website. There is no
			company behind them. Only what the two features need is kept, there is no advertising, and no data is sold. This
			part names every company that keeps or carries what is in an account; who carries the mail you write to the owner
			is under <a href="#who-to-ask">Who to ask</a>.
		</p>

		{@render inPart('Your account, if you make one', IN_ACCOUNT)}

		<h3 id="account-keeps">What is kept</h3>
		<p>
			An account holds nothing until you tick <em>I am 18 or older</em> on its first page. Until then only the sign-in
			itself is kept (see <a href="#signing-in">Signing in</a>), and <em>No thanks: delete this sign-in</em> on that
			page removes that too.
		</p>
		<dl class="kept">
			<div>
				<dt><strong>Your profile</strong></dt>
				<dd>
					<p>
						The name in your page's address and the name shown on it, if you chose them. Whether your page is public,
						and which of its switches are on. Whether you want miles or kilometres.
					</p>
					<p>
						When you ticked <em>I am 18 or older</em>, which version of the <a href={resolve('terms/')}>terms of use</a>
						you agreed to and when, and when you agreed to your body numbers and your food diary being kept, if you did.
					</p>
				</dd>
			</div>
			<div>
				<dt><strong>Your numbers</strong></dt>
				<dd>
					<p>
						Weight, height, year of birth and sex: what the food diary makes its estimates from. All of them are
						optional, and none is kept unless <a href="#health">you have agreed</a>.
					</p>
				</dd>
			</div>
			<div>
				<dt><strong>Your walks</strong></dt>
				<dd>
					<p>
						For each walk: when it started and ended, and the calendar day it counts for. The time the belt was moving,
						the distance, the steps, the calories, and how many of those calories were on top of sitting.
					</p>
					<p>
						Whether a walking session was running in the game. How each number was come by - measured by the treadmill,
						or estimated, and for the calories whether the estimate was made from your speed or from your heart rate
						(the word, not the heart rate itself). And how the walk got here - from one of Walka's files, from a TCX file or typed in - with the
						name that file has for it, such as <code>20261119-213000</code>.
					</p>
					<p>
						Each walk also carries how far your clock was from world time (UTC) when it started, where the file or your
						browser says so. A program that sends walks could add a random number that tells one installation from
						another; Walka does not.
					</p>
					<p>
						<strong>Left on your computer,</strong> because nothing here needs them: the second-by-second samples, the
						heart rate, the top speed, the treadmill's name, your character, and the weight, height, age and sex you
						entered in Walka.
					</p>
				</dd>
			</div>
			<div>
				<dt><strong>Your foods</strong></dt>
				<dd>
					<p>
						A food you picked from a search or a scan, or made yourself, kept so that you can pick it again: its name,
						its brand, its calories in 100 grams, the size of a serving if the source names one, and where it came from
						- Open Food Facts (with the barcode), USDA FoodData Central (with its number there) or you.
					</p>
					<p>Only what you picked is kept, and only in your own account. There is no shared list of foods.</p>
				</dd>
			</div>
			<div>
				<dt><strong>Your food diary</strong></dt>
				<dd>
					<p>
						One entry for each thing you ate: the day, the meal if you say which, the name and the brand, the grams if
						they are known, and the calories.
					</p>
				</dd>
			</div>
			<div>
				<dt><strong>Your goal</strong></dt>
				<dd>
					<p>One number: calories eaten minus calories burned, for a day. It goes no further than 500 either way.</p>
				</dd>
			</div>
			<div>
				<dt><strong>Reports you send</strong></dt>
				<dd>
					<p>
						If you report somebody's public page: the name of that page, which of three reasons you gave, your note if
						you wrote one, and when.
					</p>
				</dd>
			</div>
		</dl>
		<p>Each of these also carries when it was made and when it was last changed.</p>
		<p>
			<strong>Not kept:</strong> no password, no location, no contacts, no pictures, no payment details, no advertising
			identifiers. Nothing that is not on this page.
		</p>

		<h3 id="who-sees-it">Who sees it</h3>
		<p>
			You. Nobody else: not a visitor, and not another person who is signed in. The database itself holds to that, with
			a rule on every table that lets a signed-in person read, add and change their own rows and nobody else's. A
			visitor who is not signed in can read no table at all.
		</p>
		<p>
			Two things leave your account, and only if you send them: what <a href="#public-page">your public page</a>
			shows, once you switch it on, and a report about somebody else's page, which the site's owner reads.
		</p>
		<p>
			The site's owner runs the database, and as its administrator can read everything in it: the rules above do not
			bind an administrator. The owner does not look into anyone's account, except to fix a fault or to act on a
			report. A public page can be taken down without opening the account behind it.
		</p>
		<p>
			Supabase, the company whose computers the database is on, can reach it as any host can. What it may do with it is
			under <a href="#where-it-is-kept">Where it is kept</a>.
		</p>
		<p>
			If you find a way to read or change an account that is not yours, that is a security problem. Please say so in
			private{#if CONTACT}, to <a href="mailto:{CONTACT}">{CONTACT}</a>,{/if} and not in a public issue.
		</p>

		<h3 id="public-page">Your public page</h3>
		<p>
			Your account is private. If you switch your page to public, anyone who knows or guesses its name can see the name
			you show, and in all: how many walks, how long and how far. Nothing else, unless you switch more on. The switches
			are on <a href={resolve('account/')}>your account page</a>, and each is off at first:
		</p>
		<ul>
			<li>
				<strong>My page is public.</strong> Anyone who knows or guesses the name can see it. Switch it off and it is
				gone at once, and the switches below go off with it.
			</li>
			<li>
				<strong>Show the last twelve weeks, day by day.</strong> A reader sees on which days you walked, for how long
				and how far, and since when you walk.
			</li>
			<li>
				<strong>Show steps.</strong> If Walka estimates your steps, it does so from your height, so a reader can work
				out roughly how tall you are.
			</li>
			<li>
				<strong>Show my single walks.</strong> Your last 20 walks, one by one: the day, the time walked and the
				distance. Never the time of day.
			</li>
		</ul>
		<p>
			Calories, your numbers and your food are never on your page, whatever is switched on. Neither is your e-mail
			address.
		</p>
		<p>
			Public means public. The address of your page has its name in it, and anyone who knows or guesses that name can
			open the page: it is not a secret link. The site asks search engines not to list these pages, and leaves them out
			of its sitemap. That is a request, and no more.
		</p>
		<p>
			Switch your page off and it is gone at once. What somebody already saw, saved or took a picture of is not: nothing
			can take that back.
		</p>
		<p>
			The name in a page's address is one of a kind. So somebody who tries to take a name learns whether it is taken,
			also when the page behind it is private.
		</p>
		<p>
			A signed-in person can report a public page - one that pretends to be somebody, or has an offensive name. The
			site's owner can then take the page down. That hides the page and changes nothing in the account. The reason is
			noted with the account, and the owner can put the page back.
		</p>

		<h3 id="health">Body numbers and the food diary</h3>
		<p>
			Your weight, height, year of birth and sex, and what you eat, are information about your health. They are kept
			only if you agree, in these words on your account page:
		</p>
		<blockquote>
			<p>
				Keep my body numbers and my food diary in my account. This is information about my health. No visitor and no other walker can see it. The site's owner, who runs the database, can: the privacy page says when. I
				can take this back on this page at any time, and then all of it is deleted at once.
			</p>
		</blockquote>
		<p>
			Until you agree, the database refuses them. When you agree, it notes the moment. Your walks need no such
			agreement, and an account works without it: it has no food diary, and that is all.
		</p>
		<p>
			To take it back, use <em>Take back my agreement...</em> under <em>Your numbers</em> on your account page. That
			deletes your body numbers, your foods, your food diary and your goal, at once. Your walks stay. It cannot be
			undone.
		</p>

		<h3 id="where-it-is-kept">Where it is kept</h3>
		<p>
			In a database at Supabase, the company that runs the database and the sign-in for this site.{#if ACCOUNTS_REGION}
				{' '}The database is in <strong>{ACCOUNTS_REGION}</strong>.{/if}
			The website itself is still plain files on GitHub, which holds no account data.
		</p>
		<p>
			Supabase keeps the data for the site's owner and on the owner's instructions. Its own words are its
			<a href={SUPABASE.privacy}>privacy notice</a> and its
			<a href={SUPABASE.processing}>data processing addendum</a>; the companies it uses in turn to run its service
			are in its <a href={SUPABASE.others}>list of sub-processors</a>.
		</p>
		<p>
			<strong>If you live in the EU, the EEA or the UK:</strong> this site is run from the United States, and what
			you put into your account goes from your own device to that database, by way of Cloudflare's network (see
			<a href="#other-services">below</a>). The database and its
			backups stay in the place chosen for them{#if ACCOUNTS_REGION}{' '}({ACCOUNTS_REGION}){/if}; what Supabase needs
			to run its service, such as logs and support records, it may also handle in other countries. The owner's contract
			is with Supabase Pte. Ltd. in Singapore. Where the data protection law of the EU or the UK applies to handing
			your data to Supabase, the data processing addendum linked above, which is part of that contract, brings in the
			European Commission's standard contractual clauses, and the UK's addendum to them.
		</p>
		<p>
			An account is kept until you delete it, or until accounts end in the way the
			<a href="{resolve('terms/')}#accounts">terms</a> describe. Nothing deletes one for not being used.
		</p>

		<h3 id="legal-basis">On what legal basis</h3>
		<p>
			The data protection law of the EU, the EEA and the UK (the GDPR) wants a legal basis named for each use of data
			about you. Where that law applies, these are:
		</p>
		<ul>
			<li>
				<strong>The agreement between you and the site's owner,</strong> which is the
				<a href="{resolve('terms/')}#accounts">terms</a>: your sign-in, your profile and your walks. They are used to
				give you the account you asked for - the sign-in also before you have agreed to the terms, so that you can open
				one.
			</li>
			<li>
				<strong>Your consent:</strong> your body numbers, your foods, your food diary and your goal, which are information
				about your health and are kept only if you <a href="#health">expressly agree</a>; and what <a href="#public-page">your public page</a> shows, which is what
				you switch on. You can take either back at any time, on your account page. What was done with it before then
				stays lawful.
			</li>
			<li>
				<strong>A legitimate interest of the site's owner:</strong> keeping the site and its accounts safe and finding
				faults (the logs, where you are signed in, reports about public pages, and keeping a given-up name free for a
				time){#if COUNTED}; knowing how much the site is used (<a href="#page-views">the count of page views</a>){/if};
				and answering the mail people write. You can <a href="#object">object</a> to these.
			</li>
		</ul>
		<p>
			You do not have to make an account, or to put anything into one. Without a sign-in there is no account, and without your agreement there is no
			food diary; everything else works the same.
		</p>

		<h3 id="signing-in">Signing in</h3>
		<p>
			Nobody signs in with a password here, and no password is kept. Signing in is done by a service of Supabase's,
			called the sign-in below.
		</p>
		{#if byEmail}
			<p>
				<strong>By e-mail.</strong> You type your e-mail address on the account page, a six-digit code is sent to it,
				and you type the code in. The mail is sent through {MAIL_SENDER || 'a mail service'}, which is given your
				address and the mail itself in order to deliver it.
			</p>
		{/if}
		{#if otherSites.length}
			<p>
				<strong>With {otherNames}.</strong> You go to that site, say yes there, and come back signed in. That site hands
				the sign-in your e-mail address, and with it your name and user name there, the number that site knows your
				account by, and the address of the picture you have there. This website uses the e-mail address. It neither
				uses nor shows the rest; the sign-in keeps it until you delete your account. The other site, for its part,
				learns that you signed in here, and when.
			</p>
		{/if}
		<p>What the sign-in keeps:</p>
		<ul>
			<li>your e-mail address, when the account was made, and when you last signed in;</li>
			<li>
				for each browser you are signed in on, and each computer where Walka is signed in, a session: when it began,
				when it was last renewed, the IP address it came from and what the browser calls itself (Walka calls itself
				<code>Walka/</code> and its version);
			</li>
			<li>
				a log of what it did for you - a code sent, a sign-in, a session renewed - with your e-mail address and the
				time of each.
			</li>
		</ul>
		<p>
			Of all that, this website reads your e-mail address, which it shows you on your account page, and the two dates,
			which go into the file you can save. Your account page also lists your sessions - when each began and was last
			renewed, the IP address and what it calls itself - so that you can see where you are signed in and end a sign-in
			there. Only you see that list; it is read from the sign-in each time, and kept nowhere else.
		</p>
		<p id="account-browser">
			<strong>What a signed-in browser keeps.</strong> The sign-in is kept in the browser's local storage, under names
			that begin with <code>walka-account</code>: the keys that say this browser is signed in, what the sign-in keeps
			about you (your e-mail address and the dates above{#if otherSites.length}, and what another site handed over:
				name, user name, account number and picture address{/if}), and a one-time secret for each sign-in that was
			begun here.
		</p>
		<p>
			It is not a cookie. The keys go to Supabase with each request and to nobody else (on the way they pass through
			the network Supabase uses: see <a href="#other-services">below</a>), and all of it stays until you sign out.
		</p>
		<p>
			The food diary also keeps a copy of your diary in that browser, so that it opens and works without a connection.
			Signing out removes that as well. That copy holds what the diary shows: your entries, your foods, your body numbers, your goal, and the time and
			calories of your recent walks. Taking back your agreement, and deleting your account, remove it too. So that the
			diary opens without a connection, the browser also keeps the diary's own files - scripts, styles and icons,
			nothing about you - until the site's data is cleared in the browser's settings.
		</p>

		<h3 id="camera">The camera, and photos of food</h3>
		<p>
			The food diary can read a barcode with the camera, or from a photo; read the calories off a photo of a
			nutrition label; and suggest what a dish is from a photo of it (experimental). All three happen on your phone:
		</p>
		<ul>
			<li>
				<strong>No picture leaves your phone,</strong> and none is kept. What goes on from there is a barcode's digits
				(looked up as above), the numbers read off a label (which you check before anything is kept), or the name of a
				dish (searched for as if you had typed it).
			</li>
			<li>
				<strong>The readers come from this site.</strong> The first time one is used, your browser fetches it from
				this site: about 1 MB for barcodes, 11 MB for labels, 49 MB for dishes. The dish recogniser is fetched only
				after you press <em>Fetch it once</em>, and your browser then keeps it, with nothing about you in it.
			</li>
			<li>
				<strong>The camera</strong> is on only while the barcode view is open, and goes off as soon as a barcode is
				read, the view is closed or the page is hidden. Your browser asks you first whether this site may use it.
			</li>
		</ul>

		<h3 id="other-services">Other services your browser talks to</h3>
		<p>
			A page that is not an account page asks no other company for anything{#if COUNTED}{' '}but Cloudflare, for the
				count of page views{/if}: <a href="#this-website">part two</a> holds for it as before. The account pages - your account, your walks, the food diary, and a walker's public page
			- talk to these, each only when there is a reason:
		</p>
		<dl class="kept">
			<div>
				<dt><strong>Supabase</strong></dt>
				<dd>
					<p>
						Every account page asks the database, and so does a walker's public page - and Walka, if you switched
						sending on. With each request Supabase
						receives your IP address and your browser's details, as any host does, and it keeps a log of requests for a
						time.
					</p>
					<p>
						The site's owner can read that log in Supabase's dashboard for as long as Supabase keeps it, and does so
						only to find a fault.
					</p>
					<p>
						Those requests do not go to Supabase directly. They reach it through the network of Cloudflare, a
						company Supabase uses for that and names in its <a href={SUPABASE.others}>list of sub-processors</a>. So
						Cloudflare carries every request to the database and the sign-in, Walka's among them, your IP address
						with it.{#if otherSites.length}
							{' '}On the way to another site's sign-in and back, your browser is at Supabase's own address for a
							moment; Cloudflare may set a short-lived cookie of its own there, which it uses to tell browsers from
							programs. It is kept under Supabase's address, not this site's: no page of this site can read it, and
							none uses it.{/if}
					</p>
				</dd>
			</div>
			<div>
				<dt>
					<strong>Open Food Facts</strong>
					<span><code>world.openfoodfacts.org</code></span>
				</dt>
				<dd>
					<p>
						When you search for a food or scan a barcode in the food diary, your browser asks Open Food Facts, an open
						database of food products. It receives the words you searched for or the barcode, and your IP address and
						your browser's details. Nothing about your account goes with them.
					</p>
					<p>What it does with a request is in <a href={OPEN_FOOD_FACTS_PRIVACY}>its privacy policy</a>.</p>
				</dd>
			</div>
			<div>
				<dt><strong>USDA FoodData Central</strong></dt>
				<dd>
					<p>
						Where the food search shows foods from the U.S. Department of Agriculture's list, your browser does not ask
						USDA itself: a small function at Supabase passes your search words on - or the digits of a barcode that
						Open Food Facts does not have. USDA receives those words or digits, and not your IP address.
					</p>
					<p>
						The common foods that appear as you type (apples, rice, milk) are USDA's too, but they are a list that
						comes from this site itself: nobody is asked for them.
					</p>
				</dd>
			</div>
			{#each otherSites as way (way)}
				<div>
					<dt>
						<strong>{WAY_NAMES[way]}</strong>
						<span>if you sign in with it</span>
					</dt>
					<dd>
						<p>
							For that step you are on its own site, and <a href={SITE_PRIVACY[way]}>its privacy rules</a> apply
							there. It learns that you signed in to this website, and when.
						</p>
					</dd>
				</div>
			{/each}
			{#if byEmail}
				<div>
					<dt>
						<strong>{MAIL_SENDER || 'The mail service'}</strong>
						<span>if you sign in by e-mail</span>
					</dt>
					<dd>
						<p>
							Sends the sign-in mail. Each time you ask for a code, it receives your e-mail address and the mail with
							the code. Your browser does not talk to it: the sign-in does.
						</p>
					</dd>
				</div>
			{/if}
			<div>
				<dt>
					<strong>GitHub</strong>
					<span>as the host</span>
				</dt>
				<dd><p>Serves these pages as it serves the rest of the site: see <a href="#host">part two</a>.</p></dd>
			</div>
			{#if COUNTED}
				<div>
					<dt>
						<strong>Cloudflare</strong>
						<span>on the way, and for the count</span>
					</dt>
					<dd>
						<p>
							Passes these pages on from GitHub, and counts their views, as for the rest of the site: see
							<a href="#page-views">part two</a>. The count is of pages, not of accounts: nothing about your
							account goes into it, and the name in a walker's page address is left out.
						</p>
					</dd>
				</div>
			{/if}
		</dl>
		<p>
			Four times a day a small job on GitHub reads from the database and writes the time into a table of its own, so
			that the database is not put to sleep for lack of use. It carries nothing about anyone, and the one row it
			writes says only when it last ran.
		</p>
		{#if COUNTED}
			<p>
				No advertising network and no tracker is among them. The one count is Cloudflare's count of page views, the
				same on these pages as on the others.
			</p>
		{:else}
			<p>No advertising network, no analytics and no tracker is among them, on these pages as on the others.</p>
		{/if}

		<h3 id="take-out-delete">Taking it out, and deleting it</h3>
		<p>
			<strong>Taking it out.</strong> <em>Save everything as a file</em> on <a href={resolve('account/')}>your account
			page</a>. Your own browser reads your rows and saves them as one file, named <code>walka-account</code> and the
			date, in a format other programs can read (JSON). Nothing is made ready on a server, and nothing is mailed. Your
			walks alone can also be saved as a spreadsheet (CSV), every number of every walk, from your account page or your
			walks.
		</p>
		<p>
			In the file: what the sign-in keeps that the site can read - your e-mail address, when the account was made, when
			you last signed in and which ways you signed in - and everything listed under
			<a href="#account-keeps">What is kept</a>: your profile, your numbers, your walks, your foods, your diary, your
			goal and the reports you sent.
		</p>
		<p>
			<strong>Deleting one walk, food or diary entry</strong> - or many walks at once, or all of them, on your walks
			page. It is emptied at once, and what is left is a marker: of
			a walk, when it started and ended, its day, how far the clock was from world time, and how it got here; of a
			diary entry, its day; of a food, where it came from
			and its number there. The marker is kept so that another device of yours hears of the deletion and does not
				bring the entry back: a walk Walka sent, deleted here, is not sent again. Markers are in the file you can save, and they go when the account goes.
		</p>
		<p>
			<strong>Deleting the account.</strong> <em>Delete my account...</em> on your account page. At once, and for
			good, this deletes everything in your account - your page, your numbers, your walks here, your food diary, the
			markers - and the sign-in record with it: your e-mail address, your sessions and whatever the sign-in noted about you in the database. It
			cannot be undone, and there is nobody who could bring it back. The walks on your own computer, in Walka, are not
				touched. A Walka that was signed in to the account stops sending, and says that it is no longer signed in.
		</p>
		<p><strong>What stays,</strong> and for how long:</p>
		<ul>
			<li>
				<strong>The name of your public page,</strong> if you had one, is kept free for 90 days - the name and a date,
				with nothing else - so that a link you once passed on does not lead to a stranger at once. The same holds for
				a name you change.
			</li>
			<li>
				<strong>A report somebody else sent about your page</strong> stays in that person's account. It names the
				page, not you.
			</li>
			<li>
				<strong>What Supabase itself keeps for a time</strong> - its log of requests, and any copies it makes of the
				database for safekeeping - is not the site's to delete. It runs out by itself.
			</li>
			<li>
				<strong>Mail you wrote to the site's owner</strong> is not in the account. How long it is kept is under
				<a href="#who-to-ask">Who to ask</a>.
			</li>
		</ul>

		<h3 id="adults">For adults only</h3>
		<p>
			Walka is for adults, and so is an account. It holds nothing until you tick <em>I am 18 or older</em>. The
			database notes when, and that is not taken back. A year of birth is optional, and one that could make you 17 is
			not taken.
		</p>
		<p>
			Nobody's age is checked beyond that: the site has no means to, and asks for no papers. An account that turns out
			to be a child's is deleted when the site's owner learns of it{#if CONTACT}: write to
				<a href="mailto:{CONTACT}">{CONTACT}</a>{/if}.
		</p>

		<h3 id="estimates">Estimates, not advice</h3>
		<p>
			Every calorie figure in an account is an estimate, for interest only: what a walk burned, what a body burns at
			rest, what a food holds, what is left to walk off. None of it is medical advice - for food as for walks. Do not
			use it to decide anything about your health, your diet, your medication or your training.
		</p>
		<p>
			The food numbers come from two public lists and from what you type in. A list can be wrong about a food, and the
			food diary is not a diet plan: it says nothing about what anyone should eat.
		</p>
	</section>
	{:else}
	<section id="planned" class="prose">
		<p class="label part">Part three</p>
		<h2>What is planned: accounts and food tracking</h2>
		<div class="not-built">
			<Callout kind="note" title="Not open yet">
				<p>
					Nothing in this section exists on this copy of the site: it has no accounts and nothing to sign up for.
					Walka sends walks only to a Walka account on walka.dev, and only if you switch that on.
				</p>
			</Callout>
		</div>
		<p>Planned for later, on this website:</p>
		<ul>
			<li><strong>Accounts,</strong> to share your walking progress with others.</li>
			<li>
				<strong>Food tracking</strong> for signed-in people: what you eat, next to what you burn - an estimate made from
				your Walka walks plus a resting estimate.
			</li>
		</ul>
		<p>If they are built, this is what will hold:</p>
		<ul>
			<li><strong>Opt-in.</strong> Nothing will be shared until you turn it on.</li>
			<li><strong>Private by default.</strong> A profile will be private until you make it public.</li>
			<li>
				<strong>Yours to take and to delete.</strong> You will be able to export your data, and delete your account and
				your data, yourself.
			</li>
			<li><strong>Only what the features need</strong> will be collected.</li>
			<li><strong>No advertising, and no selling of data.</strong></li>
			<li>
				<strong>Where it is kept.</strong> Account data will be kept in a hosted database (Supabase), with rules so that
				each person can read and write only their own rows.
			</li>
			<li>
				<strong>Estimates, not advice.</strong> Food and calorie figures will be estimates, for interest only, and not
				medical advice - as Walka's calories, steps and heart rate are today.
			</li>
			<li>
				<strong>This page first.</strong> This page and the <a href="{resolve('terms/')}#accounts">terms</a> will be
				updated before any of it is switched on. This page will then name every company that processes data.
			</li>
		</ul>
	</section>
	{/if}

	<section id="children" class="prose">
		<h2>Children</h2>
		<p>
			Walka is for adults only. Its <a href={LINKS.disclaimer}>disclaimer</a> says so, and the dashboard's body profile
			does not take an age under 18.
		</p>
		{#if ACCOUNTS.on}
			<p>
				This website is not directed at children. An account on it is <a href="#adults">for adults only</a>, and
				without an account the site itself collects nothing from anyone.
			</p>
		{:else}
			<p>This website is not directed at children, and the site itself collects nothing from anyone.</p>
		{/if}
	</section>

	<section id="your-rights" class="prose">
		<h2>Your rights, and who to ask</h2>
		{#if ACCOUNTS.on}
			<p>
				Depending on where you live, the law may give you rights over data that is held about you: to see it, to have
				it corrected, to have it deleted, to have its use restricted, to take it with you, to object to its use, to
				take back an agreement you gave.
			</p>
			<p>
				Without an account, the site's owner holds no data about you to show, correct or delete. Walka's files are on
				your own computer, and the pages of this website collect nothing. Walka puts walks into an account only if you
				switched sending on. (If you wrote to the owner, there is that mail: see <a href="#who-to-ask">below</a>.)
			</p>
			<p>
				With an account, you do most of it yourself, on <a href={resolve('account/')}>your account page</a>, at any time
				and without asking anybody:
			</p>
			<ul>
				<li><strong>See it, and take it with you:</strong> <em>Save everything as a file</em>.</li>
				<li><strong>Correct it:</strong> change it where you entered it.</li>
				<li><strong>Delete it:</strong> a single entry, or the whole account (<em>Delete my account...</em>).</li>
				<li>
					<strong>Take back your agreement</strong> to your body numbers and your food diary being kept
					(<em>Take back my agreement...</em>).
				</li>
			</ul>
			<p>
				How each of them works, and what is left afterwards, is under
				<a href="#take-out-delete">Taking it out, and deleting it</a>.
			</p>
			<p id="object">
				<strong>You can object.</strong> Where the site's owner uses data about you for a
				<a href="#legal-basis">legitimate interest</a>, you can object to that at any time, for reasons that have to do
				with your own situation{#if CONTACT}: write to <a href="mailto:{CONTACT}">{CONTACT}</a>{/if}.
			</p>
			<p>
				Where the law gives you these rights, it also lets you complain: to the site's owner, at the address below, and
				to the data-protection authority of the place where you live. You do not have to write to the site first.
			</p>
			<p id="who-to-ask">Who to ask:</p>
		{:else}
			<p>
				Depending on where you live, the law may give you rights over data that is held about you: to see it, to have it
				corrected, to have it deleted. This copy of the site holds no data about you to show, correct or delete. Walka's
				files are on your own computer, and this website collects nothing.
			</p>
		{/if}
		<ul>
			{#if ACCOUNTS.on}
				<li>
					<strong>About your account, or about privacy, in private:</strong>
					{#if CONTACT}write to <a href="mailto:{CONTACT}">{CONTACT}</a>.{:else}no address is set in this build.{/if}
					The site's owner reads it. Use it for anything your account page does not do.
					{#if mailService}
						<span id="mail-service">Mail to that address passes through <a href={mailService.privacy}>{mailService.name}</a>,
							on its way to the owner's own mailbox at a mail provider.</span>
					{/if}
					It is used to answer you and to deal with what you wrote about, and is deleted within 12 months after that is
					settled, unless the law or a dispute that is still open requires keeping it longer.
				</li>
			{/if}
			<li>
				<strong>For what the host keeps</strong> - GitHub's logs - ask GitHub. Start with its
				<a href={GITHUB_PRIVACY}>privacy statement</a>.
			</li>
			<li>
				<strong>For a question about this page or this site,</strong> open an issue in the
				<a href={LINKS.websiteIssues}>website's issue tracker</a>. Questions about Walka go to
				<a href={LINKS.issues}>Walka's issue tracker</a>. Both are public, so do not post private details there.
			</li>
			<li>
				<strong>For a security matter,</strong> use GitHub's
				<a href={LINKS.reportVulnerability}>private vulnerability report</a>. Only the maintainer sees it.
			</li>
		</ul>
		{#if ACCOUNTS.on}
			<p>
				Walka is a hobby project with one maintainer, {OWNER}, in California, United States, who is also the owner of
				this site and answers for its accounts: in the words of the law, the controller of the data in them. There is
				no company behind it. An issue or a report is written with a GitHub account and kept by GitHub.
			</p>
			<p>
				Walka sends nothing about you to its maker, except your walks to your own account if you switch sending on.
				What reaches the maker is what you put on GitHub yourself, what you write to the address above, and what you
				or Walka put into your account.
			</p>
		{:else}
			<p>
				Walka is a hobby project with one maintainer. There is no company behind it, and no published contact e-mail. An
				issue or a report is written with a GitHub account and kept by GitHub. This website sends nothing about you to
				Walka's maker, and Walka sends nothing unless you <a href="#sending">switch sending on</a>: what reaches the
				maker otherwise is what you put on GitHub yourself.
			</p>
		{/if}
	</section>

	<section id="changes" class="prose">
		<h2>Changes to this page</h2>
		{#if ACCOUNTS.on}
			<p>
				This page describes Walka and this website as they are on the date below. Every change to it is in the
				<a href={HISTORY}>website's public history</a> on GitHub. Before anything about accounts changes - what is
				kept, who sees it, a company that is added - this page is changed first, and its date with it.
			</p>
		{:else}
			<p>
				This page describes Walka and this website as they are on the date below. Every change to it is in the
				<a href={HISTORY}>website's public history</a> on GitHub. Before any of what is <a href="#planned">planned</a> is
				switched on, this page is updated first.
			</p>
		{/if}
		<p class="stamp">
			<strong>Last updated: <time datetime={UPDATED.iso}>{UPDATED.text}</time>.</strong>
		</p>
	</section>
</Article>

<style>
	/* The date, under the sentence at the top of the page (as on the terms page). */
	.updated {
		margin-top: 0.35rem;
		color: var(--ink-3);
		font-size: var(--text-small);
		line-height: 1.5;
	}

	/* ------------------------------------------------- the short version
	 *
	 * A raised band between the top of the page and the article, on the
	 * article's two columns (see Article.svelte): the statements stand where
	 * the text will be, the sentence that leads into the rest where the list
	 * of sections will be. On a narrow screen: the statements, then the
	 * sentence.
	 */

	.short {
		padding-block: clamp(2.5rem, 6vw, 4.5rem);
		border-bottom: 1px solid var(--line);
		background: var(--bg-raised);
	}

	.columns {
		display: grid;
		grid-template-columns: 15rem minmax(0, 1fr);
		gap: clamp(2rem, 6vw, 5.5rem);
		align-items: start;
	}

	.statements {
		grid-column: 2;
		grid-row: 1;
		max-width: var(--measure);
	}

	.short h2 {
		font-size: clamp(1.625rem, 1.4rem + 1vw, 2.125rem); /* as a heading of the article */
	}

	/* a line each, a little larger than the text; what is bold says it all */
	.points {
		margin-top: 1.4rem;
		border-bottom: 1px solid var(--line);
	}

	.points > li {
		position: relative;
		padding: 0.95rem 0 0.95rem 1.75rem;
		border-top: 1px solid var(--line);
		color: var(--ink-2);
		font-size: var(--text-lede);
		line-height: 1.5;
		text-wrap: pretty;
	}

	/* the small diamond of the site's lists */
	.points > li::before {
		content: '';
		position: absolute;
		left: 0.2rem;
		top: calc(0.95rem + 0.75em - 0.18em);
		width: 0.36em;
		height: 0.36em;
		background: var(--gold);
		transform: rotate(45deg);
	}

	/* in the manner of the article's list of sections */
	.rest {
		grid-column: 1;
		grid-row: 1;
		margin-top: 0.7rem;
		padding-left: 1rem;
		border-left: 1px solid var(--line-strong);
		font-size: var(--text-small);
		line-height: 1.65;
	}

	/* the name of a part stays in one piece */
	.rest a {
		white-space: nowrap;
	}

	/* ------------------------------------------------------ the three parts */

	.part + h2 {
		margin-top: 0.7rem;
	}

	/* the note that heads the third part: a little air under the heading */
	.not-built {
		margin-top: 1.2rem;
	}

	/* the first words of a part, a little larger */
	.lead {
		font-size: var(--text-lede);
		line-height: 1.55;
	}

	/* The headings of a long part, in one quiet line. */
	.in-part {
		margin-top: 1.9rem;
		padding-block: 0.9rem 1rem;
		border-block: 1px solid var(--line);
		font-size: var(--text-small);
		line-height: 1.5;
	}

	.in-part-label {
		color: var(--ink-3);
		font: 600 var(--text-label) / 1.4 var(--font-text);
		letter-spacing: 0.18em;
		text-transform: uppercase;
	}

	.in-part ul {
		columns: 2;
		column-gap: 2rem;
		margin-top: 0.35rem;
		padding-left: 0;
	}

	.in-part li {
		margin-top: 0;
		break-inside: avoid;
	}

	.in-part li::before {
		content: none;
	}

	.in-part a {
		display: block;
		padding-block: 0.3rem;
		text-decoration: none;
	}

	.in-part a:hover {
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.2em;
	}

	/* -------------------------------------------- what it keeps, and where
	 *
	 * A place and what is kept there: side by side on a wide screen, one
	 * under the other on a narrow one.
	 */

	.kept {
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
		font-size: var(--text-small);
		line-height: 1.55;
	}

	.kept > div {
		display: grid;
		grid-template-columns: 14.5rem minmax(0, 1fr);
		gap: 0.6rem 1.5rem;
		padding: 1.15rem 1.25rem;
	}

	.kept > div + div {
		border-top: 1px solid var(--line);
	}

	.kept dt > strong,
	.kept dt > span {
		display: block;
	}

	.kept dt > span {
		margin-top: 0.3rem;
	}

	.kept dd {
		display: grid;
		gap: 0.6em;
	}

	/* The date again, under "Changes": set apart by a fine gold rule. */
	.stamp {
		padding-left: 1rem;
		border-left: 2px solid var(--gold-soft);
	}

	@media (max-width: 60rem) {
		.columns {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.5rem;
		}

		.statements,
		.rest {
			grid-column: 1;
			grid-row: auto;
		}

		.rest {
			max-width: var(--measure);
			margin-top: 0;
			padding-left: 0;
			border-left: 0;
			font-size: var(--text-body);
		}
	}

	@media (max-width: 40rem) {
		.in-part ul {
			columns: 1;
		}

		/* rows to put a thumb on */
		.in-part a {
			padding-block: 0.5rem;
		}

		.kept > div {
			grid-template-columns: minmax(0, 1fr);
			padding: 1.1rem 1.1rem 1.2rem;
		}
	}
</style>
