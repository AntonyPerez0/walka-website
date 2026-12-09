<script lang="ts">
	// Questions and answers, in ten groups. Every answer is folded until it is
	// asked - a <details>, so it opens without scripts, and a link to the page
	// with #<question> opens that one. Two things are never folded: the
	// caution at the top, and "Can Walka start or stop my belt?".
	//
	// A site with accounts (src/env.ts) has an eleventh group, "Accounts",
	// and a few answers under "Your data" read differently: every sentence
	// about accounts stands inside {#if ACCOUNTS.on} ... {:else} ... {/if},
	// so that neither build says what is not so.
	import { resolve } from '$app/paths';
	import { ACCOUNTS, WAY_NAMES, type Way } from '#lib/account/config.ts';
	import Article from '#lib/components/Article.svelte';
	import Callout from '#lib/components/Callout.svelte';
	import Frame from '#lib/components/Frame.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Picture from '#lib/components/Picture.svelte';
	import Question from '#lib/components/Question.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { COUNTED } from '#lib/own-name.ts';
	import { DOWNLOADS, LINKS } from '#lib/site.ts';

	// The groups of questions. The list down the left of the page jumps to them.
	const SECTIONS = [
		{ id: 'basics', label: 'The basics' },
		{ id: 'getting-it', label: 'Getting it' },
		{ id: 'treadmills', label: 'Treadmills' },
		{ id: 'in-the-game', label: 'In the game' },
		{ id: 'safety', label: 'Safety' },
		{ id: 'your-data', label: 'Your data' },
		...(ACCOUNTS.on ? [{ id: 'your-account', label: 'Accounts' }] : []),
		{ id: 'numbers', label: 'The numbers' },
		{ id: 'sharing', label: 'Sharing' },
		{ id: 'troubleshooting', label: 'When something is wrong' },
		{ id: 'project', label: 'The project' }
	];

	// The ways to sign in that this build has switched on (SIGN_IN).
	const byEmail = ACCOUNTS.ways.includes('email');
	const otherSites = ACCOUNTS.ways.filter((way): way is Exclude<Way, 'email'> => way !== 'email').map((way) => WAY_NAMES[way]);
	/** "Discord", "Discord or Google", "Discord, Google or GitHub" */
	const oneOf = (names: string[]) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} or ${names[names.length - 1]}`);
</script>

<Seo
	title="Questions and answers"
	description="Short, honest answers about Walka - which treadmills work, why it cannot move the belt, what it reads of the game and what stays on your computer."
/>

<PageHero label="Short answers first" title="Questions and answers">
	<p>
		A few sentences each, with a link to the long version. Walka is an early version, and walking while you play is at your own risk.
	</p>
</PageHero>

<Article sections={SECTIONS}>
	<div class="caution">
		<Callout kind="caution" title="An early version, and at your own risk">
			<p>Walka has been checked on one walking pad so far, a UREVO Strol 2E with Windows 11. Walking while you play is at your own risk: your eyes are on a game, not on your feet. Walka comes with no warranty, and it is not a safety device or a medical device. Read the <a href={LINKS.disclaimer}>disclaimer</a> before you download.</p>
		</Callout>
	</div>

	<div class="groups">
		<section id="basics" class="group">
			<h2>The basics</h2>
			<div class="questions">
				<Question id="what-is-walka" q="What is Walka?">
					<p>Walka is a walking log for people who walk on an under-desk pad while they play World of Warcraft: Forever. You walk at the speed you set on the pad; Walka counts your time, steps, distance and calories, shows them on its dashboard and in a small window on top of the game, keeps them per character, and draws your character&#39;s road on a map to share.</p>
					<p>It is two pieces - an addon in the game that marks your walking sessions and knows which character they belong to, and a small program on your computer (<code>Walka.exe</code>, or <code>Walka</code> on a Mac) that listens to the walking pad over Bluetooth, records your walks, and reads what the addon saved. Neither of them moves the belt. It is a fan-made hobby project, and an early version.</p>
					<p class="further">The long version: <a href="{resolve('how-it-works/')}">How Walka works</a>.</p>
				</Question>
				<Question id="free" q="Is it free?">
					<p>Yes. Walka is free, and stays free: no paid version, no advertising and no asking for money - in the game or outside it. Its code is published under the <a href={LINKS.licence}>MIT licence</a>.</p>
					<p class="further">More: <a href="{resolve('downloads/')}#free">Free, and stays free</a>.</p>
				</Question>
				<Question id="what-you-need" q="What do I need?">
					<p>A Windows 11 PC (Windows 10 generally works) or a Mac, with Bluetooth; a walking pad or treadmill that shows its numbers to apps over Bluetooth; and World of Warcraft: Forever.</p>
					<p>The treadmill is switched on, not paired in the computer&#39;s Bluetooth settings, and its own phone app is closed - most treadmills accept one connection at a time. The game can run in any display mode, fullscreen included; only the floating window, which you do not need, wants <em>Windowed</em> or <em>Windowed (Fullscreen)</em> to be shown on top of it.</p>
					<p class="further">The list in full: <a href="{resolve('downloads/')}#what-you-need">What you need</a>.</p>
				</Question>
				<Question id="mac" q="Does it work on a Mac?">
					<p>There is a Mac version, for a Mac with an Apple chip (M1 or later) and for an older Mac with an Intel processor - and it is new. GitHub&#39;s Macs build it, run its tests and check that the finished program starts, records a walk on a simulated pad and saves it when it is closed. Nobody has yet tried it with the game and a walking pad on a real Mac. If you do, do everything under <a href="{resolve('safety/')}#before-your-first-walk">Before your first walk</a>, and <a href={LINKS.issues}>say how it went</a>.</p>
					<p class="further">What is different from Windows: <a href="{resolve('how-it-works/')}#on-a-mac">On a Mac</a>.</p>
				</Question>
				<Question id="other-games" q="Does it work with other games, or without a game?">
					<p>Yes, and there is nothing to set up: the companion records a walk whenever the belt moves. Start the belt with the treadmill&#39;s remote and play anything, or nothing. Such a walk is in the dashboard&#39;s history as <em>No game session</em>, and in your totals.</p>
					<p>Counting a walk for a character is for World of Warcraft: Forever. Plugins for other games, which would say which character a walk is for, are an idea for later, not something Walka has.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#no-game">Other games, or no game</a>.</p>
				</Question>
			</div>
		</section>

		<section id="getting-it" class="group">
			<h2>Getting it</h2>
			<div class="questions">
				<Question id="is-the-download-safe" q="Is the download safe?">
					<p><code>Walka.exe</code> - like <code>Walka</code> for the Mac - is a program from the internet that your computer does not recognise, so it is right to ask. Every release is scanned for viruses by Microsoft Defender before it is published, and if it finds anything, nothing is published. A scan that finds nothing is not proof that a file is harmless - no scanner can give that.</p>
					<p>So there is more to go on: GitHub builds the program in the open from code that is there to read, you can drop your download on <a href={LINKS.virusTotal}>virustotal.com</a> yourself, and <code>SHA256SUMS.txt</code> lets you check that your download is the file that was built.</p>
					<p class="further">All of it: <a href="{resolve('downloads/')}#is-the-download-safe">Is the download safe?</a></p>
				</Question>
				<Question id="windows-protected" q={'Why does Windows say "Windows protected your PC"?'}>
					<p>Windows shows that message for every program that is new and not signed by a company. Walka is not signed by a company, so Windows does not recognise it yet. It does not mean that anything was found. To go on, click <strong>More info</strong>, then <strong>Run anyway</strong>.</p>
					<p class="further">Step by step: <a href="{resolve('downloads/')}#first-time-windows">Opening it for the first time, on Windows</a>.</p>
				</Question>
				<Question id="mac-could-not-verify" q="Why does my Mac say it could not verify Walka?">
					<p>macOS says <em>&quot;Apple could not verify Walka is free of malware&quot;</em> about every program that was not signed with an Apple developer account and sent to Apple to be checked. It does not mean that anything was found.</p>
					<p>Click <strong>Done</strong>, open <strong>System Settings → Privacy &amp; Security</strong>, scroll down to <em>Security</em> and click <strong>Open Anyway</strong> next to Walka. On macOS 14 and older: hold Control, click <code>Walka</code>, choose <strong>Open</strong>, then <strong>Open</strong>.</p>
					<p class="further">Step by step: <a href="{resolve('downloads/')}#first-time-mac">Opening it for the first time, on a Mac</a>.</p>
				</Question>
				<Question id="scanner-flags" q="A virus scanner flags it: what now?">
					<p><code>Walka.exe</code> is a Python program packed into one file, and it is not signed by a company. A few scanners are wary of every file like that, so one or two flags with a vague name (<em>Generic</em>, <em>Suspicious</em>, ...) on VirusTotal are usually a false alarm. The report shows which scanners flag it and what they call it: you decide. If many of them flag it, do not open it, and <a href={LINKS.issues}>open an issue</a>.</p>
					<p class="further">More: <a href="{resolve('downloads/')}#check-it-yourself">Check it yourself</a>.</p>
				</Question>
				<Question id="install-addon" q="How do I install the addon?">
					<p>Walka can put it in the game for you: with the game closed, click <em>Install</em> under <em>Getting started</em> on the dashboard (or <em>Settings → Game addon → Install automatically</em>). Then start the game and tick <em>Walka</em> in the AddOns list.</p>
					<p>By hand instead: unzip the <a href={DOWNLOADS.addon}>addon download</a> into <code>World of Warcraft\<wbr />_forever_\<wbr />Interface\<wbr />AddOns</code> (on a Mac: <code>/Applications/<wbr />World of Warcraft/<wbr />_forever_/<wbr />Interface/<wbr />AddOns/</code>), so that there is a <code>Walka</code> folder in it. If your game is somewhere Walka does not look, choose the addon folder yourself under <em>Settings → Game addon</em>.</p>
					<p class="further">More: <a href="{resolve('downloads/')}#addon">The game addon</a>. Walka is an early version, and you use it at your own risk: read the <a href={LINKS.disclaimer}>disclaimer</a> before you download.</p>
				</Question>
				<Question id="updates" q="How do I update Walka?">
					<p>When a new version is out, a note at the top of the dashboard says so, with an <strong>Update now</strong> button. One click and Walka downloads the new version from GitHub, checks it against the release&#39;s checksums, puts it in place, saves the walk and opens again as the new version - and brings the game addon up to date too (type <code class="cmd">/reload</code> in the game to load it). It is offered only while the belt stands still.</p>
					<p>To know about new versions, Walka asks GitHub at every start and then once a day; nothing about you goes with the question. <em>Settings → Updates</em> switches it off.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#updates">Updates</a>.</p>
				</Question>
			</div>
		</section>

		<section id="treadmills" class="group">
			<h2>Treadmills</h2>
			<div class="questions">
				<Question id="which-treadmills" q="Which treadmills work?">
					<p>Walka reads Bluetooth FTMS, the standard that fitness apps use to show a treadmill&#39;s speed and distance. It is built around the UREVO Strol 2E - verified by a Walka user on a real pad, with Windows 11 - and made to read any treadmill that reports its data over standard Bluetooth FTMS. It also reads older KingSmith WalkingPads, PitPat (SupeRun, DeerRun) and FitShow pads in their makers&#39; own protocols, and Running Speed and Cadence foot pods.</p>
					<p>It finds UREVO pads, WELLFIT treadmills and those makers&#39; pads by name, and any other FTMS treadmill by what it advertises, after a 15-second scan - or you pick it yourself on the dashboard, under <em>Treadmill → Scan</em>, where <em>Show all Bluetooth devices</em> lists everything in range. Apart from the Strol 2E, none of these has been tried with Walka on the real machine yet.</p>
					<p class="further">The table: <a href="{resolve('downloads/')}#which-treadmills-work">Which treadmills work</a>; what is known and where it comes from: <a href={LINKS.hardware}>the hardware notes</a>.</p>
				</Question>
				<Question id="apps-can-control" q="Does my treadmill have to be one that apps can control?">
					<p>No. The treadmill does not have to be one that apps can control: Walka controls nothing. It has to show its numbers to apps over Bluetooth FTMS. A treadmill that apps can watch and not drive is all Walka needs.</p>
					<p class="further">More: <a href="{resolve('downloads/')}#which-treadmills-work">Which treadmills work</a>.</p>
				</Question>
				<Question id="not-listed" q="Mine is not listed: will it work?">
					<p>It depends on the treadmill. If an app other than the maker&#39;s own can <em>show the speed</em> of your treadmill, Walka very likely can too.</p>
					<p>To see what yours offers, press <strong>Check my treadmill</strong> on the dashboard (<em>Live → Treadmill</em>) with the treadmill on, and work it with its remote while it listens. The check sends the treadmill nothing at all, and saves a small report and a recording of what the treadmill sent. Fill in <a href={LINKS.myTreadmill}>&quot;My treadmill&quot;</a> on GitHub with both files and the treadmill&#39;s make and model, and it can be added. The report is made to be posted in public.</p>
					<p>Not in the list when you scan? <em>Treadmill → Scan → Show all Bluetooth devices</em> lists everything in range; <em>Check</em> next to a device looks at what it offers, writes nothing to it, and connects to it as your treadmill if it sends something Walka can read.</p>
					<p class="further">More: <a href="{resolve('downloads/')}#probe">Is yours not listed, or not behaving?</a></p>
				</Question>
				<Question id="will-not-work" q="What will not work?">
					<p>Treadmills that only talk to their maker&#39;s app in a private language Walka does not read (many NordicTrack / iFIT machines), and bikes or rowers - Walka only reads treadmills. The older KingSmith WalkingPads have a private language too, but Walka reads that one (untried on a real pad).</p>
					<p class="further">More: <a href="{resolve('downloads/')}#what-will-not-work">What will not work</a>.</p>
				</Question>
				<Question id="phone-app" q="Can I use the treadmill's own phone app at the same time?">
					<p>Not with most treadmills: they talk to one app at a time. While Walka is connected, the maker&#39;s phone app cannot be - and the other way round.</p>
					<p>So close the treadmill&#39;s own app before you start Walka. To use the app again, press <em>Disconnect</em> on the dashboard (or close Walka) first: that lets go of the treadmill, and leaves the belt as it is.</p>
					<p class="further">More: <a href="{resolve('downloads/')}#things-to-know">Things to know</a>.</p>
				</Question>
				<Question id="how-fast" q="Does Walka set or limit the speed?">
					<p>No. The speed is yours: Walka sets none and limits none. How fast you walk is between you and the treadmill, and you set it there, with the treadmill&#39;s own remote and buttons.</p>
					<p>Start slow. Studies of treadmill desks find people settle at 1-2 mph, that typing is barely affected there, and that mouse work suffers most.</p>
					<p class="further">More: <a href="{resolve('downloads/')}#things-to-know">Things to know</a>.</p>
				</Question>
				<Question id="incline" q="Does it change the incline?">
					<p>No. Walka does not touch the incline, any more than the speed: set it on the treadmill.</p>
					<p class="further">More: <a href="{resolve('downloads/')}#things-to-know">Things to know</a>.</p>
				</Question>
			</div>
		</section>

		<section id="in-the-game" class="group">
			<h2>In the game</h2>
			<div class="questions">
				<Question id="is-this-allowed" q="Is this allowed by Blizzard?">
					<p>Honestly: it is not approved by Blizzard, and you use it at your own risk. The addon uses only the public addon API, and the companion never sends input to the game, never automates anything in the game, never reads the game&#39;s memory and does not look at the screen. Blizzard&#39;s enforcement statements target automation, input broadcasting, client modification and tools that get around addon restrictions for an advantage; Walka is none of those.</p>
					<p>But Blizzard&#39;s EULA is written broadly (it prohibits unauthorised software that &quot;reads&quot; information from the game), Blizzard does not pre-approve third-party tools, and no statement says that an app reading its own addon&#39;s saved file, as Walka&#39;s does, is fine. Many addons have companion apps that read their saved files; that is not the same as permission. The long version is Walka&#39;s own <a href={LINKS.isThisAllowed}>Is this allowed?</a>, and the <a href={LINKS.disclaimer}>disclaimer</a> names action taken against a game account among the things its authors are not liable for.</p>
				</Question>
				<Question id="input" q="Does Walka press keys, move the mouse or read the game's memory?">
					<p>No. Walka never sends input to the game - no key presses, no mouse input, no memory reading - and it does not look at the screen. An addon cannot use Bluetooth, files or the network, so it keeps its walking sessions in its saved variables, which the game writes to a file when you log out or type <code class="cmd">/reload</code>, and the companion reads that file.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#signal">How a walk finds its character</a>.</p>
				</Question>
				<Question id="what-it-looks-at" q="What exactly does it read of the game?">
					<p>Not the screen: Walka takes no screenshots. It reads two files the game writes for the addon, and only these - the addon&#39;s saved file, <code class="cmd">WTF\<wbr />Account\<wbr />...\<wbr />SavedVariables\<wbr />Walka.lua</code>, and each character&#39;s own <code>Walka.lua</code> further down, for the road on the Share picture. It never writes to them.</p>
					<p>What it takes from them: the walking sessions the addon marked (when each began and ended, the character&#39;s name and realm), and each character&#39;s journey and road. Not whether your character fought, died or rested. The realm is used only to tell characters apart, and is never shown, sent or logged. In the game&#39;s folder Walka writes only into its own addon folder.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#what-walka-looks-at">What Walka reads, exactly</a>.</p>
				</Question>
				<Question id="start-session" q="Do I have to start anything in the game?">
					<p>No. Log in with the addon on, and a walking session starts by itself for the character you are playing - a chat line says so. It counts nothing on its own: it only says whose walks are walked now. What counts is what the treadmill measured while it ran.</p>
					<p>When you log out or type <code class="cmd">/reload</code>, the game saves the session, and Walka files the walk under your character. <code class="cmd">/walka auto off</code> switches the automatic session off, if you would rather start one yourself with <code class="cmd">/walka start</code>.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#using-it">Using it</a>.</p>
				</Question>
				<Question id="in-game-window" q="Where are Walka's numbers while I play?">
					<p>On the dashboard, and - if you switch it on under <em>Settings → Floating window</em> - in a small Walka panel that stays on top of the game: the belt&#39;s speed, this walk&#39;s steps, calories, distance and time as the treadmill measures them, and your day&#39;s steps against a goal. Clicking it does not take the keyboard from the game. It shows over the game in <em>Windowed</em> or <em>Windowed (Fullscreen)</em> mode.</p>
					<p>The addon itself has no windows any more (since version 0.9), and since 0.11 it draws nothing on the screen at all.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#floating-window">The floating window</a>.</p>
				</Question>
				<Question id="your-pace" q={'What is "Your pace"?'}>
					<p>The speed you tell the addon your treadmill is set to (<code class="cmd">/walka pace 1.5</code>), for a session you start yourself after switching the automatic one off. The addon counts its own estimate of such a walk with it, for your character&#39;s journey numbers, until the measured numbers arrive at the next login or <code class="cmd">/reload</code>.</p>
					<p>It changes nothing at the treadmill, and nothing on the dashboard, which always shows what the treadmill measured.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#your-pace">Your pace</a>.</p>
				</Question>
				<Question id="pause-stop" q="How do I pause or stop the session, and what does that do?">
					<p>Click <em>Walka</em> in the game&#39;s AddOns menu, by the minimap, to pause the session, and again to carry on; right-click it to stop it until the next login. The commands <code class="cmd">/walka pause</code>, <code class="cmd">/walka resume</code> and <code class="cmd">/walka stop</code> do the same. They pause and end the <em>session</em> - the addon&#39;s count - and nothing else. The belt does not react to any of them: it runs at the speed you set until you stop it at the treadmill.</p>
					<p>The companion goes by the belt, not by those buttons. A walk is counted while the belt moves, and not while it stands still - with the session paused in the game, it is recorded all the same.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#pause">Pause, stop and going AFK</a>.</p>
				</Question>
				<Question id="afk" q="What happens when I go AFK?">
					<p>Going AFK pauses the session automatically, and it carries on when your character next moves. That is the addon&#39;s count, and nothing else: the belt is not touched by it.</p>
					<p>Either way, do not leave the belt running when you walk away: stop it yourself, at the treadmill.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#pause">Pause, stop and going AFK</a>.</p>
				</Question>
				<Question id="combat" q="What happens in combat?">
					<p>The game hides your character&#39;s exact speed from addons during combat, and Walka does not work around that. While the speed is hidden the addon estimates: moving or not, at your last known run speed. <code class="cmd">/walka status</code> says when this is happening.</p>
					<p>That only matters for the road and the journey&#39;s &quot;character steps&quot; - your own walk is counted from the treadmill, not from the character. The addon does not tell the companion whether your character is fighting: it does not need to know.</p>
					<p>For you, not for Walka: do the first sessions out of combat, somewhere quiet. Mouse work suffers most on a treadmill desk, so expect your aim to be worse than seated.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#in-combat">In combat</a>.</p>
				</Question>
			</div>
		</section>

		<section id="safety" class="group">
			<h2>Safety</h2>

			<!-- The one answer that is never folded away. -->
			<div class="listens" id="walka-only-listens">
				<Frame pad="clamp(1.1rem, 4.5vw, 2rem)">
					<h3>
						<span class="sign"><Icon name="info" size={26} /></span>
						Can Walka start or stop my belt?
					</h3>
					<div class="prose">
						<p><strong>No.</strong> Walka only listens to your treadmill. It cannot start, stop or change the speed of the belt: you set the speed on the treadmill itself. Not from the game, not from the dashboard, not when something goes wrong. (Older WalkingPads and FitShow pads report only when asked: Walka sends them one fixed &quot;report your numbers&quot; question once a second, and nothing else.)</p>
						<ul>
							<li><strong>You start the belt</strong> with the treadmill&#39;s remote or buttons, and <strong>you stop it</strong> the same way - or with its safety key. Keep the remote where your hand finds it without looking.</li>
							<li><strong>Closing Walka, or pressing <em>Disconnect</em>,</strong> ends the recording and lets go of the treadmill. The belt goes on doing what it was doing.</li>
							<li><strong>When you step off, stop the belt.</strong> Nothing else will.</li>
						</ul>
						<p class="further">More: <a href="{resolve('safety/')}#only-listens">Walka only listens</a>.</p>
					</div>
				</Frame>
			</div>

			<div class="questions">
				<Question id="why-it-changed" q="Walka used to move the belt. Why did that change?">
					<p>Earlier versions did move the belt: the program started it, changed its speed and stopped it. That has been taken out, not switched off. A motorised belt under someone who is looking at a game was not worth the risk of a program getting it wrong.</p>
					<p>Since version 0.7.0 Walka only listens to the treadmill. The code that sent commands to a treadmill has been deleted, and there is no setting that brings it back. The earlier versions have been withdrawn: do not use one.</p>
					<p class="further">More: <a href="{resolve('safety/')}#made-sure">How that is made sure of</a>.</p>
				</Question>
				<Question id="older-version" q="I have an older version: what should I do?">
					<p>Replace it. A version older than 0.7.0 could move the belt, and those downloads have been removed. <a href={resolve('downloads/')}>Download the current one</a> and delete the old <code>Walka.exe</code>. The addon is updated with <em>Install</em> on the dashboard.</p>
					<p>Your walks and settings are kept. The settings that were about moving the belt are simply no longer read.</p>
					<p class="further">The current one is an early version too, and you use it at your own risk: read the <a href={LINKS.disclaimer}>disclaimer</a> before you download.</p>
				</Question>
				<Question id="at-your-own-risk" q="Is it safe to walk while I play?">
					<p>That is for you to decide, and you do it at your own risk. You are walking on a motorised belt while you look at a game: your eyes are on the game, not on your feet. Walka is not a safety device. It cannot move the belt, and it cannot stop one either.</p>
					<p>Start slow, keep the treadmill&#39;s remote within reach, stop the belt when you step off, and keep children and pets away from it. Walking at a desk while you play is for adults. Do not do it when you are tired or have been drinking.</p>
					<p class="further">More: <a href="{resolve('safety/')}#at-your-own-risk">At your own risk</a>; the whole of it is the <a href={LINKS.disclaimer}>disclaimer</a>.</p>
				</Question>
				<Question id="lost-signal" q="What if the game freezes or crashes?">
					<p>Nothing happens to the belt. Nothing the game saves reaches the treadmill: the belt runs at the speed you set until you stop it at the treadmill.</p>
					<p>Your walk is recorded all the same, from the treadmill. The game saves the addon&#39;s file at a logout, a <code class="cmd">/reload</code> or a disconnect - not when it crashes - so the session since its last save is lost, and the walk stays under <em>No game session</em>.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#signal">How a walk finds its character</a>.</p>
				</Question>
				<Question id="crash" q="What happens to the belt if Walka is closed, or crashes?">
					<p>Nothing. Closing Walka, or pressing <em>Disconnect</em>, ends the recording and lets go of the treadmill. The belt goes on doing what it was doing. A crash changes nothing about that: Walka does not stop the belt when something goes wrong, because it cannot. Stop it yourself, at the treadmill.</p>
					<p>Your walk is saved when Walka is closed. A walk in progress is also saved every half minute, so after a crash or a forced quit it is picked up from its last half-minute checkpoint at the next start.</p>
				</Question>
				<Question id="not-a-safety-device" q="Is Walka a safety device?">
					<p>No. Walka is not a safety device, and it cannot stop a belt: the treadmill&#39;s own stop button, remote and safety key are what does. Keep them within reach.</p>
					<p>It is not a medical device either, and nothing in it is medical advice. Its calories, steps and heart rate are estimates, for interest only.</p>
					<p class="further">More: <a href="{resolve('safety/')}#is-and-is-not">What Walka is, and is not</a> and the <a href={LINKS.disclaimer}>disclaimer</a>.</p>
				</Question>
				<Question id="doctor" q="Should I ask a doctor first?">
					<p>Ask a doctor first if you have a heart condition, high blood pressure, trouble with balance or dizziness, an injury, if you are pregnant, if you take medicine that affects your balance or your heart rate, if you have not exercised for a long time - or if you are in any doubt.</p>
					<p>Stop at once if you feel dizzy, faint, short of breath, have pain in your chest, or anything hurts: stop the belt at the treadmill and step off. Walka is not a medical device, and nothing in it is medical advice.</p>
					<p class="further">More: <a href="{resolve('safety/')}#before-you-use-it">Before you walk</a>; the whole of it is the <a href={LINKS.disclaimer}>disclaimer</a>.</p>
				</Question>
			</div>
		</section>

		<section id="your-data" class="group">
			<h2>Your data</h2>
			<div class="questions">
				<Question id="uploads" q="Does Walka upload anything?">
					<p>None of your data, unless you switch it on. Since version 0.8.0, Walka can send your walks to your Walka account on walka.dev - but only if you sign in to that account in Walka and switch sending on yourself, after one question. If you never sign in, Walka sends nothing of yours. (It does ask GitHub, at every start and once a day, whether a new version is out - naming only itself and its version. <em>Settings → Updates</em> switches that off.)</p>
					<p>With sending on, sixteen things of each walk go: a random number for the walk, that it came from Walka, its name on your computer (its local start time), when it started and ended, the day, how far your clock was from world time, how long the belt moved, distance, steps and calories (estimates), the calories on top of sitting, whether it had been filed under a walking session in the game, and how the steps, distance and calories were come by. Never the speed and heart-rate samples, the heart rate, the top speed, the treadmill&#39;s name, your character, or your weight, height, age and sex. A made-up walk, from the demo, is never sent.</p>
					<p>Everything else stays on your computer: Walka takes no pictures of your screen, the Share picture is drawn on your computer, and the road your character travels never leaves your PC. Posting a picture or importing a walk somewhere else is something you do yourself, by hand.</p>
					<p class="further">More: <a href="{resolve('privacy/')}#sending">Sending your walks</a> and <a href="{resolve('privacy/')}#what-leaves">what leaves your computer</a>.</p>
				</Question>
				<Question id="what-it-keeps" q="What does it keep, and where?">
					<p>Walka keeps your settings (with the weight and height you entered), your walks (with heart rate, if you use a sensor) and the journey numbers of your characters (with each character&#39;s name, without the realm), in a folder of its own: <code class="cmd">%APPDATA%\Walka</code> on Windows, <code>~/Library/<wbr />Application Support/<wbr />Walka</code> on a Mac. It also keeps <code>walka.log</code> there: what Walka connected to and what went wrong. It can hold your treadmill&#39;s name and Bluetooth address, and it stays on your computer unless you send it to somebody. Once you have signed in to your Walka account in Walka, <code>walka-account.json</code> is there too - which account is signed in, with its e-mail address (until you sign out), whether sending is on, and what became of each walk - and the sign-in itself is kept in Windows&#39; Credential Manager or your Mac&#39;s keychain, never in a file.</p>
					<p>In the game&#39;s folder it writes only into Walka&#39;s own addon folder - the addon, and <code>CompanionData.lua</code>, the file from which the game loads what the treadmill measured (your walks, with your body profile and the treadmill&#39;s name). What the addon itself records, the road included, is saved by the game with your other addon settings.</p>
					<p>Walks shorter than 20 seconds are not kept, and a walk can be deleted on the dashboard&#39;s <em>History</em> page.</p>
					<p class="further">More: <a href="{resolve('privacy/')}#what-it-keeps">Privacy</a>.</p>
				</Question>
				<Question id="dashboard-network" q="Can other devices on my network open the dashboard?">
					<p>No. The dashboard is only reachable from the computer Walka runs on, at <code>127.0.0.1:8787</code>. It shows your walks, weight and height and has no password, so it is not offered to other devices on your network. (Heart rate over the local network, if you switch it on, is a listener of its own, on another port, that takes a heart rate behind a pairing code and nothing else.) A way round that would be a security problem: see <a href={LINKS.security}>Reporting a security or safety problem</a>.</p>
				</Question>
				<Question id="website" q="Does this website track me?">
					{#if COUNTED}
						<p>Not you as a person, but it counts page views. Cloudflare Web Analytics puts a small script into every page, and it reports each view - the page, the page you came from, your browser&#39;s details and how fast the page loaded - with your IP address, as anything sent over the internet has. It uses no cookies and keeps nothing in your browser, and Cloudflare says it does not fingerprint visitors or follow them from site to site. The site&#39;s maker sees totals (views by page, country, browser, device), not who you are.</p>
						{#if ACCOUNTS.on}
							<p>Apart from that, this website has no cookies, no advertising and no trackers, and everything a page needs is served by the site itself. It keeps data about you only if you make <a href="#your-account">an account</a>, and then only what you put into it.</p>
						{:else}
							<p>Apart from that, this website has no accounts, no forms, no cookies, no advertising and no trackers, and everything a page needs is served by the site itself.</p>
						{/if}
						<p>GitHub hosts it, and every page passes through Cloudflare on its way to you; like any web host, both receive your IP address and browser details when a page is fetched, and may keep logs. Besides the count of page views, the maker sees Google&#39;s own count of how often the site is shown and clicked in Google&#39;s search results. The downloads page also asks GitHub which Walka version is the latest. Your choice of light or dark, if you use the switch, is kept in your own browser, and it is never sent anywhere.</p>
					{:else}
						{#if ACCOUNTS.on}
							<p>No. This website has no cookies, no analytics, no advertising and no trackers, and everything a page needs is served by the site itself. It keeps data about you only if you make <a href="#your-account">an account</a>, and then only what you put into it.</p>
						{:else}
							<p>No. This website has no accounts, no forms, no cookies, no analytics, no advertising and no trackers, and everything a page needs is served by the site itself.</p>
						{/if}
						<p>GitHub hosts it and, like any web host, receives your IP address and browser details when a page is fetched, and may keep logs; the site&#39;s maker cannot see those logs and gets no visitor statistics. The downloads page also asks GitHub which Walka version is the latest. Your choice of light or dark, if you use the switch, is kept in your own browser, and it is never sent anywhere.</p>
					{/if}
					<p class="further">The whole of it: <a href="{resolve('privacy/')}#this-website">Privacy</a>.</p>
				</Question>
				{#if !ACCOUNTS.on}
					<Question id="accounts" q="Will there be accounts?">
						<p>They are planned, and not open yet on this copy of the site: later it is to offer accounts, for sharing your walking progress with others and for keeping track of food. Walka sends walks only to a Walka account on walka.dev, and only if you switch that on.</p>
						<p>Sharing will be opt-in, a profile will be private until its owner makes it public, and you will be able to export and delete your account and your data yourself. The <a href="{resolve('privacy/')}#planned">privacy page</a> and the <a href="{resolve('terms/')}#accounts">terms</a> will be updated before any of it is switched on.</p>
					</Question>
				{/if}
			</div>
		</section>

		{#if ACCOUNTS.on}
			<section id="your-account" class="group">
				<h2>Accounts</h2>
				<div class="questions">
					<Question id="need-an-account" q="Do I need an account?">
						<p>No. Walka works in full without one and, if you never sign in, sends nothing; every other page of this site is free to read. An account is only for the two things that need one: sharing your walking progress, and the food diary.</p>
						<p class="further">More: <a href="{resolve('privacy/')}#your-account">Your account, if you make one</a>.</p>
					</Question>
					<Question id="account-for" q="What is an account for?">
						<p>For a page of your own that shows how long and how far you have walked, to the people you give its address to; and for a food diary next to your walks. Both are opt-in: your account is private until you switch your page to public, and the food diary keeps nothing until you agree to that.</p>
						<p class="further">It starts on <a href={resolve('account/')}>the account page</a>.</p>
					</Question>
					<Question id="sign-in" q="How do I sign in, and why is there no password?">
						<p>
							{#if byEmail}On <a href={resolve('account/')}>the account page</a>, type your e-mail address: a six-digit code is sent to it, and you type the code in.{:else}On <a href={resolve('account/')}>the account page</a>, choose {oneOf(otherSites)}: you go to that site, say yes there, and come back signed in.{/if}
							{#if byEmail && otherSites.length}Or choose {oneOf(otherSites)}: you go to that site, say yes there, and come back signed in.{/if}
							New here? Signing in makes your account.
						</p>
						<p>A password would be one more secret to make up, to remember and to keep safe - for you and for this site. So there is none: nobody signs in with one here, and none is kept.</p>
						<p class="further">What signing in keeps: <a href="{resolve('privacy/')}#signing-in">Signing in</a>.</p>
					</Question>
					<Question id="add-walks" q="How do my walks get into it?">
						<p>In two ways. <strong>Walka sends them,</strong> if you want: in Walka, <em>Settings → Walka account</em>, sign in, then <em>Send my walks to my Walka account...</em>. It asks one question first - which account, what goes, how many walks, all of them or only walks from now on - and from then on sends each walk when it is saved, and at each start. Every walk recorded on that computer goes, whoever walked. <em>Stop sending</em> or <em>Sign out</em> in Walka ends it; neither deletes anything here. <em>Sign out</em> on this website does not sign Walka out.</p>
						<p><strong>Or you add them yourself,</strong> on your account&#39;s <a href={resolve('account/walks/')}>Walks page</a>, from Walka&#39;s own files. Walka keeps every finished walk as a file in the <code>sessions</code> folder inside its own folder: <code class="cmd">%APPDATA%\Walka</code> on Windows, <code>~/Library/<wbr />Application Support/<wbr />Walka</code> on a Mac. A TCX file downloaded from the dashboard works too.</p>
						<p class="further">Which numbers of a walk are kept, and what stays on your computer: <a href="{resolve('privacy/')}#account-keeps">What is kept</a>.</p>
					</Question>
					<Question id="signed-in-where" q="Where am I signed in, and how do I sign Walka out from here?">
						<p>Your <a href={resolve('account/')}>account page</a> lists every browser and every computer where Walka is signed in to your account - when each signed in, when it was last renewed, and the IP address. You can sign out one of them, every other one, or all of them. A Walka signed out there stops sending when it next renews its sign-in, within the hour, and says that it is no longer signed in. Nothing on that computer is deleted.</p>
						<p>That is the way to deal with a computer that is lost, sold or shared. <em>Sign out</em> alone signs out the browser you press it in.</p>
					</Question>
					<Question id="my-stats" q="What can I see of my own walking?">
						<p>Everything your account holds. <a href={resolve('account/stats/')}>Your stats</a> add it up: totals for today, this week, this month and all time; charts of time, distance, steps and calories by day, week and month; records and streaks; when and on which days you usually walk, your average speed and steps a minute, and walks in a game session against walks without. On <a href={resolve('account/walks/')}>your walks</a>, each walk shows all its numbers and whether each was measured or estimated. Calories are always estimates.</p>
						<p>It is worked out in your own browser and shown to you alone: nothing of it is on your public page. Your walks can be downloaded as a spreadsheet, and deleted several at once or all together.</p>
					</Question>
					<Question id="who-sees-my-page" q="Who can see my page?">
						<p>Nobody, until you switch it to public. Then anyone who knows or guesses its name can see the name you show, and in all: how many walks, how long and how far. The last twelve weeks day by day, your steps and your single walks are each a switch of their own, off at first.</p>
						<p>Calories, your numbers and your food are never on your page, whatever is switched on. Switch the page off and it is gone at once.</p>
						<p class="further">More: <a href="{resolve('privacy/')}#public-page">Your public page</a>.</p>
					</Question>
					<Question id="food-diary" q="What does the food diary do, and what are its numbers worth?">
						<p>You enter what you eat, and <a href={resolve('food/')}>the food diary</a> shows calories eaten against calories burned - your walks plus an estimate of what your body burns at rest - and how much is left to walk off toward a goal you set yourself. On a phone it can be put on the home screen as an app of its own.</p>
						<p>Every one of those figures is an estimate, for interest only, and not medical advice. The food diary is not a diet plan, and it says nothing about what anyone should eat.</p>
						<p class="further">More: <a href="{resolve('terms/')}#estimates">Estimates, not advice</a>.</p>
					</Question>
					<Question id="adding-food" q="How do I add food quickly? Can it read a barcode or a photo?">
						<p>Press "+" beside a meal, or the round "+" at the foot, and start typing: your own foods and common foods appear as you type, without a connection; <em>Search</em> also asks Open Food Facts and USDA. Foods you have had before are listed first, with a "+" that writes them down again at once, with the amount of last time. An empty meal offers "the same as yesterday", and a meal of another day "copy to today".</p>
						<p><strong>Scan</strong> reads a barcode with the camera, on any phone, and looks it up in Open Food Facts and then in USDA's branded foods. <strong>Label</strong> reads the calories off a photo of the nutrition table, for you to check. <strong>Dish</strong> (experimental) suggests from a photo what the dish is - it knows about 100 dishes - and searches for it; it cannot see how much is on the plate. All three happen on your phone, and no picture is sent anywhere.</p>
						<p class="further">More: <a href="{resolve('privacy/')}#camera">The camera, and photos of food</a>.</p>
					</Question>
					<Question id="take-out-delete" q="How do I take my data out, or delete my account?">
						<p>Both are on <a href={resolve('account/')}>your account page</a>, under <em>Your data</em>. <em>Save everything as a file</em> gives you one file with everything your account holds. <em>Delete my account...</em> deletes the account and everything in it, at once, and cannot be undone. The walks on your own computer, in Walka, are not touched.</p>
						<p class="further">What is in the file, and the little that stays after deleting: <a href="{resolve('privacy/')}#take-out-delete">Taking it out, and deleting it</a>.</p>
					</Question>
					<Question id="account-free" q="Is an account free?">
						<p>Yes. An account is free, like Walka: nothing to buy, and no advertising. It runs on services that are free as well, so it comes with no promise that it stays. Accounts may be unavailable for a while, and may end one day - with notice, and time to take your data out.</p>
						<p class="further">More: <a href="{resolve('terms/')}#free-and-may-end">Free, and with no promise that it stays</a>.</p>
					</Question>
				</div>
			</section>
		{/if}

		<section id="numbers" class="group">
			<h2>The numbers</h2>
			<div class="questions">
				<Question id="no-game-session" q={'What is "No game session" in the history?'}>
					<p>A walk that is not filed under a session in the game - or not yet. A walk is recorded whenever the belt moves, with a game or without. Once the game has saved its file, at a logout or <code class="cmd">/reload</code>, a walk that overlaps a session in it is filed under that session, and so under your character.</p>
					<p>With no session - another game, no game at all - it is recorded all the same, as a walk of its own: <em>No game session</em> in the dashboard&#39;s history, and in your totals.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#no-game">Other games, or no game</a>.</p>
				</Question>
				<Question id="calories" q="How are calories worked out, and how accurate are they?">
					<p>Calories come from belt speed and your weight, using an equation validated at slow desk-walking speeds (the usual treadmill formula reads 11-35% low there). Expect roughly ±10% for an individual. The dashboard also shows how much of it is <em>on top of</em> what sitting would have burned. It is always an estimate, for interest only: do not use it to decide anything about your health, your diet, your medication or your training.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#calories-and-steps">Calories and steps</a>.</p>
				</Question>
				<Question id="steps" q="How are steps counted?">
					<p>Steps are the treadmill&#39;s own count if it reports one; otherwise they are estimated from belt speed and your height. People differ by 6-20% at slow speeds, so there is a <em>step calibration</em> setting: count your steps for a minute, divide by what Walka counted.</p>
					<p>The dashboard and the floating window always show what the treadmill measured. Numbers marked <code>~</code> on the Share picture are partly the addon&#39;s estimate, until the game has loaded what the treadmill measured at a login or <code class="cmd">/reload</code>.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#calories-and-steps">Calories and steps</a>.</p>
				</Question>
				<Question id="watch" q="Why does my watch not count these steps?">
					<p>With your hands on the keyboard your arm does not swing, so a wrist watch will not count these steps. Walka&#39;s count is the record.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#calories-and-steps">Calories and steps</a>.</p>
				</Question>
				<Question id="heart-rate" q="Can I use a heart-rate sensor?">
					<p>Yes, if you want to. Any standard Bluetooth heart-rate sensor works: a chest strap, an arm band, or a watch with broadcasting switched on - dashboard → <em>Settings → Heart-rate sensor → Scan for sensors</em>, which shows each sensor&#39;s heart rate right now so you can tell which is yours. The dashboard says how to switch broadcasting on for Garmin, Polar, Pixel Watch, Fitbit, COROS, Suunto, Amazfit and Wahoo; an Apple Watch or Galaxy Watch needs a watch app that adds it. A watch app that sends heart rate to a web address can use <em>heart rate over the local network</em>, off until you switch it on.</p>
					<p>Heart rate is shown live and stored with each walk; it only drives the calorie figure when you have entered age and sex <em>and</em> your heart rate is in real exercise territory (above 60% of the maximum for your age, for a minute). Like the other numbers it is an estimate, for interest only.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#heart-rate">Heart rate</a>.</p>
				</Question>
				<Question id="garmin-strava" q="Can I send walks to Garmin Connect or Strava?">
					<p>Not automatically: Walka sends walks only to your Walka account on walka.dev, and only if you switch that on. Each walk can be downloaded as a <strong>TCX</strong> file (dashboard → <em>History</em> → a walk → <em>TCX</em>) and imported by hand: on connect.garmin.com, <em>Activities</em> → <em>Import</em>.</p>
					<p>Imported walks show time, distance, calories and heart rate; Garmin does not add their steps to your daily step total. The dashboard&#39;s <em>Download TCX</em> button says the file imports into Garmin Connect, Strava and most fitness sites; Walka&#39;s docs spell out the steps for Garmin only.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#tcx">Garmin Connect, Strava and others</a>.</p>
				</Question>
			</div>
		</section>

		<section id="sharing" class="group sharing">
			<div class="beside">
				<h2>Sharing</h2>
				<div class="questions">
					<Question id="share-picture" q="What is the Share picture?">
						<p>Walka keeps a record for every character you play: the level it has reached, its time played and how far it has travelled on foot - and next to that the real walking <em>you</em> did while playing it.</p>
						<p>The dashboard&#39;s <strong>Share</strong> page turns it into a picture you can post, in a theme (Sapphire, Ember, Wildwood, Frost or Parchment) and a size of your choice. Then <strong>Download PNG</strong> - or <strong>Copy image</strong> and paste it straight into a post or a chat.</p>
						<p class="further">More: <a href="{resolve('how-it-works/')}#share">Your journey, and a picture to share</a>.</p>
					</Question>
					<Question id="on-the-picture" q="What is on it, and what is left off unless I tick it?">
						<p>You tick what should be on it: your real-world steps with the distance you walked, the road your character has travelled, the character&#39;s level, its time played, its steps and the calories. Your character&#39;s name, and the small line with your weight and average pace, are <strong>off</strong> until you tick them. The realm is never shown, kept or sent.</p>
						<p>The road is a line on a simplified map with the names of the continents (or of another land your road is on, such as Zephras Isle) - no zones, no place names, no coordinates - and the downloaded file is named after the date, never after the character.</p>
						<p class="further">More: <a href="{resolve('how-it-works/')}#on-the-picture">What is on it</a>.</p>
					</Question>
					<Question id="posted" q="Is anything posted for me?">
						<p>No. The picture is drawn on your computer, from numbers that are already on it. The picture is not uploaded and nothing is posted for you: you choose where it goes.</p>
						<p class="further">More: <a href="{resolve('how-it-works/')}#private-by-default">Private by default</a>.</p>
					</Question>
					<Question id="artwork" q="Does the picture use the game's artwork?">
						<p>No. The design is Walka&#39;s own and is drawn by the page itself: no game artwork, logos or fonts are used. The continents behind the road are not the game&#39;s map but a low-poly drawing of Walka&#39;s own. How their outlines were made is in the <a href={LINKS.thirdParty}>third-party notices</a>.</p>
					</Question>
				</div>
				<figure class="figure share-picture">
					<div class="only-dark">
						<Picture
							name="share-sapphire"
							sizes="min(22rem, calc(100vw - 2.5rem))"
							alt="A Share picture in the Sapphire theme: real-world steps and miles walked, the character's level, time played, and the road it travelled on a map of the world"
						/>
					</div>
					<div class="only-light">
						<Picture
							name="share-parchment"
							sizes="min(22rem, calc(100vw - 2.5rem))"
							alt="A Share picture in the Parchment theme: real-world steps and miles walked, the character's level, time played, and the road it travelled on a map of the world"
						/>
					</div>
					<figcaption>
						A Share picture in the <span class="only-dark">Sapphire</span><span class="only-light">Parchment</span> theme,
						made with the demo character.
					</figcaption>
				</figure>
			</div>
		</section>

		<section id="troubleshooting" class="group">
			<h2>When something is wrong</h2>
			<div class="questions">
				<Question id="belt-does-not-start" q="Why does the belt not start, stop or change speed from Walka?">
					<p>It is not meant to: Walka only listens. Use the treadmill&#39;s remote or buttons.</p>
					<p class="further">More: <a href="#walka-only-listens">Can Walka start or stop my belt?</a></p>
				</Question>
				<Question id="treadmill-not-found" q="Why does Walka not find my treadmill?">
					<p>Is it on? Close the treadmill&#39;s own phone app (force-quit it), and remove the treadmill from Windows <em>Bluetooth &amp; devices</em> if you paired it there. On a Mac, check that <strong>Walka</strong> is switched on under <em>System Settings → Privacy &amp; Security → Bluetooth</em>, then close Walka and open it again.</p>
					<p>Give it the whole scan (15 seconds), or press <em>Scan</em> on the dashboard and pick it - <em>Show all Bluetooth devices</em> lists everything in range, and <em>Check</em> says what a device offers. A USB Bluetooth 5 adapter helps with weak built-in radios.</p>
				</Question>
				<Question id="no-speed-shown" q="It connects, but shows no speed while the belt moves. Why?">
					<p>The treadmill may not send standard treadmill data. Press <strong>Check my treadmill</strong> on the dashboard and fill in <a href={LINKS.myTreadmill}>&quot;My treadmill&quot;</a> with the report and the recording it saves.</p>
					<p class="further">More: <a href="#not-listed">Mine is not listed: will it work?</a></p>
				</Question>
				<Question id="not-my-character" q={'Why does a walk say "No game session" instead of my character?'}>
					<p>Walka hears from the game only when the game saves its file: log out or type <code class="cmd">/reload</code>, and give it a few seconds. Then run <code class="cmd">Walka.exe game</code> (<code class="cmd">Walka game</code> on a Mac): it says whether the game&#39;s file was found, when the game last wrote it, and the newest walking session in it. Your walk is recorded all the same - it is only not filed under a character yet.</p>
					<p>A walk is filed under a session when they overlap for at least half of the shorter of the two, so a walk done mostly before the session began, or after it was stopped, is not. If the game crashed, the session since its last save is lost.</p>
					<p class="further">More: <a href="#no-game-session">What is &quot;No game session&quot; in the history?</a></p>
				</Question>
				<Question id="pad-off-and-on" q="Walks stopped being recorded after I switched the pad off and on.">
					<p>Walka connects again by itself when it hears the pad come back on after at least 20 seconds of silence, or when you press <em>Connect</em> on the dashboard. While the pad is off or asleep, Walka only listens for it and never tries to connect, which is what could wake a pad. If none of that happens, run <strong>Check my treadmill</strong> and post the report.</p>
				</Question>
				<Question id="floating-not-on-top" q="The floating window is not on top of the game.">
					<p>Run the game in <em>Windowed</em> or <em>Windowed (Fullscreen)</em> mode: nothing can be drawn over a game in exclusive fullscreen. The floating window also needs Walka&#39;s own window: started with <code class="cmd">--browser</code> or <code class="cmd">--no-window</code>, Walka has none.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#floating-window">The floating window</a>.</p>
				</Question>
				<Question id="opens-in-browser" q={'Why does Walka open in my web browser, with a small box that says "Walka is running"?'}>
					<p>That Windows has no <em>Microsoft Edge WebView2</em>, which Walka&#39;s own window is drawn with. Walka works the same in the browser; the box is how you close it. To get the window, install the <em>WebView2 Runtime</em> from Microsoft.</p>
					<p class="further">More: <a href="{resolve('how-it-works/')}#walkas-window">Walka&#39;s window</a>.</p>
				</Question>
				<Question id="nothing-happens" q="I open Walka and nothing happens. What now?">
					<p>Is it open already? Look on the taskbar (or in the Dock): a second Walka on the same folder says that one is running already, and does not start. Otherwise <code>walka.log</code>, in the folder with your settings and walks, says how far it got: please <a href={LINKS.issues}>open an issue</a> with it. The log can hold your treadmill&#39;s name and Bluetooth address.</p>
				</Question>
				<Question id="full-list" q="Where is the full list?">
					<p>In Walka&#39;s <a href={LINKS.troubleshooting}>troubleshooting page</a>: the rows above and the rest, such as an addon marked out of date after a game patch, or a pad that keeps waking up. If nothing there helps, <a href={LINKS.issues}>open an issue</a>.</p>
				</Question>
			</div>
		</section>

		<section id="project" class="group">
			<h2>The project</h2>
			<div class="questions">
				<Question id="who" q="Who makes Walka?">
					<p>Walka is a hobby project with one maintainer. There is no company behind it. It is a fan-made tool: it is not affiliated with or endorsed by Blizzard Entertainment, UREVO, WELLFIT or any other maker of treadmills. World of Warcraft is a trademark of Blizzard Entertainment, Inc., and is named here only to say what Walka works with.</p>
					<p class="further">More: the <a href={LINKS.disclaimer}>disclaimer</a>, under <em>Names</em>.</p>
				</Question>
				<Question id="open-source" q="Is it open source?">
					<p>Yes. Walka&#39;s code is published under the <a href={LINKS.licence}>MIT licence</a>, and all of it is in <a href={LINKS.repo}>the repository</a> to read. Nobody makes <code>Walka.exe</code> or the Mac programs on their own computer: GitHub <a href={LINKS.build}>builds them</a> from that code.</p>
					<p>What Walka owes to other projects is in the <a href={LINKS.thirdParty}>third-party notices</a>. This website is under the MIT licence too, in <a href={LINKS.websiteRepo}>a repository of its own</a>.</p>
				</Question>
				<Question id="report" q="How do I report a bug, or a security problem?">
					<p>Ordinary bugs - a walk is not recorded, a number is wrong, a treadmill is not found - go to the <a href={LINKS.issues}>issue tracker</a>, which is public.</p>
					<p>Walka only listens to a treadmill, so the worst thing that could be wrong with it is that this is not true. If you have found a way to make Walka send a treadmill anything at all, or to get at what it stores, please say so in private first: <a href={LINKS.reportVulnerability}>report a vulnerability</a> on GitHub, where only the maintainer sees the report. There is no bounty and no promised time to answer, and a report that concerns the belt is looked at before everything else. {#if ACCOUNTS.on}For a private word about an account on this website, or a way you found into somebody else&#39;s, there is an e-mail address on the <a href="{resolve('privacy/')}#your-rights">privacy page</a>.{:else}There is no published contact e-mail.{/if}</p>
					<p class="further">What counts and what does not: <a href={LINKS.security}>Reporting a security or safety problem</a>.</p>
				</Question>
				<Question id="help-test" q="Can I help test it on a real treadmill?">
					<p>Yes, please: Walka has been checked on one pad so far, a UREVO Strol 2E with Windows 11. Every other treadmill, and the Mac version, are untried. Nothing in Walka can move the belt, so what there is to check is whether your walk is <em>counted right</em>.</p>
					<p>Start with <strong>Check my treadmill</strong> on the dashboard, which sends the treadmill nothing, and keep the report and the recording: they settle open questions in the <a href={LINKS.hardware}>hardware notes</a>. Then walk for a few minutes with the dashboard open and compare it with the treadmill&#39;s own display: the speed, and after the walk the distance and the steps. The rest is under <a href="{resolve('safety/')}#before-your-first-walk">Before your first walk</a>.</p>
					<p>Fill in <a href={LINKS.myTreadmill}>&quot;My treadmill&quot;</a> (or <a href={LINKS.myHeartRateSensor}>&quot;My heart-rate sensor&quot;</a>) on GitHub with the report and the treadmill&#39;s make and model, and say how it went - on a Mac too. You do this at your own risk, like everything with Walka - read the <a href={LINKS.disclaimer}>disclaimer</a> first. Start slow, and know where the remote is.</p>
				</Question>
			</div>
		</section>

		<p class="elsewhere">A question that is not here? Ask it on <a href={LINKS.issues}>Walka's issue tracker</a>, which is public.</p>
	</div>
</Article>

<style>
	/* One column, as wide as a comfortable line of text. */
	.caution,
	.group,
	.elsewhere {
		max-width: var(--measure);
		min-width: 0;
	}

	.groups {
		min-width: 0;
	}

	.group + .group {
		margin-top: clamp(3.25rem, 7vw, 5.5rem);
	}

	.group h2 {
		font-size: clamp(1.625rem, 1.4rem + 1vw, 2.125rem);
	}

	/* The questions of a group: each brings the line under it, this is the
	   line above the first. */
	.questions {
		margin-top: clamp(1rem, 2.5vw, 1.5rem);
		border-top: 1px solid var(--line);
	}

	/* Where the long version is: the last line of an answer, set apart. */
	.further {
		margin-top: 0.9em;
		color: var(--ink-3);
		font-size: var(--text-small);
	}

	/* Short commands are not broken over two lines. */
	.cmd {
		white-space: nowrap;
	}

	/* ---- Can Walka start or stop my belt? Always open, and framed: the one
	   answer that matters most. */
	.listens {
		margin-top: clamp(1.1rem, 2.5vw, 1.5rem);
	}

	.listens h3 {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		align-items: center;
		gap: 0.7rem;
	}

	.sign {
		color: var(--accent);
	}

	.listens .prose {
		max-width: none;
		margin-top: 0.9rem;
	}

	.listens + .questions {
		margin-top: 0.75rem;
		border-top: 0;
	}

	/* ---- Sharing: a real Share picture beside the group where there is
	   room, under it where there is not. */
	.sharing {
		max-width: none;
		container-type: inline-size;
	}

	.share-picture {
		width: min(22rem, 100%);
		margin-top: clamp(1.75rem, 5vw, 2.5rem);
	}

	@container (min-width: 38rem) {
		.beside {
			display: grid;
			grid-template-columns: minmax(0, 1fr) clamp(13rem, 30%, 16.5rem);
			grid-template-rows: auto 1fr;
			column-gap: clamp(1.75rem, 5%, 2.75rem);
		}

		.beside h2,
		.beside .questions {
			grid-column: 1;
		}

		.share-picture {
			grid-column: 2;
			grid-row: 1 / 3;
			align-self: start;
			width: auto;
			margin-top: 0.35rem;
		}
	}

	/* ---- the last line of the page */
	.elsewhere {
		margin-top: clamp(1.75rem, 4vw, 2.25rem);
		color: var(--ink-3);
		font-size: var(--text-small);
	}
</style>
