// The unit tests pass on a laptop and still never run in CI unless the
// workflow says so. This fails when .github/workflows/site.yml has no step
// that runs them, and names the step to add.
//
//   node scripts/ci-runs-unit-tests.mjs
//
// scripts/verify.mjs calls the same check, so the step that already checks
// the built site fails too if the line is taken out.

import { readFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const workflowPath = fileURLToPath(new URL('../.github/workflows/site.yml', import.meta.url));

export const UNIT_TEST_STEP_FIX =
	'.github/workflows/site.yml: never runs `npm run test:unit`, so the unit tests do not run in CI. Add a step to the build job: `run: npm run test:unit`';

/** The problem with this workflow text, or null when a step runs the unit tests. */
export function unitTestStepProblem(workflow) {
	if (/^\s*run:\s*npm run test:unit\s*(?:#.*)?$/m.test(workflow)) return null;
	return UNIT_TEST_STEP_FIX;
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
	const problem = unitTestStepProblem(readFileSync(workflowPath, 'utf8'));
	if (problem) {
		console.error(problem);
		process.exit(1);
	}
}
