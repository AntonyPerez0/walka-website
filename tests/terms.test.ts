// Who is asked to agree to the terms of use, and which version of them.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { mustAgree, TERMS_VERSION } from '../src/lib/terms.ts';

test('an account that has not agreed to these terms is asked', () => {
	assert.equal(mustAgree({ terms_version: null }), true, 'it only ever ticked "I have read"');
	assert.equal(mustAgree({ terms_version: '2020-01-01' }), true, 'it agreed to older ones');
});

test('an account that has agreed is not asked again', () => {
	assert.equal(mustAgree({ terms_version: TERMS_VERSION }), false);
	assert.equal(mustAgree({ terms_version: '2999-01-01' }), false, 'a page left open from before a change of the site');
});

test('nobody is asked whose answer could not be kept', () => {
	assert.equal(mustAgree(null), false, 'no account yet: its first step asks');
	assert.equal(mustAgree(undefined), false);
	assert.equal(mustAgree({}), false, 'the database has no such column yet');
});

test('the version is a day on which the terms page changed, or an earlier one', () => {
	assert.match(TERMS_VERSION, /^\d{4}-\d\d-\d\d$/);
	assert.equal(new Date(TERMS_VERSION).toISOString().slice(0, 10), TERMS_VERSION, 'a day that exists');
	const page = readFileSync(new URL('../src/routes/terms/+page.svelte', import.meta.url), 'utf8');
	const updated = page.match(/UPDATED = \{ iso: '(\d{4}-\d\d-\d\d)'/)?.[1];
	assert.ok(updated && TERMS_VERSION <= updated, `the terms page says it last changed on ${updated}`);
});
