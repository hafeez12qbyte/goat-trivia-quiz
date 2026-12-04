# GOAT Trivia Quiz

A free, installable football quiz web app (PWA) for the **GOAT Trivia** YouTube channel.
Built with React + Vite. No backend, no accounts, no paid services — all progress
(GOAT points, best scores, daily streak) is stored in the browser's localStorage.

**Play it:** choose a mode on the home screen, answer before the clock runs out,
and read the one-line explanation after every question.

## Modes (50 questions total)

| Mode | Questions | Rules |
| --- | --- | --- |
| 🕵️ Guess the Player | 10 | Three clues, one legend — 20 seconds per question |
| ⚡ 60-Second Blitz | 10 | 60 seconds total, answer as many as you can |
| 🏟️ Club History | 10 | Founding years, famous grounds, record winners — 20s each |
| 🏆 World Cup Legends | 10 | The greatest stage and its greatest stories — 20s each |
| 📅 Daily Quiz | 5 of a 10-question pool | Five questions picked by the date; finishing builds your day streak |

Every correct answer earns **10 GOAT points**. Timer expiry counts as a wrong answer.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5174
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Deploy (Vercel, free)

This folder is the repo root. Import it into Vercel (framework preset: **Vite**),
or run `vercel` in this folder. No environment variables are needed.
`vercel.json` rewrites all routes to `index.html` for the single-page app.

## Facts policy

Questions use only stable, well-established football facts (historic winners,
uncontested records, founding years) — no current-season stats and nothing
disputed. Every question ships with a one-line explanation supporting the answer.

## Channel

▶ https://www.youtube.com/@GOATTrivia-e6d
