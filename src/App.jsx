import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  CATEGORIES,
  QUESTION_TIME,
  BLITZ_TIME,
  POINTS_PER_CORRECT,
  GAME_LENGTH,
} from './data/questions.js'
import {
  loadStore,
  recordGame,
  recordDailyCompletion,
  dailyQuestions,
  todayStr,
} from './lib/storage.js'

const YOUTUBE_URL = 'https://www.youtube.com/@GOATTrivia-e6d'

// GOAT rank ladder — derived from totalPoints, never stored.
export const RANKS = [
  { name: 'Rookie', icon: '🌱', min: 0 },
  { name: 'Pro', icon: '⚽', min: 200 },
  { name: 'Star', icon: '⭐', min: 500 },
  { name: 'Legend', icon: '👑', min: 1000 },
  { name: 'GOAT', icon: '🐐', min: 2000 },
]
export function rankFor(points) {
  let idx = 0
  for (let i = 0; i < RANKS.length; i++) if (points >= RANKS[i].min) idx = i
  const current = RANKS[idx]
  const next = RANKS[idx + 1] || null
  const progress = next
    ? Math.min(100, Math.round(((points - current.min) / (next.min - current.min)) * 100))
    : 100
  return { current, next, progress, toGo: next ? next.min - points : 0, idx }
}

function sample(pool, n) {
  const idx = pool.map((_, i) => i)
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[idx[i], idx[j]] = [idx[j], idx[i]]
  }
  return idx.slice(0, n).map((i) => pool[i])
}

export default function App() {
  const [store, setStore] = useState(loadStore)
  const [screen, setScreen] = useState('home') // home | quiz | result
  const [activeCat, setActiveCat] = useState(null)
  const [result, setResult] = useState(null)

  const startGame = (cat) => {
    setResult(null)
    setActiveCat(cat)
    setScreen('quiz')
  }

  const finishGame = ({ category, score, total, pointsEarned, review }) => {
    let next = recordGame(store, category.id, score, pointsEarned)
    let streakInfo = null
    if (category.mode === 'daily') {
      const rec = recordDailyCompletion(next)
      next = rec.store
      streakInfo = { streak: next.daily.streak, counted: rec.streakCounted }
    }
    setStore(next)
    setResult({ category, score, total, pointsEarned, review, streakInfo })
    setScreen('result')
  }

  return (
    <div className="app">
      <div className="pitch-lines" aria-hidden="true" />
      {screen === 'home' && <Home store={store} onPlay={startGame} />}
      {screen === 'quiz' && activeCat && (
        <Quiz
          key={`${activeCat.id}-${Date.now()}`}
          category={activeCat}
          dailyStreak={store.daily.streak}
          onFinish={finishGame}
          onQuit={() => setScreen('home')}
        />
      )}
      {screen === 'result' && result && (
        <Result
          result={result}
          store={store}
          onReplay={() => startGame(result.category)}
          onHome={() => setScreen('home')}
        />
      )}
      <footer className="footer">
        <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">
          ▶ Watch GOAT Trivia on YouTube
        </a>
        <span className="footer-note">New football stories &amp; quizzes every week</span>
      </footer>
    </div>
  )
}

function RankCard({ points }) {
  const r = rankFor(points)
  return (
    <div className="rank-card">
      <div className="rank-main">
        <span className="rank-icon">{r.current.icon}</span>
        <div className="rank-text">
          <span className="rank-name">{r.current.name}</span>
          <span className="rank-sub">
            {r.next
              ? `${r.toGo} pts to ${r.next.name} ${r.next.icon}`
              : 'Top rank — you are the GOAT 🐐'}
          </span>
        </div>
        <span className="rank-pts">{points} pts</span>
      </div>
      <div className="rank-track">
        <div className="rank-fill" style={{ width: `${r.progress}%` }} />
      </div>
      <div
        className="rank-ladder"
        style={{ '--ladder-fill': `${(r.idx / (RANKS.length - 1)) * 100}%` }}
      >
        {RANKS.map((rank, i) => (
          <span
            key={rank.name}
            className={`rank-step ${i < r.idx ? 'rank-step-done' : ''} ${i === r.idx ? 'rank-step-on' : ''}`}
          >
            <span className="rank-dot">{rank.icon}</span>
            <span className="rank-step-name">{rank.name}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function Home({ store, onPlay }) {
  const dailyDoneToday = store.daily.lastCompleted === todayStr()
  const featured = CATEGORIES.filter((c) => c.mode !== 'normal')
  const pools = CATEGORIES.filter((c) => c.mode === 'normal')
  const totalQuestions = pools.reduce((a, c) => a + c.questions.length, 0)

  const bestLine = (cat) => {
    const best = store.best[cat.id]
    if (best == null) return null
    return `Best: ${best}/${cat.mode === 'daily' ? 5 : GAME_LENGTH}`
  }

  return (
    <main className="home">
      <header className="hero">
        <div className="hero-emblem" aria-hidden="true">
          <span className="hero-emblem-emoji">🐐</span>
        </div>
        <div className="hero-badge">⚽ GOAT TRIVIA</div>
        <h1>
          Are you the <span className="gold">GOAT</span> of football trivia?
        </h1>
        <p className="hero-sub">
          {totalQuestions.toLocaleString()} questions. Eight arenas, a daily
          challenge and a 60-second blitz. One crown.
        </p>
      </header>

      <RankCard points={store.totalPoints} />

      <div className="stat-strip">
        <div className="stat">
          <span className="stat-num">{store.totalPoints}</span>
          <span className="stat-label">GOAT Points</span>
        </div>
        <div className="stat">
          <span className="stat-num">🔥 {store.daily.streak}</span>
          <span className="stat-label">Day Streak</span>
        </div>
        <div className="stat">
          <span className="stat-num">{totalQuestions.toLocaleString()}</span>
          <span className="stat-label">Questions</span>
        </div>
      </div>

      <InstallButton />

      <section className="featured">
        {featured.map((cat) => (
          <button
            key={cat.id}
            className={`feature-card feature-${cat.mode}`}
            style={{ '--accent': cat.accent }}
            onClick={() => onPlay(cat)}
          >
            <span className="card-icon">{cat.icon}</span>
            <span className="card-body">
              <span className="card-name">{cat.name}</span>
              <span className="card-tag">{cat.tagline}</span>
              <span className="card-meta">
                {cat.mode === 'blitz'
                  ? `${GAME_LENGTH} questions from the full bank · 60 seconds`
                  : '5 questions · new every day'}
                {bestLine(cat) && ` · ${bestLine(cat)}`}
                {cat.mode === 'daily' && dailyDoneToday && ' · ✅ Done today'}
              </span>
            </span>
            <span className="card-arrow">→</span>
          </button>
        ))}
      </section>

      <h2 className="section-title">Choose your arena</h2>
      <section className="tile-grid">
        {pools.map((cat) => (
          <button
            key={cat.id}
            className="tile"
            style={{ '--accent': cat.accent }}
            onClick={() => onPlay(cat)}
          >
            <span className="tile-icon">{cat.icon}</span>
            <span className="tile-name">{cat.name}</span>
            <span className="tile-tag">{cat.tagline}</span>
            <span className="tile-meta">
              {cat.questions.length} questions · play {GAME_LENGTH}
              {bestLine(cat) && (
                <>
                  <br />
                  {bestLine(cat)}
                </>
              )}
            </span>
          </button>
        ))}
      </section>
    </main>
  )
}

function isStandalone() {
  try {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    )
  } catch {
    return false
  }
}

function detectPlatform() {
  try {
    const ua = window.navigator.userAgent || ''
    if (/iphone|ipad|ipod/i.test(ua)) return 'ios'
    if (/macintosh/i.test(ua) && window.navigator.maxTouchPoints > 1) return 'ios'
    return 'android'
  } catch {
    return 'android'
  }
}

function InstallButton() {
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [installed, setInstalled] = useState(isStandalone)
  const [showHelp, setShowHelp] = useState(false)
  const platform = useMemo(detectPlatform, [])

  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
    }
    const onInstalled = () => {
      setInstalled(true)
      setDeferredPrompt(null)
    }
    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  if (installed) return null

  const handleClick = async () => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt()
        const choice = await deferredPrompt.userChoice
        if (choice && choice.outcome === 'accepted') setDeferredPrompt(null)
      } catch {
        setShowHelp(true)
      }
    } else {
      setShowHelp((v) => !v)
    }
  }

  return (
    <div className="install-wrap">
      <button className="install-btn" onClick={handleClick}>
        📲 Install App
        <span className="install-btn-sub">Play offline — free, no sign-up</span>
      </button>
      {showHelp && !deferredPrompt && (
        <div className="install-help" role="note">
          {platform === 'ios' ? (
            <p>
              On iPhone/iPad: tap the <strong>Share</strong> button in Safari,
              then <strong>“Add to Home Screen”</strong>.
            </p>
          ) : (
            <p>
              On Android: tap the <strong>⋮ menu</strong> in Chrome, then{' '}
              <strong>“Install app”</strong> or{' '}
              <strong>“Add to Home screen”</strong>.
            </p>
          )}
        </div>
      )}
    </div>
  )
}

function TimerRing({ timeLeft, total }) {
  const R = 15.5
  const C = 2 * Math.PI * R
  const frac = Math.max(0, timeLeft / total)
  return (
    <div className={`timer-ring ${timeLeft <= 5 ? 'timer-ring-low' : ''}`} aria-label={`${timeLeft} seconds left`}>
      <svg viewBox="0 0 36 36" className="timer-ring-svg">
        <circle className="timer-ring-bg" cx="18" cy="18" r={R} />
        <circle
          className="timer-ring-fg"
          cx="18"
          cy="18"
          r={R}
          strokeDasharray={C}
          strokeDashoffset={C * (1 - frac)}
        />
      </svg>
      <span className="timer-ring-num">{timeLeft}</span>
    </div>
  )
}

function Quiz({ category, dailyStreak, onFinish, onQuit }) {
  const questions = useMemo(() => {
    if (category.mode === 'daily') return dailyQuestions(category.questions, 5)
    return sample(category.questions, GAME_LENGTH)
  }, [category])

  const isBlitz = category.mode === 'blitz'
  const isDaily = category.mode === 'daily'
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [review, setReview] = useState([])
  const [timeLeft, setTimeLeft] = useState(isBlitz ? BLITZ_TIME : QUESTION_TIME)
  const [flash, setFlash] = useState(null)
  const finishedRef = useRef(false)
  const stateRef = useRef({ score: 0, review: [] })
  stateRef.current = { score, review }

  const question = questions[index]
  const answered = selected !== null

  const finish = useCallback(
    (finalScore, finalReview) => {
      if (finishedRef.current) return
      finishedRef.current = true
      onFinish({
        category,
        score: finalScore,
        total: questions.length,
        pointsEarned: finalScore * POINTS_PER_CORRECT,
        review: finalReview,
      })
    },
    [category, onFinish, questions.length]
  )

  const answerBlitz = (optIdx) => {
    if (finishedRef.current) return
    const correct = optIdx === question.answer
    const newScore = correct ? score + 1 : score
    const entry = { q: question, picked: optIdx, correct }
    const newReview = [...review, entry]
    setScore(newScore)
    setReview(newReview)
    setFlash(correct ? 'right' : 'wrong')
    window.setTimeout(() => {
      setFlash(null)
      if (index + 1 >= questions.length) finish(newScore, newReview)
      else setIndex(index + 1)
    }, 350)
  }

  const answerNormal = (optIdx) => {
    if (answered || finishedRef.current) return
    const correct = optIdx === question.answer
    if (correct) setScore(score + 1)
    setReview([...review, { q: question, picked: optIdx, correct }])
    setSelected(optIdx)
  }

  const nextNormal = () => {
    if (index + 1 >= questions.length) {
      finish(stateRef.current.score, stateRef.current.review)
    } else {
      setIndex(index + 1)
      setSelected(null)
      setTimeLeft(QUESTION_TIME)
    }
  }

  useEffect(() => {
    if (finishedRef.current) return
    if (!isBlitz && answered) return
    if (timeLeft <= 0) {
      if (isBlitz) {
        finish(stateRef.current.score, stateRef.current.review)
      } else {
        answerNormal(-1)
      }
      return
    }
    const t = window.setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, answered, isBlitz, index])

  const progress = ((index + (answered && !isBlitz ? 1 : 0)) / questions.length) * 100
  const timerTotal = isBlitz ? BLITZ_TIME : QUESTION_TIME
  const timerPct = Math.max(0, (timeLeft / timerTotal) * 100)

  return (
    <main className="quiz" style={{ '--accent': category.accent }}>
      <div className="quiz-top">
        <button className="quit" onClick={onQuit} aria-label="Quit quiz">✕</button>
        <div className="quiz-cat">
          {category.icon} {category.name}
          {isDaily && <span className="streak-flame"> 🔥 {dailyStreak}</span>}
        </div>
        {isBlitz ? (
          <div className={`timer ${timeLeft <= 5 ? 'timer-low' : ''}`}>⏱ {timeLeft}s</div>
        ) : (
          <TimerRing timeLeft={timeLeft} total={QUESTION_TIME} />
        )}
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      {isBlitz && (
        <div className="timer-track">
          <div
            className={`timer-fill ${timeLeft <= 5 ? 'timer-fill-low' : ''}`}
            style={{ width: `${timerPct}%` }}
          />
        </div>
      )}

      <div className="q-meta">
        Question {index + 1} of {questions.length} · Score {score}
      </div>

      <div key={index} className="q-slide">
        <h2 className="q-text">{question.q}</h2>
        <div className="options">
          {question.options.map((opt, i) => {
            let cls = 'option'
            if (isBlitz) {
              if (flash && i === question.answer) cls += ' opt-correct'
            } else if (answered) {
              if (i === question.answer) cls += ' opt-correct pop'
              else if (i === selected) cls += ' opt-wrong shake'
              else cls += ' opt-dim'
            }
            return (
              <button
                key={i}
                className={cls}
                disabled={!isBlitz && answered}
                onClick={() => (isBlitz ? answerBlitz(i) : answerNormal(i))}
              >
                <span className="opt-letter">{'ABCD'[i]}</span>
                {opt}
              </button>
            )
          })}
        </div>
      </div>

      {flash && (
        <div className={`flash ${flash === 'right' ? 'flash-right' : 'flash-wrong'}`}>
          {flash === 'right' ? '✅ Correct! +10 GOAT points' : '❌ Wrong — explanations at the end'}
        </div>
      )}

      {!isBlitz && answered && (
        <div className="explain-box">
          <div className="explain-verdict">
            {selected === question.answer
              ? '✅ Correct! +10 GOAT points'
              : selected === -1
                ? '⏰ Time\u2019s up — counted as wrong.'
                : '❌ Not quite.'}
          </div>
          <p className="explain-text">{question.why}</p>
          <button className="btn-primary" onClick={nextNormal}>
            {index + 1 >= questions.length ? 'See Results →' : 'Next Question →'}
          </button>
        </div>
      )}
    </main>
  )
}

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        delay: `${((i * 13) % 14) / 10}s`,
        duration: `${2.4 + ((i * 7) % 10) / 8}s`,
        color: ['#fbbf24', '#22c55e', '#38bdf8', '#f472b6', '#f8fafc'][i % 5],
        round: i % 3 === 0,
      })),
    []
  )
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            background: p.color,
            borderRadius: p.round ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  )
}

function Result({ result, store, onReplay, onHome }) {
  const { category, score, total, pointsEarned, review, streakInfo } = result
  const pct = total ? Math.round((score / total) * 100) : 0
  const verdict =
    pct === 100
      ? '🐐 Perfect score — certified GOAT!'
      : pct >= 80
        ? '🏆 World-class knowledge!'
        : pct >= 50
          ? '👏 Solid — a true fan.'
          : pct >= 30
            ? '📚 Room to grow. Watch a few GOAT Trivia videos and retry!'
            : '⚽ Tough day at the office. The GOAT path starts with one retry!'
  const r = rankFor(store.totalPoints)

  return (
    <main className="result">
      {pct >= 80 && <Confetti />}
      <div className="hero-badge">{category.icon} {category.name}</div>
      <div className="score-medal">
        <h1 className="result-score">
          {score}<span className="result-total">/{total}</span>
        </h1>
      </div>
      <p className="result-verdict">{verdict}</p>

      <div className="stat-strip">
        <div className="stat">
          <span className="stat-num">+{pointsEarned}</span>
          <span className="stat-label">GOAT Points Earned</span>
        </div>
        <div className="stat">
          <span className="stat-num">{store.totalPoints}</span>
          <span className="stat-label">Total GOAT Points</span>
        </div>
        {streakInfo && (
          <div className="stat">
            <span className="stat-num">🔥 {streakInfo.streak}</span>
            <span className="stat-label">
              {streakInfo.counted ? 'Day Streak' : 'Day Streak (already counted today)'}
            </span>
          </div>
        )}
      </div>

      <div className="rank-card result-rank">
        <div className="rank-main">
          <span className="rank-icon">{r.current.icon}</span>
          <div className="rank-text">
            <span className="rank-name">{r.current.name}</span>
            <span className="rank-sub">
              {r.next ? `${r.toGo} pts to ${r.next.name} ${r.next.icon}` : 'Top rank reached 🐐'}
            </span>
          </div>
          <span className="rank-pts">{r.progress}%</span>
        </div>
        <div className="rank-track">
          <div className="rank-fill" style={{ width: `${r.progress}%` }} />
        </div>
      </div>

      <div className="result-actions">
        <button className="btn-primary" onClick={onReplay}>↻ Play Again</button>
        <button className="btn-ghost" onClick={onHome}>⌂ Home</button>
      </div>

      <section className="review">
        <h3>Review &amp; explanations</h3>
        {review.map((r2, i) => (
          <div key={i} className={`review-item ${r2.correct ? 'rev-right' : 'rev-wrong'}`}>
            <div className="review-q">
              {r2.correct ? '✅' : '❌'} {r2.q.q}
            </div>
            <div className="review-a">
              Correct answer: <strong>{r2.q.options[r2.q.answer]}</strong>
              {r2.picked >= 0 && !r2.correct && (
                <> · You picked: {r2.q.options[r2.picked]}</>
              )}
              {r2.picked === -1 && <> · You ran out of time</>}
            </div>
            <p className="review-why">{r2.q.why}</p>
          </div>
        ))}
        {category.mode === 'blitz' && review.length < total && (
          <p className="review-note">
            ⏱ Time ran out with {total - review.length} question
            {total - review.length === 1 ? '' : 's'} unanswered — unanswered questions score 0.
          </p>
        )}
      </section>
    </main>
  )
}
