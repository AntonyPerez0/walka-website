// Who the privacy page names as the carrier of mail to the contact address.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mailServiceOf } from '../src/lib/contact-mail.ts';

test('the company follows from the address', () => {
	assert.match(mailServiceOf('someone.word123@simplelogin.com')?.name ?? '', /SimpleLogin.*Proton AG/);
	assert.equal(mailServiceOf('privacy@walka.dev')?.name, 'Cloudflare');
	assert.equal(mailServiceOf('Privacy@Walka.Dev')?.name, 'Cloudflare', 'capitals do not matter');
});

test('an address nobody is known for names nobody', () => {
	for (const address of ['', 'privacy@example.org', 'privacy@mail.walka.dev', 'privacy@notwalka.dev', 'x@constructor']) {
		assert.equal(mailServiceOf(address), null, address);
	}
});
