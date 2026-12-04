# GOAT Trivia Quiz

A free, installable football quiz web app (PWA) for the **GOAT Trivia** YouTube channel.
Built with React + Vite. No backend, no accounts, no paid services — all progress
(GOAT points, best scores, daily streak) is stored in the browser's localStorage
(under the v1 key, so v1 players keep their progress in v2).

**Play it:** pick an arena on the home screen, answer before the clock runs out,
and read the one-line explanation after every question. Normal games draw a fresh
10 questions from the category pool every time, so replays differ.

## Modes (1,200+ questions in the bank)

| Mode | Pool | Rules |
| --- | --- | --- |
| 🕵️ Guess the Player | 40 | Three clues, one legend — 20 seconds per question |
| 🏟️ Club History | 104 | Founding years, derbies, nicknames, record winners |
| 🏆 World Cup Legends | 161 | Winners, hosts, finals and top scorers, 1930–2022 |
| ⭐ Champions League | 374 | Winners, runners-up, finals and host cities, 1956–2025 |
| 🥇 Ballon d'Or | 146 | Every winner, 1956–2024 (no award in 2020) |
| 👑 League Champions | 186 | Premier League, La Liga, Serie A, Bundesliga title winners |
| 🌍 Euros & Copa | 123 | European Championship and Copa América finals history |
| 📜 Stadiums & Records | 76 | Famous grounds, firsts and unbreakable records |
| ⚡ 60-Second Blitz | full bank | 60 seconds total, 10 rapid-fire questions |
| 📅 Daily Quiz | full bank | 5 questions picked by the date; finishing builds your day streak |

Questions are generated from verified historical data tables
(`src/data/tables.js`) plus curated sets (`src/data/curated.js`); every template
is built so the correct answer is unique. Run `node scripts/validate.mjs` to
verify the bank (counts, uniqueness, answer integrity).

Every correct answer earns **10 GOAT points**, which climb the rank ladder:
🌱 Rookie → ⚽ Pro (200) → ⭐ Star (500) → 👑 Legend (1,000) → 🐐 GOAT (2,000).
Timer expiry counts as a wrong answer.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5174
npm run build    # production build into dist/
npm run preview  # preview the production build
node scripts/validate.mjs   # validate the question bank
```

## Deploy (Vercel, free)

This folder is the repo root. Import it into Vercel (framework preset: **Vite**),
or run `vercel` in this folder. No environment variables are needed.
`vercel.json` rewrites all routes to `index.html` for the single-page app.

## Facts policy

Questions use only stable, closed historical records — no current-season stats
and nothing disputed. Rows with any doubt were dropped, not guessed (e.g. the
Calciopoli-affected Serie A titles of 2004-05/2005-06, tied World Cup top
scorers, the un-awarded 2020 Ballon d'Or). Every question ships with a one-line
explanation supporting the answer.

## Channel

▶ https://www.youtube.com/@GOATTrivia-e6d
