// Who is signed in, and what the account pages need to know about them.
//
// One of these is true at any time (account.where):
//
//   off          the site has no accounts (nothing was set at build time)
//   starting     asking the database
//   unavailable  the database does not answer: the account pages say so,
//                and the rest of the site works as it always does
//   out          nobody is signed in
//   in           somebody is

import type { Session } from '@supabase/supabase-js';
import { forgetDiary } from '#lib/food/local.ts';
import { mustAgree, TERMS_VERSION } from '#lib/terms.ts';
import { database, KEPT_AS, within } from './client.ts';
import { ACCOUNTS, type Way } from './config.ts';
import type { Profile } from './types.ts';

export type Where = 'off' | 'starting' | 'unavailable' | 'out' | 'in';

/** What went wrong, in plain words. */
export function say(error: unknown): string {
	const text = String((error as { message?: string })?.message ?? error ?? '');
	if (/only request this after|security purposes/i.test(text)) return 'A code went to this address less than a minute ago. Use that one, or wait a minute and ask for a new one.';
	if (/rate limit|too many|over_email_send/i.test(text)) return 'Too many tries in a short time. Wait a few minutes and try again.';
	if (/expired|invalid.*(otp|token)|otp.*invalid/i.test(text)) return 'That code is not right, or it is too old. Ask for a new one.';
	if (/not free|profiles_handle_key/i.test(text)) return 'That name is not free: somebody has it, or had it in the last 90 days, or it is one the site keeps to itself (a name with "walka" in it, for one).';
	if (/display_name/i.test(text)) return 'That name cannot be shown: use plain letters, and not a name the site itself could have.';
	if (/only after you have agreed/i.test(text)) return 'Body and food numbers are kept only after you have agreed to that.';
	if (/cannot be below zero/i.test(text)) return 'With these body numbers, a goal below zero is not offered here.';
	if (/days to come|day to come/i.test(text)) return 'That is a day to come.';
	if (/walks_one_start/i.test(text)) return 'There is already a walk that starts at that moment.';
	if (/violates check constraint|out of range|invalid input/i.test(text)) return 'One of these numbers is outside what Walka takes.';
	if (/row-level security|permission denied/i.test(text)) return 'That is not yours to change.';
	if (/failed to fetch|networkerror|load failed|no answer in time/i.test(text)) return 'No answer from the database. Check your connection and try again.';
	if (/for adults/i.test(text)) return 'Walka is for adults.';
	if (/room for/i.test(text)) return text;
	return text ? `That did not work: ${text}` : 'That did not work.';
}

/**
 * Nothing of the food diary stays on this device: its copy (entries, foods,
 * body numbers, what was not sent yet) and the small marks it kept. Called
 * whenever nobody is signed in any more, and when the agreement to keep
 * body and food data is not there (any more).
 */
async function forgetHere(): Promise<void> {
	// (it never takes longer than a few seconds: see there)
	await forgetDiary().catch(() => {});
	try {
		localStorage.removeItem('walka-food-quiet');
		for (const key of Object.keys(sessionStorage)) if (key.startsWith('walka-food-')) sessionStorage.removeItem(key);
	} catch {
		// no storage: nothing was kept
	}
}

/**
 * Lets go of a sign-in that the service no longer has: the account was
 * deleted, here or on another device. There is nothing left there to sign
 * out of, and asking would only be refused (a "403" in the browser's
 * console). So what this browser holds of the sign-in is taken away first;
 * the library then finds nothing to ask about, and only says "signed out" -
 * to this tab and to the others.
 *
 * (Where a browser gives the library no local storage, the sign-in is kept
 * in memory, which this cannot reach: there the library still asks once,
 * and is refused. Nothing else is different.)
 */
async function letGo(db: { auth: { signOut(options: { scope: 'local' }): Promise<unknown> } }): Promise<void> {
	try {
		localStorage.removeItem(KEPT_AS);
	} catch {
		// no local storage: see above
	}
	await db.auth.signOut({ scope: 'local' }).catch(() => {});
}

/** The sign-in service says that the account, or this sign-in, is not there (any more). */
const saysGone = (error: unknown) => [401, 403, 404].includes((error as { status?: number })?.status ?? 0);

/** One place where this account is signed in, as my_sign_ins() gives it. */
export type SignIn = { id: string; began_at: string; renewed_at: string; user_agent: string | null; ip: string | null; this_one: boolean };

class Account {
	where = $state<Where>(ACCOUNTS.on ? 'starting' : 'off');
	userId = $state<string | null>(null);
	email = $state<string | null>(null);
	/** The person's row in "profiles". It is made at their first step in, not before. */
	profile = $state<Profile | null>(null);
	/** True once the profile has been asked for (it may still be null: a new account). */
	asked = $state(false);
	/** Why signing in through another site did not go through, if it did not: that site's own words. */
	returned = $state('');
	/** If the site's owner has taken this person's public page down: why. */
	held = $state<string | null>(null);
	/** "Not now" was the answer to the terms of use: the account page opens all the same, and no other. */
	notNow = $state(false);
	/** ... and then they were asked for after all, with a press on that page. */
	readNow = false;
	/** The terms of use have changed, and this person has not agreed to them yet. */
	get mustAgree(): boolean {
		return mustAgree(this.profile);
	}

	#started = false;

	/** Called by the account pages when they open. The public pages never call it. */
	async start(): Promise<void> {
		if (!ACCOUNTS.on || this.#started) return;
		this.#started = true;
		// Coming back from Discord, Google or GitHub without having said yes
		// there: the address says so. The page says it in a sentence, and the
		// address is put back to what it was.
		try {
			const came = new URLSearchParams(location.search || location.hash.replace(/^#/, '?'));
			if (came.get('error')) {
				this.returned = came.get('error') === 'access_denied' ? 'Signing in was not finished: the other site was not told yes.' : `Signing in was not finished. The other site says: ${(came.get('error_description') ?? came.get('error') ?? '').slice(0, 200)}`;
				history.replaceState(history.state, '', location.pathname);
			}
		} catch {
			// no address to read
		}
		try {
			const db = await database();
			// Is the database there? A free project is put to sleep when it is
			// not used, and then it answers late or not at all.
			const { error } = await within(8000, db.rpc('ping'));
			if (error) throw error;
			const { data } = await db.auth.getSession();
			await this.#took(data.session);
			// (not awaited inside the callback: the library asks for that)
			db.auth.onAuthStateChange((_event, session) => void setTimeout(() => this.#took(session), 0));
		} catch {
			this.where = 'unavailable';
		}
	}

	/** "Try again" on the page that says the database does not answer. */
	retry(): Promise<void> {
		this.#started = false;
		this.where = 'starting';
		return this.start();
	}

	async #took(session: Session | null): Promise<void> {
		if (!session) {
			await forgetHere();
			this.userId = this.email = this.profile = this.held = null;
			this.asked = this.notNow = false;
			this.where = 'out';
			return;
		}
		const same = this.userId === session.user.id;
		this.userId = session.user.id;
		this.email = session.user.email ?? null;
		this.where = 'in';
		if (!same || !this.asked) await this.loadProfile();
	}

	async loadProfile(): Promise<void> {
		if (!this.userId) return;
		const db = await database();
		const { data, error } = await db.from('profiles').select('*').eq('user_id', this.userId).maybeSingle();
		if (error) throw error;
		if (!data) {
			// No row: a new account - or one that was deleted on another device
			// while this one still held its sign-in. The sign-in service knows.
			// (Only its saying so counts. No answer at all - no connection, a
			// fault there - is not a reason to sign anybody out.)
			const { error: answer } = await db.auth.getUser();
			if (answer && saysGone(answer)) {
				await letGo(db);
				await this.#took(null);
				return;
			}
		}
		this.profile = data as Profile | null;
		this.asked = true;
		// without the agreement, nothing of the diary is kept here either
		if (!this.profile?.body_food_consent_at) await forgetHere();
		const { data: hold } = await db.from('profile_holds').select('reason').maybeSingle();
		this.held = (hold as { reason: string } | null)?.reason ?? null;
	}

	/**
	 * Where signing in comes back to: the page it was asked from (the account
	 * page, or the food diary - which, put on a phone's home screen, must come
	 * back to itself). Without what was after the "?" or the "#".
	 */
	#back(): string {
		return location.origin + location.pathname;
	}

	/** Sends a six-digit code to the address. */
	async sendCode(email: string): Promise<void> {
		const db = await database();
		const { error } = await db.auth.signInWithOtp({ email, options: { shouldCreateUser: true, emailRedirectTo: this.#back() } });
		if (error) throw error;
	}

	async useCode(email: string, code: string): Promise<void> {
		const db = await database();
		const { data, error } = await db.auth.verifyOtp({ email, token: code.replace(/\D/g, ''), type: 'email' });
		if (error) throw error;
		await this.#took(data.session);
	}

	/** Leaves for the other site (Discord, Google, GitHub), which sends the visitor back. */
	async signInWith(way: Exclude<Way, 'email'>): Promise<void> {
		const db = await database();
		const { error } = await db.auth.signInWithOAuth({ provider: way, options: { redirectTo: this.#back() } });
		if (error) throw error;
	}

	/**
	 * Signs out. `local`: this browser only. `others`: every other browser and
	 * every Walka signed in to this account, and this browser stays signed in.
	 * `global`: all of them, this browser too. Walka hears of it when it next
	 * renews its sign-in - within the hour - and says that it is no longer
	 * signed in.
	 */
	async signOut(scope: 'local' | 'others' | 'global' = 'local'): Promise<void> {
		const db = await database();
		const { error } = await db.auth.signOut({ scope });
		if (error && scope !== 'local') throw error;
		if (scope !== 'others') await this.#took(null);
	}

	/**
	 * Where this account is signed in: each browser, and each computer where
	 * Walka is signed in. Null when the database does not have that question
	 * yet (supabase/migrations/20261125000000_sign_ins.sql was not applied).
	 */
	async signIns(): Promise<SignIn[] | null> {
		const db = await database();
		const { data, error } = await db.rpc('my_sign_ins');
		if (error) {
			if (error.code === 'PGRST202' || /could not find the function/i.test(error.message)) return null;
			throw error;
		}
		return (data ?? []) as SignIn[];
	}

	/** Ends one sign-in of this account: a browser, or a computer where Walka is signed in. */
	async endSignIn(id: string): Promise<void> {
		const db = await database();
		const { error } = await db.rpc('end_sign_in', { sign_in: id });
		if (error) throw error;
	}

	/** The first step in: "I am 18 or older, I agree to the terms of use ..." Makes the profile row. */
	async begin(): Promise<void> {
		const db = await database();
		const row = { user_id: this.userId, adult_confirmed_at: new Date().toISOString() };
		const add = (more: { terms_version?: string }) => db.from('profiles').upsert({ ...row, ...more }, { onConflict: 'user_id' }).select().single();
		let { data, error } = await add({ terms_version: TERMS_VERSION });
		// The database has no such column yet (supabase/migrations/20261228000000_terms.sql
		// was not applied): the account opens, and is asked again once it has.
		if (error?.code === 'PGRST204') ({ data, error } = await add({}));
		if (error) throw error;
		this.profile = data as Profile;
	}

	/** "I agree to the terms of use", from an account that is there already. The database notes when. */
	async agreeToTerms(): Promise<void> {
		const db = await database();
		const { data, error } = await db.from('profiles').update({ terms_version: TERMS_VERSION }).eq('user_id', this.userId).select().single();
		if (error) throw error;
		this.profile = data as Profile;
		this.notNow = false;
	}

	async saveProfile(change: Partial<Pick<Profile, 'handle' | 'display_name' | 'is_public' | 'show_days' | 'show_steps' | 'show_walks' | 'units'>>): Promise<void> {
		const db = await database();
		const { data, error } = await db.from('profiles').update(change).eq('user_id', this.userId).select().single();
		if (error) throw error;
		this.profile = data as Profile;
	}

	/** "Keep my body numbers and my food diary in my account." The database notes when. */
	async agree(): Promise<void> {
		const db = await database();
		const { data, error } = await db.from('profiles').update({ body_food_consent_at: new Date().toISOString() }).eq('user_id', this.userId).select().single();
		if (error) throw error;
		this.profile = data as Profile;
	}

	/** Takes that back. The body numbers, the foods, the diary and the goal are deleted at once. */
	async withdraw(): Promise<void> {
		const db = await database();
		const { data, error } = await db.from('profiles').update({ body_food_consent_at: null }).eq('user_id', this.userId).select().single();
		if (error) throw error;
		await forgetHere();
		this.profile = data as Profile;
	}

	/** Deletes the account and every row with it. There is no way back. */
	async remove(): Promise<void> {
		const db = await database();
		const { error } = await db.rpc('delete_my_account');
		if (error) throw error;
		await letGo(db);
		await this.#took(null);
	}
}

export const account = new Account();
