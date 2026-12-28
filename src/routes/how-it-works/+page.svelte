<script lang="ts">
	import { resolve } from '$app/paths';
	import Article from '#lib/components/Article.svelte';
	import Callout from '#lib/components/Callout.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Picture from '#lib/components/Picture.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import ThemedPicture from '#lib/components/ThemedPicture.svelte';
	import ShareThemes from '#lib/components/how-it-works/ShareThemes.svelte';
	import SignalDiagram from '#lib/components/how-it-works/SignalDiagram.svelte';
	import { DOWNLOADS, LINKS } from '#lib/site.ts';

	const SECTIONS = [
		{ id: 'two-pieces', label: 'Two pieces' },
		{ id: 'only-listens', label: 'Walka only listens' },
		{ id: 'signal', label: 'How a walk finds its character' },
		{ id: 'what-walka-looks-at', label: 'What Walka reads' },
		{ id: 'get-started', label: 'Get started' },
		{ id: 'using-it', label: 'Using it' },
		{ id: 'numbers', label: 'The numbers' },
		{ id: 'share', label: 'A picture to share' },
		{ id: 'road-map', label: 'The road map' },
		{ id: 'extras', label: 'Heart rate, other apps, updates, your account' },
		{ id: 'read-more', label: 'Where to read more' }
	];

	// How wide a picture that fills the text column is drawn.
	const COLUMN = '(min-width: 60rem) 54.5rem, calc(100vw - 2.5rem)';
</script>

<Seo
	title="How Walka works"
	description="What Walka is, what it reads, and how to get from download to first walk. It only listens to your treadmill. An early version, and at your own risk."
/>

<PageHero label="The long version" title="How Walka works">
	<p>
		An addon in the game knows which character you are playing, and a small program on your computer listens to your
		walking pad. This page says what each one does, what Walka reads, and how to get from download to your first walk.
	</p>
	<p class="risk">
		<span class="risk-icon"><Icon name="warning" size={20} /></span>
		<span>
			<strong>Early version.</strong> Checked on one walking pad so far - a UREVO Strol 2E with Windows 11. Every other
			treadmill, and the Mac version, are still untried. Walking while you play is at your own risk: read the
			<a href={LINKS.disclaimer}>disclaimer</a> before you download.
		</span>
	</p>
</PageHero>

<Article sections={SECTIONS}>
	<section id="two-pieces" class="prose">
		<h2>Two pieces</h2>
		<p>
			Walka is a walking log for people who walk on an under-desk pad while they play
			<strong>World of Warcraft: Forever</strong>. You walk at the speed you set on the pad; Walka counts your time,
			steps, distance and calories - for this walk and every one before it - shows them on its dashboard and, if you
			like, in a small floating window on top of the game, and keeps them per character.
		</p>
		<p>It is two pieces:</p>
		<ul class="pieces">
			<li>
				<span class="piece-icon"><Icon name="addon" size={26} /></span>
				<p class="label">In the game</p>
				<h3>The addon</h3>
				<p>
					Marks your walking sessions and knows which character they belong to, and keeps your character's journey and
					road. It draws nothing on the screen: it is the game's end of the connection, and the app shows everything.
				</p>
			</li>
			<li>
				<span class="piece-icon"><Icon name="window" size={26} /></span>
				<p class="label">On your computer</p>
				<h3>The companion</h3>
				<p>
					<code>Walka.exe</code>, or <code>Walka</code> on a Mac - a small app that listens to the treadmill over
					Bluetooth, records your walks, reads what the addon has saved, and shows a dashboard in a window of its own.
				</p>
			</li>
		</ul>
		<p>
			Neither of them moves the belt. You start it, stop it and set its speed at the treadmill itself: see
			<a href="#only-listens">Walka only listens</a>.
		</p>
		<p>
			Walka is built around the <strong>UREVO Strol 2E (URTM030)</strong> - the one pad it has been checked on so far,
			with Windows 11 - and made to read any treadmill that reports its data over standard Bluetooth FTMS. It also reads
			older KingSmith WalkingPads, PitPat and FitShow pads in their makers' own protocols, and foot pods; those are
			untried on real hardware. See <a href="{resolve('downloads/')}#which-treadmills-work">which treadmills work</a>;
			the <a href={LINKS.hardware}>hardware notes</a> say what is known, and where it comes from.
		</p>
		<p>
			The companion also works without any game: a walk is recorded whenever the belt moves. See
			<a href="#no-game">Other games, or no game</a>.
		</p>
		<p>
			Walka is a fan-made tool. It is not affiliated with or endorsed by Blizzard Entertainment, UREVO, WELLFIT or any
			other maker of treadmills.
		</p>
	</section>

	<section id="only-listens" class="prose">
		<h2>Walka only listens</h2>
		<p class="pledge">
			<strong>Walka does not start, stop, pause or steer the belt.</strong> Not from the game, not from the dashboard,
			not when something goes wrong.
		</p>
		<ul>
			<li>
				<strong>You start the belt</strong> with the treadmill's remote or buttons, and <strong>you stop it</strong> the
				same way - or with its safety key. Keep the remote where your hand finds it without looking.
			</li>
			<li><strong>The speed is the one you set</strong> at the treadmill. Walka reads it; it cannot change it.</li>
			<li>
				<strong>Closing Walka, or pressing <em>Disconnect</em>,</strong> ends the recording and lets go of the
				treadmill. The belt goes on doing what it was doing.
			</li>
			<li><strong>When you step off, stop the belt.</strong> Nothing else will.</li>
		</ul>
		<p>
			What Walka does to a treadmill is this, and no more: it connects, reads the speed range the treadmill says it has,
			and switches on the notifications through which the treadmill reports its speed, distance and status. Older
			WalkingPads and FitShow pads report only when asked: to those, and only those, Walka also sends one fixed "report
			your numbers" question once a second (<a href="{resolve('safety/')}#only-when-asked">the bytes, all of them</a>).
			The channel through which an app could control the belt (the <em>Fitness Machine Control Point</em>) is never
			written to, and the code that once did has been deleted - there is no setting that brings it back. How that is
			checked: <a href={LINKS.safety}>docs/SAFETY.md</a>.
		</p>
		<p>
			So the belt is entirely yours - and so is stopping it. Walka is not a safety device and cannot stop a belt: the
			treadmill's own stop button, remote and safety key are what does. You are walking while you look at a game, and
			that is at your own risk: see <a href={resolve('safety/')}>Safety</a> and the
			<a href={LINKS.disclaimer}>disclaimer</a>.
		</p>

		<h3 id="older-versions">Older versions</h3>
		<p>
			Versions before 0.7 were different: the belt followed your character, and the companion started, stopped and
			steered it. That has been taken out, not switched off. A motorised belt under someone who is looking at a game was
			not worth the risk of a program getting it wrong. Those versions have been withdrawn: do not use one.
		</p>
		<p>
			<strong>If you have one,</strong> it could move the belt. Those downloads have been removed; replace it with
			<a href={resolve('downloads/')}>the current one</a> and delete the old <code>Walka.exe</code>. Your walks and
			settings are kept (the settings that were about steering the belt are simply no longer read), and the addon is
			updated with <em>Install</em> on the dashboard.
		</p>
	</section>

	<section id="signal" class="prose">
		<h2>How a walk finds its character</h2>
		<p>
			An addon cannot use Bluetooth, files or the network. What it can do is keep data in its <em>saved variables</em>,
			which the game writes to a file of its own when you log out, type <code>/reload</code>, or are disconnected. So
			it goes like this:
		</p>
		<div class="wide">
			<SignalDiagram />
		</div>
		<ol class="round">
			<li>
				<strong>The addon keeps a note, the game saves it.</strong> The addon keeps its walking sessions - when each
				began and ended, and for which character - and the game writes them to the addon's saved file at a logout or
				<code>/reload</code>. The companion reads that file.
			</li>
			<li>
				<strong>The pad reports, the companion listens.</strong> Over Bluetooth the walking pad reports its speed, its
				distance and, on some pads, its steps. The companion records the walk while the belt moves, game or no game,
				and ends it when the belt has stood still for a minute.
			</li>
			<li>
				<strong>A file back to the game.</strong> An addon cannot receive live data either. So the companion writes its
				<em>measured</em> numbers to a file that the game loads at login or on <code>/reload</code>.
			</li>
		</ol>
		<p class="pledge">
			<strong>Walka never sends input to the game</strong> - no key presses, no mouse input, no memory reading - and it
			does not look at the screen.
		</p>
		<p>
			Once the game has saved its file, a walk that overlaps one of the addon's sessions (by at least half of the
			shorter of the two) is filed under that session and the character's name. So a walk shows which character it was
			for only after a logout or <code>/reload</code>; until then it is listed under <em>No game session</em>. If the
			game crashes, the sessions since its last save are lost - the walk itself is still recorded.
		</p>
		<p>
			Nothing in the game's file reaches the treadmill. The one thing in it that the companion uses for a walk is which
			walking session of which character it is filed under - after the walk, never while it runs.
		</p>
		<p>
			The dashboard - and the floating window on top of the game - always show the measured numbers live. What they do
			not show is the game's state from moment to moment (whether a session is running or paused, how your character is
			moving): the dashboard says when the game last saved its file.
		</p>
		<p>
			Up to version 0.10 it worked another way: the addon drew a strip of squares in the corner of the game window, and
			the companion read it off the screen. That is gone, and so is everything that came with it - the game no longer has
			to run in a window, and on a Mac no screen recording permission is asked for.
		</p>
		<p>
			None of this is the same as permission. Walka is not approved by Blizzard, and you use it at your own risk. The
			<a href="{resolve('faq/')}#is-this-allowed">FAQ</a> has the honest answer to "Is this allowed?".
		</p>
	</section>

	<section id="what-walka-looks-at" class="prose">
		<h2>What Walka reads, exactly</h2>
		<ul>
			<li>
				<strong>Not the screen.</strong> The companion takes no screenshots and does not capture the game window or
				anything else on screen.
			</li>
			<li>
				<strong>Two files the game writes for the addon,</strong> and only these: the addon's saved file,
				<code class="long">WTF\<wbr />Account\<wbr />&lt;account&gt;\<wbr />SavedVariables\<wbr />Walka.lua</code>, which
				it looks at every few seconds and reads again only when the game has rewritten it; and the per-character
				<code>Walka.lua</code> files a few folders further down, read when the Share page asks for your character's
				road. It never writes to them.
			</li>
			<li>
				<strong>What it takes from them:</strong> the walking sessions the addon marked (when each began and ended, the
				character's name and realm), and each character's <a href="#share">journey</a>: level, time played, how far it
				has travelled, the real-world walking done while playing it, and its road.
			</li>
			<li>
				<strong>What it does not:</strong> whether your character fought, died or rested - the addon does not keep
				that for the companion. The realm is used only to tell characters apart, and is never shown, sent or logged.
			</li>
		</ul>
		<p>
			Of the game's files the companion touches only Walka's own: the addon folder (it installs the addon and writes
			<code>CompanionData.lua</code> there) and the files the game saves for the addon, which it only reads.
			<code>Walka.exe game</code> (<code>Walka game</code> on a Mac) prints what the game has saved for Walka.
		</p>
		<p>
			Your settings and walks are kept on your own computer, in <code>%APPDATA%\Walka</code> on Windows and
			<code class="long">~/Library/<wbr />Application Support/<wbr />Walka</code> on a Mac. Nothing is uploaded unless you
			sign in to <a href="#walka-account">your Walka account</a> in Walka and switch sending on yourself. A sign-in is
			kept in Windows' Credential Manager or your Mac's keychain, never in a file. The dashboard is only reachable from
			the computer itself: it shows your walks, weight and height and has no password, so it is not offered to other
			devices on your network.
		</p>
	</section>

	<section id="get-started" class="prose">
		<h2>Get started</h2>
		<Callout kind="warning" title="Early version - checked on one walking pad so far">
			<p>
				A UREVO Strol 2E (URTM030), with Windows 11, in November 2026: the speed, distance and steps on the dashboard
				matched the pad's own display. Every other treadmill, and the Mac version, have not been tried yet. Nothing in
				Walka can move the belt, so what there is to check is whether your walk is <em>counted right</em>: see
				<a href="{resolve('safety/')}#before-your-first-walk">Before your first walk</a>. And for you, not for Walka:
				start slow, and know where the remote is.
			</p>
		</Callout>
		<Callout kind="caution" title="Walking while you play is at your own risk">
			<p>
				Your eyes are on a game, not on your feet. Walka comes with no warranty, and it is not a safety device or a
				medical device. If you have a health condition, are pregnant or are in any doubt, ask a doctor first - and stop
				if you feel dizzy or unwell. The whole of it: the <a href={LINKS.disclaimer}>disclaimer</a>.
			</p>
		</Callout>
		<p>
			<strong>You need:</strong> a Windows 10 or 11 PC or a Mac (Apple silicon or Intel), with Bluetooth; a walking pad
			or treadmill that shows its numbers to apps over Bluetooth (see
			<a href="{resolve('downloads/')}#which-treadmills-work">which treadmills work</a>); and World of Warcraft:
			Forever, in any display mode.
		</p>
		<p>
			<em>
				These steps are for Windows. On a Mac, steps 1 and 2 are different - see <a href="#on-a-mac">On a Mac</a> - and
				the rest is the same.
			</em>
		</p>
		<ol class="steps">
			<li>
				<h3>Download <code>Walka.exe</code></h3>
				<p>
					From the <a href={resolve('downloads/')}>downloads page</a>. It goes to your <em>Downloads</em> folder. If the
					browser says it "isn't commonly downloaded", choose <strong>Keep</strong> (in Edge: <strong>...</strong> →
					<strong>Keep</strong> → <strong>Show more</strong> → <strong>Keep anyway</strong>).
				</p>
			</li>
			<li>
				<h3>Double-click it</h3>
				<p>
					There is nothing to install: it is one file, and you just open it. Walka opens in a window of its own, with
					its <em>dashboard</em> in it. <strong>Leave it open while you walk</strong> (minimised is fine) - closing the
					window closes Walka: the walk is saved and the recording ends (the belt is not touched).
				</p>
				<p>
					The first time, Windows may say <em>"Windows protected your PC"</em>. Click <strong>More info</strong>, then
					<strong>Run anyway</strong>. Walka is not signed by a company, so Windows does not recognise it yet. It does
					not mean that anything was found: see
					<a href="{resolve('downloads/')}#is-the-download-safe">Is the download safe?</a>
				</p>
			</li>
			<li>
				<h3>Read the safety notice, and follow the setup guide</h3>
				<p>
					The first time Walka opens, it shows a short form of the <a href={LINKS.disclaimer}>disclaimer</a> and asks you
					to confirm it, once. Then a guide takes you through setting up one step at a time: units, the treadmill, your
					weight and height, the game addon, and - optional - a heart-rate sensor. You can skip the guide, and bring it
					back from <em>Settings</em>. Afterwards <em>Getting started</em> on the dashboard ticks off what is left:
				</p>
				<ul>
					<li>
						<strong>Connect the treadmill.</strong> Switch it on and close its own phone app (UREVO, WELLFIT Fitness,
						...): most treadmills accept only one Bluetooth connection. Don't pair it in Windows Bluetooth settings -
						Walka finds it by itself.
					</li>
					<li>
						<strong>Install the game addon.</strong> Click <em>Install</em> on the dashboard, then restart the game and
						tick <em>Walka</em> in the AddOns list. (By hand instead: unzip the
						<a href={DOWNLOADS.addon}>addon download</a> into
						<code class="long">World of Warcraft\<wbr />_forever_\<wbr />Interface\<wbr />AddOns</code>.)
					</li>
					<li>
						<strong>Let the game save once.</strong> Play with the addon on, then log out or type
						<code>/reload</code>: the game saves Walka's file. This ticks itself once the file is found.
					</li>
					<li>
						<strong>Enter your weight and height.</strong> Calories depend on your weight; the step estimate on your
						height.
					</li>
				</ul>
			</li>
			<li>
				<h3>Walk</h3>
				<p>
					Log in to the game: the addon starts a walking session for your character by itself - there is nothing to type
					or press. Step onto the pad and start the belt <strong>with the treadmill's own remote</strong>, at the speed
					you like. When you log out (or type <code>/reload</code>), the game saves the session, and Walka files the walk
					under your character.
				</p>
			</li>
		</ol>
		<p class="pledge">
			<strong>The belt is yours.</strong> Start it, stop it and change its speed at the treadmill - its remote, its
			buttons, its safety key. Walka has no button for any of that.
		</p>

		<h3 id="on-a-mac">On a Mac</h3>
		<Callout kind="warning" title="The Mac version is new">
			<p>
				GitHub's Macs build it, run its tests and check that the finished program starts, records a walk on a simulated
				pad and saves it when it is closed. Nobody has yet tried it with the game and a walking pad on a real Mac. Do
				everything under <a href="{resolve('safety/')}#before-your-first-walk">Before your first walk</a> - and if you
				do, <a href={LINKS.issues}>say how it went</a>.
			</p>
		</Callout>
		<p>
			Steps 1 and 2 are different on a Mac. You download the zip for your Mac (Apple chip or Intel processor), and the
			first time macOS has to be told to open the <code>Walka</code> application inside it. The
			<a href="{resolve('downloads/')}#first-time-mac">downloads page</a> has those first-run steps.
		</p>
		<p>
			Walka's window then opens, with the dashboard in it. Leave it open while you walk (minimised is fine). Closing
			the window - or <em>Walka → Quit</em> - closes Walka: the walk is saved and the recording ends (the belt is not
			touched). From there it is step 3 above.
		</p>
		<p>
			macOS asks before a program may use Bluetooth, and it asks about <strong>Walka</strong> by name: click
			<strong>Allow</strong>, so that it can listen to the walking pad. After you replace Walka with a newer version,
			macOS may ask again: Walka is not signed with an Apple developer account, and to macOS a program like that which
			has changed is a new program.
		</p>
		<p>
			Walka does not need <em>Screen Recording</em>: it does not look at the screen. Versions up to 0.10 did ask for it.
			If you allowed it then, you can switch Walka off under <em>System Settings → Privacy &amp; Security → Screen &amp;
			System Audio Recording</em>.
		</p>
		<p>What is different from Windows:</p>
		<ul>
			<li>
				<strong>The game</strong> is looked for in <code class="long">/Applications/<wbr />World of Warcraft</code>. If yours is somewhere
				else, choose the addon folder yourself under <em>Settings → Game addon</em>.
			</li>
			<li><strong>Your settings and walks</strong> are in <code class="long">~/Library/<wbr />Application Support/<wbr />Walka</code>.</li>
			<li>
				<strong>Commands</strong> like <code>probe</code> and <code>game</code> are typed in Terminal: drag the
				<code>Walka</code> application into a Terminal window (that types where it is), then - with no space in
				between - type <code class="long">/Contents/<wbr />MacOS/<wbr />Walka probe</code> and press Return. Started
				this way Walka belongs to Terminal as far as macOS is concerned: it is <strong>Terminal</strong> that is asked
				about, and allowed, Bluetooth.
			</li>
		</ul>

		<h3 id="walkas-window">Walka's window</h3>
		<p>
			Walka is a program with a window of its own: no console window to leave open next to it, and no tab in your web
			browser. Closing the window closes Walka - the walk being recorded is saved first, and the belt is not touched.
		</p>
		<ul>
			<li>
				<strong>What draws it.</strong> The window shows the dashboard with what your system already has for showing
				pages inside programs: <em>Microsoft Edge WebView2</em> on Windows (part of Windows 11, and on nearly every
				Windows 10), WebKit on a Mac. Nothing is downloaded for it. The dashboard is still a page that Walka serves on
				your own computer, at <code>127.0.0.1:8787</code>, and still only there.
			</li>
			<li>
				<strong>Without WebView2</strong> (some Windows 10 PCs) Walka opens the dashboard in your web browser instead,
				and shows a small box that says <em>Walka is running</em>: leave it open while you walk, and press
				<strong>OK</strong> in it to close Walka.
			</li>
			<li>
				<strong>In the browser on purpose:</strong> start Walka with <code>--browser</code>.
				<code>--no-window</code> shows the dashboard nowhere; it is still at its address. Either way there is no
				floating window.
			</li>
			<li>
				<strong>One at a time.</strong> A second Walka started on the same folder says that one is running already, and
				does not start.
			</li>
			<li>
				<strong>Saving files.</strong> <em>Download TCX</em> and <em>Download PNG</em> ask where to save the file. (In
				a browser they go to the downloads folder.)
			</li>
			<li>
				<strong>The log.</strong> Next to your settings and walks is <code>walka.log</code>: what Walka connected to,
				and what went wrong. It can hold your treadmill's name and Bluetooth address, and it stays on your computer
				unless you send it to somebody.
			</li>
			<li>
				<strong>Typing a command</strong> (<code>Walka.exe probe</code>, <code>Walka.exe game</code>) on Windows:
				open the folder <code>Walka.exe</code> is in, click the address bar at the top of that window, type
				<code>cmd</code> and press Enter. A command prompt opens in that folder: type the command there. The prompt
				comes back at once, before the command is done - what the command prints follows below it.
			</li>
		</ul>
	</section>

	<section id="using-it" class="prose">
		<h2>Using it</h2>
		<p>
			Walking while you look at a game is at your own risk. Read the <a href={LINKS.disclaimer}>disclaimer</a> first,
			and do the checks under <a href="{resolve('safety/')}#before-your-first-walk">Before your first walk</a>.
		</p>
		<p>
			Log in to the game with the addon: a walking session starts by itself for the character you are playing (a chat
			line says so). Step onto the pad and start the belt with the treadmill's remote, at whatever speed you like. The
			addon draws nothing on the screen: the walk is on the dashboard, and in the
			<a href="#floating-window">floating window</a> if you switch it on.
		</p>
		<p>
			The session that starts by itself counts nothing on its own: Walka cannot see the pad from inside the game. It
			only says whose walks are walked now; what counts is what the treadmill measured while it ran. A login without a
			walk is no walk.
		</p>
		<p>The companion records the walk from what the treadmill reports. A walk is whatever the belt does:</p>
		<ul>
			<li>
				it is counted while the belt moves, and not while it stands still; when the belt has stood still for a minute,
				the walk is over and saved;
			</li>
			<li>
				once the game has saved its file - at a logout or <code>/reload</code> - a walk that overlaps a session there is
				filed under that session, and so under your character. Until then it is listed under <em>No game session</em>;
			</li>
			<li>
				with no session at all - another game, no game - it is recorded all the same, as a walk of its own, and stays
				under <em>No game session</em>.
			</li>
		</ul>
		<p>
			If you switch the treadmill off and on again, Walka connects to it again by itself. While the pad is off or asleep
			Walka only listens for it, and never tries to connect - which is what could wake a pad.
		</p>
		<figure class="figure wide">
			<ThemedPicture
				name="dashboard"
				narrow="dashboard-phone"
				sizes={COLUMN}
				narrowSizes="calc(100vw - 2.75rem)"
				alt="The dashboard's Live view while a walk is recorded: the belt's speed as the treadmill reports it, and the state of the connections. On a wide screen it also shows this walk's time, distance, steps, calories and heart rate."
			/>
			<figcaption>The dashboard's Live view, with the demo character.</figcaption>
		</figure>

		<h3 id="floating-window">The floating window</h3>
		<p>
			<em>Settings → Floating window → Show the floating window</em> opens a small Walka panel that stays on top of
			every other window - the game's included: the belt's speed, and this walk's steps, calories, distance and time as
			the treadmill measures them (today's, with no walk), with your day's steps against a goal along the bottom.
		</p>
		<ul>
			<li><strong>Drag it</strong> anywhere; it opens there next time. Its <strong>×</strong> closes it.</li>
			<li><strong>Clicking it</strong> does not take the keyboard from the game.</li>
			<li>
				It shows over the game when the game runs in <em>Windowed</em> or <em>Windowed (Fullscreen)</em> mode. Nothing
				can be drawn over a game in exclusive fullscreen - Walka works all the same, but the panel is hidden behind the
				game.
			</li>
		</ul>

		<h3 id="pause">Pause, stop and going AFK</h3>
		<p>
			<strong>Pause</strong> the session by clicking <em>Walka</em> in the game's AddOns menu (by the minimap) - click
			again to carry on - and right-click it to stop it until the next login. (<code>/walka pause</code>,
			<code>/walka resume</code> and <code>/walka stop</code> do the same.) They pause and end the <em>session</em> -
			the addon's count - and nothing else: stop the belt yourself, at the treadmill, when you step off. The companion
			records for as long as the belt moves.
		</p>
		<p>Going AFK pauses the session automatically; it carries on when your character next moves.</p>

		<h3 id="your-pace">Your pace</h3>
		<p>
			<code>/walka pace 1.5</code> is the speed you say the belt is set to, for a session you start yourself with
			<code>/walka start</code> after switching the automatic one off (<code>/walka auto off</code>). The addon counts
			its own estimate of such a walk with it - for your character's journey numbers, until the companion's measured
			numbers arrive at the next login or <code>/reload</code>. It changes nothing at the treadmill, and nothing on the
			dashboard, which always shows what the treadmill measured.
		</p>

		<h3 id="commands">Commands</h3>
		<div class="table stack commands">
			<table>
				<thead>
					<tr><th scope="col">Command</th><th scope="col">What it does</th></tr>
				</thead>
				<tbody>
					<tr><th scope="row"><code>/walka</code></th><td>what the addon is for, and its commands</td></tr>
					<tr>
						<th scope="row"><code>/walka start</code>, <code>pause</code>, <code>resume</code>, <code>stop</code></th>
						<td>mark the walking session yourself (it starts by itself at login)</td>
					</tr>
					<tr>
						<th scope="row"><code>/walka auto on</code> or <code>off</code></th>
						<td>start the session by itself at login (on), or not</td>
					</tr>
					<tr><th scope="row"><code>/walka status</code></th><td>what the addon is doing right now</td></tr>
					<tr>
						<th scope="row"><code>/walka pace 1.5</code></th>
						<td>the speed your treadmill is set to, for the addon's estimate</td>
					</tr>
					<tr>
						<th scope="row"><code>/walka road on</code> or <code>off</code></th>
						<td>record your character's road for the Share picture, or stop</td>
					</tr>
					<tr>
						<th scope="row"><code>/walka weight 180lb</code>, <code>/walka height 5'11</code></th>
						<td>your body, if you do not run the companion</td>
					</tr>
					<tr>
						<th scope="row"><code>/walka units mph</code> or <code>kmh</code></th>
						<td>units of the addon's chat messages</td>
					</tr>
				</tbody>
			</table>
		</div>
		<p>
			The addon has no windows of its own any more: the HUD, history, journey, road and options windows went in
			version 0.9, and what they showed is on the dashboard and in the floating window.
		</p>
	</section>

	<section id="numbers" class="prose">
		<h2>The numbers</h2>
		<p>
			Walka is not a medical device, and nothing in it is medical advice. Calories, steps and heart rate are estimates,
			for interest only. Do not use them to decide anything about your health, your diet, your medication or your
			training.
		</p>

		<h3 id="estimated">Measured on the dashboard, estimated in the game</h3>
		<p>
			The dashboard and the floating window show what the treadmill measured, live. The addon cannot be told that while
			the game runs, so the journey numbers it keeps in the game are estimates until the companion's measured numbers
			reach it: the game loads them at a login or <code>/reload</code> after the walk was filed under your character.
		</p>

		<h3 id="in-combat">In combat</h3>
		<p>
			WoW: Forever hides your character's exact speed from addons during combat, and Walka does not work around that.
			While it is hidden the addon estimates: moving or not, at your last known run speed. That only matters for the
			road and the journey's "character steps" - your own walk is counted from the treadmill, not from the character.
		</p>

		<h3 id="calories-and-steps">Calories and steps</h3>
		<ul>
			<li>
				<strong>Calories</strong> come from belt speed and your weight, using an equation validated at slow desk-walking
				speeds (the usual treadmill formula reads 11-35% low there). Expect roughly ±10% for an individual. The dashboard
				also shows how much of it is <em>on top of</em> what sitting would have burned.
			</li>
			<li>
				<strong>Steps</strong> are the treadmill's own count if it reports one; otherwise they are estimated from belt
				speed and your height. People differ by 6-20% at slow speeds, so there is a <em>step calibration</em> setting:
				count your steps for a minute, divide by what Walka counted.
			</li>
			<li>
				A <strong>wrist watch will not count these steps</strong> - with your hands on the keyboard your arm does not
				swing. Walka's count is the record.
			</li>
		</ul>
	</section>

	<section id="share" class="prose">
		<h2>Your journey, and a picture to share</h2>
		<p>
			Walka keeps a record for every character you play: the level it has reached, its time played and how far it has
			travelled on foot - and next to that the real walking <em>you</em> did while playing it. The dashboard's
			<strong>Share</strong> page shows it, and turns it into a picture you can post.
		</p>
		<div class="wide">
			<ShareThemes />
		</div>
		<ol>
			<li>
				Play with the addon, then log out or type <code>/reload</code>: the game saves the character's numbers in the
				addon's file, and the companion reads them within a few seconds. It remembers them, so the picture can also be
				made later, with the game closed.
			</li>
			<li>
				Dashboard → <em>Share</em>. Pick the character if you have several, change the words, tick what should be on the
				picture, and choose a theme (Sapphire, Ember, Wildwood, Frost or Parchment) and a size: portrait 1080×1350,
				square 1080×1080, story 1080×1920 or wide 1200×675.
			</li>
			<li><strong>Download PNG</strong> - or <strong>Copy image</strong> and paste it straight into a post or a chat.</li>
		</ol>
		<figure class="figure wide">
			<ThemedPicture
				name="share-page"
				sizes={COLUMN}
				alt="The dashboard's Share page: the picture as it will be, with Download PNG and Copy image under it, and beside it the choices for the numbers and the words"
			/>
			<figcaption>The dashboard's Share page, with the demo character.</figcaption>
		</figure>

		<h3 id="on-the-picture">What is on it</h3>
		<div class="table stack on-it">
			<table>
				<thead>
					<tr><th scope="col">On the picture</th><th scope="col">What it is</th></tr>
				</thead>
				<tbody>
					<tr>
						<th scope="row"><strong>My steps</strong></th>
						<td>
							Your real-world steps, and under them the distance you walked. With <em>This character's walks</em> these
							are the walks you did while playing that character, as the addon counts them; with <em>All my walks</em>
							they are everything the companion has recorded, with any game or none.
						</td>
					</tr>
					<tr>
						<th scope="row"><strong>My road</strong></th>
						<td>
							The road your character has travelled, as a line: see
							<a href="#road-on-the-picture">The road on the picture</a>.
						</td>
					</tr>
					<tr>
						<th scope="row"><strong>Character level</strong></th>
						<td>The level, and the level cap of the game.</td>
					</tr>
					<tr>
						<th scope="row"><strong>Time played</strong></th>
						<td>The game's own <code>/played</code> for this character.</td>
					</tr>
					<tr>
						<th scope="row"><strong>Character steps</strong></th>
						<td>
							How far the character has gone on foot since Walka began tracking it, as steps, with the in-game distance
							under it.
						</td>
					</tr>
					<tr>
						<th scope="row"><strong>Calories</strong></th>
						<td>
							The same estimate as everywhere else in Walka (see <a href="#calories-and-steps">Calories and steps</a>),
							rounded.
						</td>
					</tr>
					<tr>
						<th scope="row"><em>Totals through ...</em></th>
						<td>The day the game last saved the numbers (at a logout or <code>/reload</code>).</td>
					</tr>
				</tbody>
			</table>
		</div>
		<p>A <code>~</code> in front of a number means "about":</p>
		<ul>
			<li>
				<strong>Character steps are a convention.</strong> The game does not count steps, so Walka says a character
				takes 2,000 steps to the in-game mile of 1,760 yards - 0.88 yards a step. "On foot" is moving while not mounted,
				not on a flight path, not flying and not swimming; running back as a ghost and jumping count. In combat, where
				the game hides the exact speed, the addon's estimate is used. Distance is counted from the day the addon was
				installed, not from level 1.
			</li>
			<li><strong>Calories</strong> are always an estimate.</li>
			<li>
				<strong>Your own steps</strong> carry a <code>~</code> only while part of them is still the addon's estimate:
				until the addon has had what the treadmill measured (the game loads it at a login or <code>/reload</code> after
				the walk was filed under your character) and the game has saved the numbers again.
			</li>
		</ul>

		<h3 id="road-on-the-picture">The road on the picture</h3>
		<p>
			The road the addon records is drawn on the picture over a small map of the continent - not the game's map, but a
			low-poly drawing of Walka's own.
		</p>
		<div class="wide road">
			<ul>
				<li>
					The stretches you walked <strong>on the treadmill</strong> - the app measured the belt moving while the
					character travelled them - are a bright line; the rest of the road is the same line in a quieter colour; flight
					paths are fine dashes. A key under the map shows a piece of each kind of line with what it means - and how much
					of the road you walked for real.
				</li>
				<li>
					<em>START</em> marks where the road begins, a gem marked <em>NOW</em> with the character's level where it is,
					and a small numbered stud every tenth level reached on the way.
				</li>
				<li>
					A character that has only been on one continent and has not gone far yet gets a close-up of the stretch it has
					walked; Kalimdor and the Eastern Kingdoms are otherwise shown whole, side by side.
				</li>
				<li>Under the map: the length of the road in in-game miles (flights not counted).</li>
			</ul>
			<figure class="road-detail">
				<!-- The Sapphire Share picture again, showing only its "My road" tile. -->
				<div class="detail">
					<Picture
						name="share-sapphire"
						sizes="(min-width: 70rem) 42rem, 50rem"
						alt="The road on a Share picture: a small low-poly map of two continents with the road on it as a line, START where it begins, numbered studs at levels 10 and 20, a gem marked NOW with the level, and under the map the length of the road and a key to the kinds of line"
					/>
				</div>
				<figcaption>The road on a Share picture, with the demo character.</figcaption>
			</figure>
		</div>
		<p>
			The road reaches the companion the way everything from the game does: the game saves it when you log out or type
			<code>/reload</code>, and the companion reads it from the game's own file. So the road on the picture, like the
			numbers next to it, is as of your last logout or <code>/reload</code> - the Share page says when that was. Type
			<code>/reload</code> before you make the picture and it is current.
		</p>
		<p>
			The file is only ever read, never changed. Untick <em>My road</em> and the picture is as it was without it.
		</p>

		<h3 id="private-by-default">Private by default</h3>
		<ul>
			<li>
				The picture is drawn on your computer, from numbers that are already on it. The picture is not uploaded
				and nothing is posted for you.
			</li>
			<li>
				The road is read from a file on your computer and goes no further than the page that draws it. On the picture it
				is a line on a simplified map and the names of the continents (or of another land your road is on, such as
				Zephras Isle) - no zones, no place names, no coordinates.
			</li>
			<li>
				Your character's name, and the small line with your weight and average pace, are <strong>off</strong> until you
				tick them. The realm is in the game's file, but the companion only uses it to tell your characters apart: it is
				never shown, kept or sent.
			</li>
			<li>The downloaded file is named after the date, never after the character.</li>
			<li>
				The design is Walka's own and is drawn by the page itself: no game artwork, logos or fonts are used. The
				continents on the map are Walka's own drawing too (see the
				<a href={LINKS.thirdParty}>third-party notices</a> for how their outlines were made).
			</li>
		</ul>
	</section>

	<section id="road-map" class="prose">
		<h2>The road map</h2>
		<p>
			From the moment the addon is installed it keeps the road your character travels - install it before you start a
			character and the road begins at level 1. It is drawn on the <a href="#road-on-the-picture">Share picture</a>, on
			Walka's own map of the world: coloured by level, brightest where you walked on the treadmill (the times the app
			measured the belt moving; with no treadmill, none of it), with flight paths thin and pale.
		</p>
		<p>
			<strong>What is recorded:</strong> a point every twenty yards (fewer on flight paths, more where the road bends).
			Nothing while you stand still, and nothing inside dungeons, raids and battlegrounds - the game does not say where
			you are there. A road from level 1 to 60 comes to about a megabyte.
		</p>
		<p>
			<strong>Where it stays:</strong> it is saved per character with your other addon settings and never leaves your
			computer. The companion reads it there, to draw it on the Share picture.
		</p>
		<p>
			<strong>Switching it off:</strong> <code>/walka road off</code> stops the recording (<code>on</code> starts it
			again); what is recorded so far is kept.
		</p>
		<p>
			Up to version 0.8 the addon also drew the road on the game's own world map. The addon has no windows any more;
			the road is in the app.
		</p>
		<p>
			The way the road is recorded and drawn follows
			<a href="https://github.com/Jordanburch101/road-to-sixty">Road to Sixty</a> by Jordan Burch (MIT licence, see the
			<a href={LINKS.thirdParty}>third-party notices</a>) - an addon made for exactly this, with a replay of the whole
			journey, a journal of quests and kills, and much more. It runs fine next to Walka.
		</p>
	</section>

	<section id="extras" class="prose">
		<h2>Heart rate, other apps, updates, your account</h2>

		<h3 id="heart-rate">Heart rate (optional)</h3>
		<p>
			Any device that sends heart rate as a standard Bluetooth heart-rate sensor works: a chest strap, an arm band, or a
			watch with broadcasting switched on. Dashboard → <em>Settings → Heart-rate sensor → Scan for sensors</em>: each
			sensor found shows its heart rate right now, so you can tell which is yours, and Walka remembers it.
		</p>
		<ul>
			<li>Readings the sensor marks as taken without skin contact are not used.</li>
			<li>The sensor's battery level is shown when it reports one.</li>
			<li>
				<strong>Switching broadcasting on</strong> differs from maker to maker: the dashboard has the steps for Garmin,
				Polar, Pixel Watch, Fitbit, COROS, Suunto, Amazfit and Wahoo, from each maker's own help pages. An Apple Watch
				or a Galaxy Watch needs a watch app that adds broadcasting: see <a href={LINKS.heartRate}>docs/HEART-RATE.md</a>.
			</li>
			<li>
				<strong>Heart rate over the local network</strong>, for a watch app that sends the heart rate to a web address
				instead, is off until you switch it on. Then Walka listens on a port of its own (8788), on your home network,
				for a heart rate and nothing else, behind a pairing code. The dashboard itself stays reachable from this
				computer only. More: <a href={LINKS.heartRateNetwork}>Heart rate over the local network</a>.
			</li>
		</ul>
		<p>
			Heart rate is shown live and stored with each walk. It only drives the calorie figure when you have entered age
			and sex <em>and</em> your heart rate is in real exercise territory (above 60% of the maximum for your age, for a
			minute). At desk-walking heart rates the heart-rate formula would read up to double.
		</p>

		<h3 id="tcx">Garmin Connect, Strava and others</h3>
		<p>
			Each walk can be downloaded as a <strong>TCX</strong> file (dashboard → <em>History</em> → a walk →
			<em>Download TCX</em>) and imported by hand. On connect.garmin.com that is <em>Activities</em> → <em>Import</em>.
			Imported walks show time, distance, calories and heart rate; Garmin does not add their steps to your daily step
			total.
		</p>
		<figure class="figure wide">
			<ThemedPicture
				name="history"
				sizes={COLUMN}
				alt="The dashboard's History view: steps today, in the last 7 days and all time, a chart of steps per day, and the list of walks"
			/>
			<figcaption>The dashboard's History view, with the demo character.</figcaption>
		</figure>

		<h3 id="updates">Updates</h3>
		<p>
			When a new version of Walka is out, a note at the top of the dashboard says so, with an
			<strong>Update now</strong> button. One click and Walka downloads the new version from the release on GitHub, with
			the release's <code>SHA256SUMS.txt</code>, checks the download against its checksum (one that does not match is
			thrown away, and nothing is changed), puts it in place of the old one, saves the walk being recorded, and opens
			again as the new version. If the game addon is installed, it is brought up to date too: type
			<code>/reload</code> in the game to load it.
		</p>
		<p>
			Walka only offers this while the belt is standing still, and if you start the belt while the new version is
			downloading, it waits until that walk is over before it restarts. To find out about new versions, Walka asks
			GitHub, at every start and then once a day while it runs, which release is the newest - the request names the
			program and its version, and nothing about you. Nothing is downloaded until you press <strong>Update now</strong>.
			<em>Settings → Updates</em> switches the question off; then Walka asks nothing.
		</p>

		<h3 id="walka-account">Your Walka account (on walka.dev)</h3>
		<p>
			Optional. Walka works in full without it, and if you never sign in, Walka's account part sends nothing and asks
			nobody. If you want your walks in <a href={resolve('account/')}>your Walka account</a> on this website:
		</p>
		<ol>
			<li>
				On the dashboard, <em>Settings → Walka account</em>: sign in with Discord, GitHub or Google. Your own browser
				opens; sign in there, then come back. Signing in sends nothing.
			</li>
			<li>
				<em>Send my walks to my Walka account...</em> asks first. It names the account, says what goes and how many
				walks, and lets you choose: all of them, or only walks from now on.
			</li>
		</ol>
		<p>
			From then on every walk recorded on that computer goes to that account, whoever walked: when Walka starts, and
			after each walk is saved. Of each walk go its times and day, how long the belt moved, distance, steps and calories
			(estimates), whether it had been filed under a session in the game, and how each number was come by. The samples,
			the heart rate, the top speed, the treadmill's name, your character and your body numbers stay on your computer.
			A made-up walk - from the demo, the simulated treadmill or a recording played back - is never sent.
		</p>
		<p>
			<em>Stop sending</em> or <em>Sign out</em>, in Walka, sends no walk from then on and deletes nothing. Walka never
			changes or deletes anything in your account, and nothing in the account changes a file on your computer.
			<em>Sign out</em> on this website does not sign Walka out. The whole of it:
			<a href="{resolve('privacy/')}#sending">Privacy</a>, and <a href={LINKS.walkaAccount}>Walka's own page about it</a>.
		</p>

		<h3 id="no-game">Other games, or no game</h3>
		<p>
			Nothing to set up: the companion records a walk whenever the belt moves. Start the belt with the treadmill's
			remote and play anything, or nothing. Such a walk is in the dashboard's history as <em>No game session</em>, and
			in your totals.
		</p>
		<p>Such a walk is at your own risk like any other: see the <a href={LINKS.disclaimer}>disclaimer</a>.</p>
	</section>

	<section id="read-more" class="prose">
		<h2>Where to read more</h2>
		<ul class="reading">
			<li>
				<a href={LINKS.readme}>The README</a>
				<span>What Walka is, the downloads and the first three steps - and links to all the rest.</span>
			</li>
			<li>
				<a href={LINKS.using}>docs/USING.md</a>
				<span>The dashboard, the floating window, your journey and the Share picture, updates.</span>
			</li>
			<li>
				<a href={LINKS.safety}>docs/SAFETY.md</a>
				<span>What Walka does to a treadmill, all of it, and how that is made sure of.</span>
			</li>
			<li>
				<a href={LINKS.protocol}>docs/PROTOCOL.md</a>
				<span>What the addon saves for the companion, and what the companion writes back.</span>
			</li>
			<li>
				<a href={LINKS.hardware}>docs/HARDWARE.md</a>
				<span>
					What is known about reading the Strol 2E and other treadmills, and what still needs confirming on a real unit.
				</span>
			</li>
			<li>
				<a href={LINKS.troubleshooting}>docs/TROUBLESHOOTING.md</a>
				<span>When a treadmill is not found, or a walk is not filed under your character.</span>
			</li>
			<li>
				<a href={resolve('safety/')}>Safety</a>
				<span>What Walka is and is not, what to do before you walk, and what has and has not been verified.</span>
			</li>
			<li>
				<a href={resolve('faq/')}>FAQ</a>
				<span>Short answers to common questions.</span>
			</li>
			<li>
				<a href={LINKS.disclaimer}>The disclaimer</a>
				<span>The whole of it.</span>
			</li>
		</ul>
	</section>
</Article>

<style>
	/* ---- the hero's second line: the standing warning, smaller ---------- */
	.risk {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		gap: 0.7rem;
		max-width: 36rem;
		margin-top: 0.35rem;
		color: var(--ink-2);
		font-size: var(--text-small);
		line-height: 1.6;
	}

	.risk-icon {
		margin-top: 0.1rem;
		color: var(--warn);
	}

	/* ---- the column ---------------------------------------------------------
	   Text keeps to a comfortable line; a drawing or a picture marked .wide
	   takes the whole column. (min-width: a table or a row of pictures that
	   is wider than a phone then scrolls in its own box, not the page.) */
	section {
		max-width: none;
		min-width: 0;
	}

	section > :global(*) {
		max-width: var(--measure);
	}

	section > .wide {
		max-width: none;
		margin-block: clamp(2rem, 4.5vw, 3rem);
	}

	section > figure.wide + :global(h3) {
		margin-top: clamp(2.5rem, 5vw, 3.25rem);
	}

	/* a heading straight under the section's heading */
	h2 + h3 {
		margin-top: 1.4em;
	}

	/* ---- the two pieces ------------------------------------------------------ */
	.pieces {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
		margin-block: 1.6rem;
		padding: 0;
	}

	.pieces > li {
		display: grid;
		align-content: start;
		gap: 0.35rem;
		margin: 0;
		padding: 1.4rem 1.4rem 1.5rem;
		border: 1px solid var(--line);
		border-top: 2px solid var(--gold-soft);
		border-radius: var(--radius-s) var(--radius-s) var(--radius) var(--radius);
		background: var(--surface);
	}

	.pieces > li::before {
		content: none;
	}

	.piece-icon {
		margin-bottom: 0.6rem;
		color: var(--gold);
	}

	.pieces h3 {
		margin: 0;
	}

	.pieces h3 + p {
		margin-top: 0.3rem;
		font-size: var(--text-small);
		line-height: 1.6;
	}

	/* ---- the three steps of the signal: numbered as the drawing numbers them - */
	.round {
		padding-left: 2.5rem;
		list-style: none;
		counter-reset: round;
	}

	.round > li {
		position: relative;
		counter-increment: round;
	}

	.round > li + li {
		margin-top: 0.8em;
	}

	.round > li::before,
	.round > li::after {
		position: absolute;
		top: 0.34rem;
		left: -2.3rem;
		width: 1.0625rem;
		height: 1.0625rem;
	}

	.round > li::before {
		content: '';
		border: 1.25px solid var(--gold);
		transform: rotate(45deg);
	}

	.round > li::after {
		content: counter(round);
		color: var(--gold);
		font: 700 0.6875rem/1.0625rem var(--font-text);
		text-align: center;
	}

	/* the one sentence of a section to remember */
	.pledge {
		margin-block: 1.6em;
		padding: 0.15rem 0 0.15rem 1.15rem;
		border-left: 2px solid var(--gold-soft);
		color: var(--ink);
		font-size: var(--text-lede);
		line-height: 1.5;
	}

	/* ---- get started ----------------------------------------------------------- */
	.steps > li > h3 + p {
		margin-top: 0;
	}

	/* ---- small things inside the text ---------------------------------------- */
	/* A command stays in one piece; a long file name may break. */
	code {
		white-space: nowrap;
	}

	code.long {
		white-space: normal;
	}

	/* ---- tables ---------------------------------------------------------------- */
	.commands tbody th {
		font-weight: 400;
		line-height: 1.9;
	}

	@media (min-width: 36.01rem) {
		.commands tbody th {
			white-space: nowrap;
		}
	}

	.on-it tbody th {
		white-space: nowrap;
	}

	/* the one row that is a line on the picture, not a tile */
	.on-it th em {
		font-weight: 400;
	}

	/* On a phone the two tables with long words in them put each row's two
	   cells under one another, so nothing has to be squeezed or scrolled. */
	@media (max-width: 36rem) {
		.stack table,
		.stack tbody,
		.stack tr,
		.stack tbody th,
		.stack td {
			display: block;
		}

		.stack thead {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}

		.stack tr {
			padding: 0.85rem 1rem 0.9rem;
			border-bottom: 1px solid var(--line);
		}

		.stack tr:last-child {
			border-bottom: 0;
		}

		.stack tbody th,
		.stack td {
			padding: 0;
			border: 0;
		}

		.stack td {
			margin-top: 0.2rem;
		}

		.on-it tbody th {
			white-space: normal;
		}
	}

	/* ---- the road on the picture: the words, and the tile they describe ------- */
	.road {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 16.5rem;
		align-items: start;
		gap: 2rem clamp(2rem, 4vw, 3.5rem);
	}

	section > .road {
		margin-block: 1.6rem clamp(1.75rem, 4vw, 2.5rem);
	}

	.road-detail {
		margin-top: 0.3rem;
	}

	/* The whole picture is 1080 wide; the tile is 426 by 578 of it, 48 from
	   the left and 628 from the top. */
	.detail {
		aspect-ratio: 426 / 578;
		overflow: hidden;
		border-radius: 6px;
		box-shadow:
			0 18px 40px -20px var(--shadow),
			0 0 0 1px var(--line);
	}

	.detail :global(picture) {
		width: 253.52%;
		max-width: none;
		margin: -147.42% 0 0 -11.27%;
	}

	.road-detail figcaption {
		margin-top: 0.9rem;
		color: var(--ink-3);
		font-size: var(--text-fine);
		text-align: center;
	}

	@media (max-width: 70rem) {
		.road {
			grid-template-columns: 1fr;
		}

		.road-detail {
			width: min(20rem, 100%);
			margin-inline: auto;
		}
	}

	/* ---- where to read more: a list of doors ---------------------------------- */
	.reading {
		padding: 0;
		border-top: 1px solid var(--line);
	}

	.reading > li {
		display: grid;
		grid-template-columns: 11.5rem minmax(0, 1fr);
		gap: 0.15rem 1.5rem;
		margin: 0;
		padding: 0.85rem 0;
		border-bottom: 1px solid var(--line);
	}

	.reading > li::before {
		content: none;
	}

	.reading a {
		font-weight: 600;
	}

	.reading span {
		font-size: var(--text-small);
		line-height: 1.6;
	}

	@media (max-width: 36rem) {
		.pieces {
			grid-template-columns: 1fr;
		}

		.reading > li {
			grid-template-columns: 1fr;
		}
	}
</style>
