// All persistent state lives in localStorage under one key.
// Shape: { totalPoints, best: { [categoryId]: number },
//          daily: { lastCompleted: 'YYYY-MM-DD' | null, streak: number } }
const KEY = 'goat-trivia-quiz-v1'

const DEFAULTS = {
  totalPoints: 0,
  best: {},
  daily: { lastCompleted: null, streak: 0 },
}

export function loadStore() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { ...DEFAULTS }
    const parsed = JSON.parse(raw)
    return {
      totalPoints: typeof parsed.totalPoints === 'number' ? parsed.totalPoints : 0,
      best: parsed.best && typeof parsed.best === 'object' ? parsed.best : {},
      daily: {
        lastCompleted: parsed.daily?.lastCompleted ?? null,
        streak: typeof parsed.daily?.streak === 'number' ? parsed.daily.streak : 0,
      },
    }
  } catch {
    return { ...DEFAULTS }
  }
}

export function saveStore(store) {
  try {
    localStorage.setItem(KEY, JSON.stringify(store))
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
