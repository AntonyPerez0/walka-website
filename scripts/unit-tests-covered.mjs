// npm run test:unit used to name every file. A test added later was skipped
// until someone remembered the list: tests/csv.test.ts and tests/stats.test.ts
// in d4561bd, tests/common.test.ts and tests/label.test.ts in 11f0ac2.
//
// The script has to be one glob, and that glob has to run every tests/*.test.ts
// except tests/database.test.ts (that one needs a live database):
//
//   node --test 'tests/!(database).test.ts'
//
// The quotes stay. npm runs the script with sh, and sh treats !( as a syntax
// error. Node is what expands the glob.
//
//   node scripts/unit-tests-covered.mjs
//   node scripts/unit-tests-covered.mjs "node --test tests/estimates.test.ts"

import { readFileSync, realpathSync } from 'node:fs';
import { glob } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

export const UNIT_GLOB = "node --test 'tests/!(database).test.ts'";

/** The file patterns `node --test` is given. Flags are not patterns. */
export function patternsOf(script) {
	const tokens = script.match(/'[^']*'|"[^"]*"|[^\s]+/g) ?? [];
	if (tokens[0] !== 'node') return [];
	const patterns = [];
	for (let i = 1; i < tokens.length; i++) {
		const token = tokens[i];
		if (token === '--test') continue;
		if (token.startsWith('-')) {
			if (!token.includes('=') && tokens[i + 1] && !tokens[i + 1].startsWith('-')) i++;
			continue;
		}
		patterns.push(token.replace(/^['"]|['"]$/g, ''));
	}
	return patterns;
}

async function expand(pattern) {
	const found = [];
	for await (const file of glob(pattern, { cwd: root })) found.push(file.split('\\').join('/'));
	return found;
}

/**
 * What is wrong with this `npm run test:unit` command, or null when it runs
 * every unit test file and not the database tests.
 */
export async function coverageProblem(script) {
	const patterns = patternsOf(script);
	if (patterns.length === 0) {
		return `npm run test:unit does not run node --test. Use ${UNIT_GLOB}`;
	}
	if (!patterns.some((pattern) => /[*?![]/.test(pattern))) {
		return `npm run test:unit names each test file, so a new file under tests/ is skipped. Use one glob (keep the quotes: npm runs the script with sh, and sh treats !( as a syntax error): ${UNIT_GLOB}`;
	}
	const selected = new Set((await Promise.all(patterns.map(expand))).flat());
	const database = 'tests/database.test.ts';
	if (selected.has(database)) {
		return `npm run test:unit runs ${database}, which needs a live database and is npm run test:database. Leave it out with: ${UNIT_GLOB}`;
	}
	const missed = (await expand('tests/*.test.ts')).filter((file) => file !== database && !selected.has(file)).sort();
	if (missed.length) {
		return `npm run test:unit does not run ${missed.join(', ')}. A file under tests/ that the script does not match never runs. Use one glob: ${UNIT_GLOB}`;
	}
	return null;
}

function startedDirectly() {
	const entry = process.argv[1];
	if (!entry) return false;
	try {
		return realpathSync(entry) === realpathSync(fileURLToPath(import.meta.url));
	} catch {
		return false;
	}
}

if (startedDirectly()) {
	const script = process.argv[2] ?? JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).scripts['test:unit'];
	const problem = await coverageProblem(script);
	if (problem) {
		console.error(problem);
		process.exit(1);
	}
}
