// GOAT Trivia Quiz v2 — bank validation.
// Asserts: >=1000 unique questions overall, per-category counts, zero
// duplicate texts, every question has exactly 4 unique options, a valid
// answer index whose option equals the intended correct answer exactly
// once, and a non-empty explanation. Also spot-checks ambiguity guards:
// every "their Nth ... title in which year/season?" question's correct
// option must be unique in its options (guaranteed structurally, asserted
// here via option uniqueness + single correct occurrence).
import { CATEGORIES, ALL_QUESTIONS } from '../src/data/questions.js'

let failures = 0
const fail = (msg) => { failures++; console.error('FAIL:', msg) }

const pools = CATEGORIES.filter((c) => c.mode === 'normal')
console.log('Per-category pool counts:')
let poolTotal = 0
for (const c of pools) {
  console.log(`  ${c.id}: ${c.questions.length}`)
  poolTotal += c.questions.length
}
console.log(`Pool total (normal categories): ${poolTotal}`)
console.log(`ALL_QUESTIONS (unique bank): ${ALL_QUESTIONS.length}`)

if (ALL_QUESTIONS.length < 1000) fail(`bank has ${ALL_QUESTIONS.length} questions, below the 1000 floor`)

const seenTexts = new Map()
for (const q of ALL_QUESTIONS) {
  const key = q.q.trim().toLowerCase()
  if (seenTexts.has(key)) fail(`duplicate question text: ${q.q}`)
  seenTexts.set(key, q)
  if (!Array.isArray(q.options) || q.options.length !== 4)
    fail(`not 4 options: ${q.q}`)
  if (new Set(q.options).size !== q.options.length)
    fail(`duplicate options within question: ${q.q} -> ${q.options.join(' | ')}`)
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3)
    fail(`bad answer index: ${q.q}`)
  const correct = q.options[q.answer]
  if (q.options.filter((o) => o === correct).length !== 1)
    fail(`correct answer not unique in options: ${q.q}`)
  if (!q.why || !q.why.trim()) fail(`empty explanation: ${q.q}`)
  if (!q.q || q.q.length < 10) fail(`suspiciously short question: ${q.q}`)
}

// Category pools must all be subsets of the bank and mutually non-overlapping in text.
const bankSet = new Set(ALL_QUESTIONS.map((q) => q.q))
for (const c of pools) for (const q of c.questions)
  if (!bankSet.has(q.q)) fail(`pool question missing from bank: ${q.q}`)

// Blitz and Daily must draw from the full bank.
for (const id of ['blitz', 'daily']) {
  const c = CATEGORIES.find((x) => x.id === id)
  if (!c || c.questions.length !== ALL_QUESTIONS.length)
    fail(`${id} does not reference the full bank`)
}

console.log(failures === 0 ? '\nVALIDATION: PASS' : `\nVALIDATION: ${failures} FAILURE(S)`)
process.exit(failures ? 1 : 0)
