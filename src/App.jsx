import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CATEGORIES, QUESTION_TIME, BLITZ_TIME, POINTS_PER_CORRECT } from './data/questions.js'
import {
  loadStore,
  recordGame,
  recordDailyCompletion,
  dailyQuestions,
  todayStr,
} from './lib/storage.js'

const YOUTUBE_URL = 'https://www.youtube.com/@GOATTrivia-e6d'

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
      {screen === 'home' && (
        <Home store={store} onPlay={startGame} />
      )}
      {screen === 'quiz' && activeCat && (
        <Quiz
          key={`${activeCat.id}-${Date.now()}`}
          category={activeCat}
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
        <a href={YOUTUBE_URL} target="_blank" rel="noreferrer">
          ▶ Watch GOAT Trivia on YouTube
        </a>
        <span className="footer-note">New football stories &amp; quizzes every week</span>
      </footer>
    </div>
  )
}

function Home({ store, onPlay }) {
  const dailyDoneToday = store.daily.lastCompleted === todayStr()
  return (
    <main className="home">
      <header className="hero">
        <div className="hero-badge">⚽ GOAT TRIVIA</div>
        <h1>
          Are you the <span className="gold">GOAT</span> of football trivia?
        </h1>
        <p className="hero-sub">
          Five ways to play. Fifty questions. One crown. Pick your mode and prove it.
        </p>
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
            <span className="stat-num">
              {Object.values(store.best).reduce((a, b) => a + b, 0)}
            </span>
            <span className="stat-label">Best Scores Total</span>
          </div>
        </div>
      </header>

      <InstallButton />

      <section className="cards">
        {CATEGORIES.map((cat) => {
          const best = store.best[cat.id]
          const isDaily = cat.mode === 'daily'
          return (
            <button key={cat.id} className="card" onClick={() => onPlay(cat)}>
              <span className="card-icon">{cat.icon}</span>
              <span className="card-body">
                <span className="card-name">{cat.name}</span>
                <span className="card-tag">{cat.tagline}</span>
                <span className="card-meta">
                  {cat.mode === 'blitz'
                    ? '10 questions · 60 seconds total'
                    : isDaily
                      ? '5 questions · new every day'
                      : `${cat.questions.length} questions · ${QUESTION_TIME}s each`}
                  {best != null && ` · Best: ${best}/${isDaily ? 5 : cat.questions.length}`}
                  {isDaily && dailyDoneToday && ' · ✅ Done today'}
                </span>
              </span>
              <span className="card-arrow">→</span>
            </button>
          )
        })}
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
    // iPadOS 13+ reports as Macintosh but has touch points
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

function Quiz({ category, onFinish, onQuit }) {
  const questions = useMemo(() => {
    if (category.mode === 'daily') return dailyQuestions(category.questions, 5)
    return category.questions
  }, [category])

  const isBlitz = category.mode === 'blitz'
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null) // option index, or -1 on timeout (normal modes)
  const [score, setScore] = useState(0)
  const [review, setReview] = useState([])
  const [timeLeft, setTimeLeft] = useState(isBlitz ? BLITZ_TIME : QUESTION_TIME)
  const [flash, setFlash] = useState(null) // blitz quick feedback: 'right' | 'wrong'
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

  // Blitz: answer immediately advances (explanations are shown on the results review).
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

  // Normal / Daily: answer locks in, explanation shows, then Next.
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

  // Timer.
  useEffect(() => {
    if (finishedRef.current) return
    if (!isBlitz && answered) return // clock stops once answered
    if (timeLeft <= 0) {
      if (isBlitz) {
        // Time's up: unanswered questions count as not scored; finish now.
        finish(stateRef.current.score, stateRef.current.review)
      } else {
        // Per-question timeout counts as a wrong answer; explanation shows.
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
    <main className="quiz">
      <div className="quiz-top">
        <button className="quit" onClick={onQuit} aria-label="Quit quiz">✕</button>
        <div className="quiz-cat">
          {category.icon} {category.name}
        </div>
        <div className={`timer ${timeLeft <= 5 ? 'timer-low' : ''}`}>
          ⏱ {timeLeft}s
        </div>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="timer-track">
        <div
          className={`timer-fill ${timeLeft <= 5 ? 'timer-fill-low' : ''}`}
          style={{ width: `${timerPct}%` }}
        />
      </div>

      <div className="q-meta">
        Question {index + 1} of {questions.length} · Score {score}
      </div>

      <h2 className="q-text">{question.q}</h2>

      <div className="options">
        {question.options.map((opt, i) => {
          let cls = 'option'
          if (isBlitz) {
            if (flash && i === question.answer) cls += ' opt-correct'
          } else if (answered) {
            if (i === question.answer) cls += ' opt-correct'
            else if (i === selected) cls += ' opt-wrong'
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

  return (
    <main className="result">
      <div className="hero-badge">{category.icon} {category.name}</div>
      <h1 className="result-score">
        {score}<span className="result-total">/{total}</span>
      </h1>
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

      <div className="result-actions">
        <button className="btn-primary" onClick={onReplay}>↻ Play Again</button>
        <button className="btn-ghost" onClick={onHome}>⌂ Home</button>
      </div>

      <section className="review">
        <h3>Review &amp; explanations</h3>
        {review.map((r, i) => (
          <div key={i} className={`review-item ${r.correct ? 'rev-right' : 'rev-wrong'}`}>
            <div className="review-q">
              {r.correct ? '✅' : '❌'} {r.q.q}
            </div>
            <div className="review-a">
              Correct answer: <strong>{r.q.options[r.q.answer]}</strong>
              {r.picked >= 0 && !r.correct && (
                <> · You picked: {r.q.options[r.picked]}</>
              )}
              {r.picked === -1 && <> · You ran out of time</>}
            </div>
            <p className="review-why">{r.q.why}</p>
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
