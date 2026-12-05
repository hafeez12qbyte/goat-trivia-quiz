// All persistent state lives in localStorage under one key.
// Data shape: { totalPoints, best: { [categoryId]: number },
//               daily: { lastCompleted: 'YYYY-MM-DD' | null, streak: number } }
//
// TAMPER-EVIDENCE (honest limits): the value is stored wrapped as
// { data, sig }, where sig is a cyrb53 hash of the serialized data plus a
// static app salt. This is tamper-EVIDENT, not tamper-proof: there is no
// server and no secret — the salt ships in the public bundle, so a determined
// user with devtools can recompute a valid sig. What it does catch is casual
// edits (typing a bigger number into the raw JSON in devtools) and accidental
// corruption: if a wrapped store's sig does not match, the store is treated
// as tampered and reset to defaults instead of trusting the edited numbers.
//
// BACKWARD COMPATIBILITY: v1/v2 stored the RAW data shape with no wrapper.
// loadStore accepts that raw shape as-is (existing users keep their points
// and streak) and the next saveStore call re-saves it in the wrapped form.
const KEY = 'goat-trivia-quiz-v1'
const SALT = 'goat-trivia-quiz::integrity::v1'

const DEFAULTS = {
  totalPoints: 0,
  best: {},
  daily: { lastCompleted: null, streak: 0 },
}

/** cyrb53 — a fast, strong 53-bit non-cryptographic hash (public domain algorithm). */
function cyrb53(str, seed = 0) {
  let h1 = 0xdeadbeef ^ seed
  let h2 = 0x41c6ce57 ^ seed
  for (let i = 0, ch; i < str.length; i++) {
    ch = str.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0')
}

function sign(data) {
  return cyrb53(`${SALT}|${JSON.stringify(data)}`)
}

/** Coerce any parsed value into the canonical store shape (fixed key order,
 *  so the serialized form — and therefore the sig — is deterministic). */
function normalize(parsed) {
  if (!parsed || typeof parsed !== 'object') return { ...DEFAULTS }
  return {
    totalPoints: typeof parsed.totalPoints === 'number' ? parsed.totalPoints : 0,
    best: parsed.best && typeof parsed.best === 'object' ? parsed.best : {},
    daily: {
      lastCompleted: parsed.daily?.lastCompleted ?? null,
      streak: typeof parsed.daily?.streak === 'number' ? parsed.daily.streak : 0,
    },
  }
}

function isWrapped(parsed) {
  return (
    parsed != null &&
    typeof parsed === 'object' &&
    'data' in parsed &&
    typeof parsed.sig === 'string'
  )
}

export function loadStore() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { ...DEFAULTS }
    const parsed = JSON.parse(raw)
    if (isWrapped(parsed)) {
      const data = normalize(parsed.data)
      // Tampered or corrupted wrapped store: do not trust it, do not crash.
      if (sign(data) !== parsed.sig) return { ...DEFAULTS }
      return data
    }
    // Legacy raw shape (v1/v2, pre-integrity): accept intact.
    return normalize(parsed)
  } catch {
    return { ...DEFAULTS }
  }
}

export function saveStore(store) {
  try {
    const data = normalize(store)
    localStorage.setItem(KEY, JSON.stringify({ data, sig: sign(data) }))
  } catch {
    /* storage unavailable (private mode) — game still works in-memory */
  }
}

export function todayStr(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function yesterdayStr() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return todayStr(d)
}

/** Record a finished game: adds GOAT points, updates best score. Returns the new store. */
export function recordGame(store, categoryId, score, pointsEarned) {
  const next = {
    ...store,
    totalPoints: store.totalPoints + pointsEarned,
    best: { ...store.best },
    daily: { ...store.daily },
  }
  if (next.best[categoryId] == null || score > next.best[categoryId]) {
    next.best[categoryId] = score
  }
  saveStore(next)
  return next
}

/**
 * Record a Daily Quiz completion for streak purposes.
 * - Same day replay: streak unchanged.
 * - Yesterday was the last completion: streak + 1.
 * - Otherwise: streak restarts at 1.
 * Returns { store, streakCounted } — streakCounted is true only when this
 * completion moved/started the streak (i.e. first completion of the day).
 */
export function recordDailyCompletion(store) {
  const today = todayStr()
  const last = store.daily.lastCompleted
  if (last === today) return { store, streakCounted: false }
  const streak = last === yesterdayStr() ? store.daily.streak + 1 : 1
  const next = { ...store, daily: { lastCompleted: today, streak } }
  saveStore(next)
  return { store: next, streakCounted: true }
}

/**
 * Deterministic daily selection: hash the date string, seed a small PRNG,
 * shuffle the pool indices and take the first `count`.
 * Same date -> same 5 questions, on any device.
 */
export function dailyQuestions(pool, count = 5, date = new Date()) {
  const seedStr = todayStr(date)
  let h = 2166136261
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  let seed = h >>> 0
  const rand = () => {
    // mulberry32
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const idx = pool.map((_, i) => i)
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[idx[i], idx[j]] = [idx[j], idx[i]]
  }
  return idx.slice(0, count).map((i) => pool[i])
}
