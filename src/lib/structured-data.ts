// What search engines are told about the site and about Walka, as JSON-LD
// (schema.org): the site's name, who makes it, and the program - its systems,
// its price (none) and where to download it. Every fact here is one the
// pages say themselves; when they change, this follows. No ratings and no
// reviews: there are none to give.
//
// It needs full addresses, so it is only written when the build knows the
// site's (SITE_URL, src/env.ts) - as the canonical link is.

import { DOWNLOADS, LINKS, WALKA_REPO, WEBSITE_REPO } from './site.ts';

/** The parts that can be put on a page. */
export type Part = 'website' | 'organization' | 'software';

const DESCRIPTION =
	'Walk on your walking pad while you play World of Warcraft. Walka counts your steps, miles and calories. ' +
	'Free for Windows and Mac. An early version, and at your own risk.';

/** The JSON-LD for the given parts, or null when the site's address is not known. */
export function structuredData(siteUrl: string, parts: Part[]): object | null {
	if (!siteUrl || parts.length === 0) return null;
	const home = `${siteUrl}/`;
	const ids = {
		website: `${home}#website`,
		organization: `${home}#organization`,
		software: `${home}#software`
	};

	const all: Record<Part, object> = {
		website: {
			'@type': 'WebSite',
			'@id': ids.website,
			name: 'Walka',
			url: home,
			description: DESCRIPTION,
			inLanguage: 'en',
			publisher: { '@id': ids.organization }
		},
		organization: {
			'@type': 'Organization',
			'@id': ids.organization,
			name: 'Walka',
			url: home,
			logo: `${siteUrl}/icon-512.png`,
			sameAs: [WALKA_REPO, WEBSITE_REPO]
		},
		software: {
			'@type': 'SoftwareApplication',
			'@id': ids.software,
			name: 'Walka',
			url: home,
			description: DESCRIPTION,
			applicationCategory: 'HealthApplication',
			operatingSystem: 'Windows 10, Windows 11, macOS',
			isAccessibleForFree: true,
			offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
			downloadUrl: [DOWNLOADS.windows, DOWNLOADS.macAppleSilicon, DOWNLOADS.macIntel],
			installUrl: `${siteUrl}/downloads/`,
			license: LINKS.licence,
			image: `${siteUrl}/og.png`,
			publisher: { '@id': ids.organization }
		}
	};

	return { '@context': 'https://schema.org', '@graph': parts.map((part) => all[part]) };
}

/**
 * The JSON as it can stand inside a <script> element: a "<" in it is written
 * as <, so that no text in the data can close the element.
 */
export const forScript = (data: object): string => JSON.stringify(data).replace(/</g, '\\u003c');
