// Who carries the mail written to the contact address (CONTACT: src/env.ts).
//
// The privacy page names the company behind that address, and works it out
// from the part after the "@": when the address changes, the page's words
// change with it. A domain that is not listed here is one the page cannot
// name anybody for, and scripts/verify.mjs refuses such a build when the site
// has accounts: add the domain, and what is true of it, first.
//
// What the build cannot know is said here by hand:
//
//  - simplelogin.com and its sister domains belong to SimpleLogin, a service
//    of Proton AG in Switzerland (https://simplelogin.io/privacy/).
//  - walka.dev is this site's own name, kept at Cloudflare, whose Email
//    Routing passes on the mail to privacy@walka.dev (since 28 December
//    2026). If the mail for walka.dev ever goes another way, change this
//    first: the build cannot see it.

export type MailService = { name: string; privacy: string };

const SIMPLELOGIN: MailService = {
	name: 'SimpleLogin, a service of Proton AG in Switzerland',
	privacy: 'https://simplelogin.io/privacy/'
};

const SERVICES: Record<string, MailService> = {
	'simplelogin.com': SIMPLELOGIN,
	'simplelogin.io': SIMPLELOGIN,
	'simplelogin.co': SIMPLELOGIN,
	'walka.dev': { name: 'Cloudflare', privacy: 'https://www.cloudflare.com/privacypolicy/' }
};

/** The service that receives mail for this address and passes it on - or null if it is not known here. */
export function mailServiceOf(address: string): MailService | null {
	const domain = address.slice(address.lastIndexOf('@') + 1).toLowerCase();
	return Object.hasOwn(SERVICES, domain) ? SERVICES[domain] : null;
}
