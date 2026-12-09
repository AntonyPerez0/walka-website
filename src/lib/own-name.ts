// The site's own name, and two facts that came with it.
//
// The build is told the address it is published at (SITE_URL: the deploy
// workflow asks GitHub Pages for it). When that is a name of the site's own
// - walka.dev - the privacy page and the FAQ say a few things that are true
// only then. Under GitHub's own address (a copy of the site, a trial) and in
// a local build there is no such name, and they are left out.
//
// What the build cannot know is said here by hand, and has to be changed by
// hand if it stops being true:
//
//  - WHO keeps the name, and what it does with the pages. The name is kept
//    at Cloudflare, with its "proxy" ON (since December 2026): every page
//    passes through Cloudflare on its way from GitHub, and Cloudflare puts
//    the script of Cloudflare Web Analytics into each, which counts page
//    views (COUNTED below). If the name moves away from Cloudflare, or the
//    proxy or Web Analytics is switched off there, the privacy page's and
//    the FAQ's paragraphs about it are no longer true.
//  - That the name was PROVED to Google (Search Console), which Google asks
//    for before its sign-in screen may say "Walka". Whoever has proved a
//    name is shown Google's counts of its own search results for it (how
//    often its pages were shown and clicked there). If that property is ever removed
//    at Google, the sentences about it go too.
// The README says all this too.

import { SITE_URL } from '$app/env/public';

/** "walka.dev" - or '' where the site has no name of its own. */
export const OWN_NAME: string = (() => {
	try {
		const host = new URL(SITE_URL).hostname;
		return host.endsWith('.github.io') ? '' : host;
	} catch {
		return '';
	}
})();

/** The company the name is registered at, whose name servers answer for it. */
export const NAME_KEPT_AT = 'Cloudflare';

/**
 * Whether page views are counted, by Cloudflare Web Analytics. Only on the
 * site's own name, which is passed through Cloudflare: a copy under GitHub's
 * own address, or a local build, never is, and has no such script.
 */
export const COUNTED: boolean = OWN_NAME !== '';

/** Where Cloudflare says what it does with what it receives. */
export const CLOUDFLARE_PRIVACY = 'https://www.cloudflare.com/privacypolicy/';
