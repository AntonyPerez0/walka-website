// The version of the terms of use that an account has to have agreed to.
//
// It is a date: the day the terms (src/routes/terms/+page.svelte) last
// changed in a way that needs a new yes. Raise it, and everybody with an
// account is asked once, the next time they open it on this site
// (src/lib/components/account/AgreeAgain.svelte - whose list of what is new
// is written for this version, and changes with it). A change that needs no
// new yes - a clearer sentence, a mended link - changes the date on the
// page and not this one.
//
// The database keeps what was agreed to, and when
// (supabase/migrations/20261228000000_terms.sql). It takes no date later
// than tomorrow: publish a new version on its day, not before.
export const TERMS_VERSION = '2026-12-28';

/**
 * Does this person have to agree before their account opens? Not before the
 * account exists (its first step asks), and not where the database cannot
 * keep the answer yet: then the column is missing from the row, and asking
 * would ask for ever.
 */
export function mustAgree(profile: { terms_version?: string | null } | null | undefined): boolean {
	if (!profile || profile.terms_version === undefined) return false;
	// (both are written year first, so that comparing the words compares the dates)
	return (profile.terms_version ?? '') < TERMS_VERSION;
}
