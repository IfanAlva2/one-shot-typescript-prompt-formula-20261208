// One-Shot TypeScript Prompt Formula — entry for
// make.fun "One-Shot TypeScript Prompt Formula"
// (u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).
//
// The program holds the reusable prompt formula and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Before writing, it checks the formula against the gate the
// competition sets (1-1000 characters, not only whitespace) and
// against every section the judge's brief asks for. The checks
// only read the formula; they never change it.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FORMULA = `You are the staff TypeScript engineer for [APP]. Ship [FEATURE] in TypeScript on [STACK] - one pass, no follow-up fixes.

Non-negotiable:
1. Strict mode on. Type every function, input and output. Never use any, never cast through unknown, never write @ts-ignore, @ts-expect-error or a non-null assertion.
2. Handle every union in full. Check input where it enters the system - parse it, don't assert it.
3. Every failure returns a typed error value. Nothing throws a bare Error.
4. No dead code, no TODOs, no half-finished placeholders.
5. Keep data readonly, functions pure; no shared mutable state.

Prove it: tests for the happy path, each case in [EDGE CASES], and every error path. Then run tsc --noEmit, the linter and the test suite - all green, zero warnings. Never silence a check; fix the code.

Before you call it shipped: re-read the spec, re-run the whole gate, fix what fails, repeat until green. Then list files changed, test results, and the commands you ran with their output.`;

function checkFormula(text: string): string[] {
  const failures: string[] = [];
  if (text.length < 1 || text.length > 1000) {
    failures.push(`formula is ${text.length} characters; the gate needs 1-1000`);
  }
  if (text.trim().length === 0) {
    failures.push('formula is only whitespace');
  }
  if (!text.includes('staff TypeScript engineer')) {
    failures.push('formula never sets the agent role');
  }
  if (!text.includes('Strict mode on')) {
    failures.push('formula never demands strict typing');
  }
  if (!text.includes('Never use any')) {
    failures.push('formula never bans the escape hatches');
  }
  if (!text.includes('typed error value')) {
    failures.push('formula never demands typed error handling');
  }
  if (!text.includes('Prove it:')) {
    failures.push('formula never demands tests');
  }
  if (!text.includes('tsc --noEmit')) {
    failures.push('formula never names the build and lint gate');
  }
  if (!text.includes('Before you call it shipped')) {
    failures.push('formula never gives a verification loop');
  }
  if (!text.includes('list files changed')) {
    failures.push('formula never asks for proof of work');
  }
  for (const slot of ['[APP]', '[FEATURE]', '[STACK]', '[EDGE CASES]']) {
    if (!text.includes(slot)) {
      failures.push(`formula is missing the ${slot} placeholder`);
    }
  }
  return failures;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const failures = checkFormula(FORMULA);
if (failures.length > 0) {
  console.error(['main.ts: formula failed validation:', ...failures.map((f) => `  ${f}`)].join('\n'));
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), FORMULA, 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${FORMULA.length} characters)`);
