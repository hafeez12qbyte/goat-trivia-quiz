// GOAT Trivia Quiz v2 — question bank.
// Questions are GENERATED from verified historical data tables
// (src/data/tables.js) plus curated sets (src/data/curated.js).
// FACT RULE: only stable, closed, well-established records. Rows with any
// doubt were dropped at build time (Serie A 2004-05/2005-06, tied World Cup
// top scorers, Ballon d'Or 2020). Every generated template is constructed so
// the correct answer is UNIQUE among its options (ordinal/first-win forms
// are used wherever a team or player won something more than once).

import {
  WORLD_CUP,
  WORLD_CUP_TOP_SCORERS,
  CHAMPIONS_LEAGUE,
  BALLON_DOR,
  PREMIER_LEAGUE,
  LA_LIGA,
  SERIE_A,
  BUNDESLIGA,
  EUROS,
  COPA_AMERICA,
} from './tables.js'
import {
  V1_POOLS,
  NEW_PLAYERS,
  FOUNDING_QS,
  STADIUM_QS,
  NICKNAME_QS,
  RECORD_QS,
  CLUB_EXTRA_QS,
} from './curated.js'

// ---------- deterministic option shuffling ----------------------------------
function mulberry(seed) {
  let s = seed | 0
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
let seedCounter = 7919
function buildQ(q, correct, distractors, why) {
  const rand = mulberry(seedCounter++)
  const opts = [correct, ...distractors]
  for (let i = opts.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[opts[i], opts[j]] = [opts[j], opts[i]]
  }
  return { q, options: opts, answer: opts.indexOf(correct), why }
}
function pickDistractors(pool, correct, seed, n = 3) {
  const rand = mulberry(seed)
  const others = [...new Set(pool.filter((x) => x !== correct))]
  const out = []
  while (out.length < n && others.length) {
    const i = Math.floor(rand() * others.length)
    out.push(others.splice(i, 1)[0])
  }
  return out
}
const ordinal = (n) =>
  n === 1 ? '1st' : n === 2 ? '2nd' : n === 3 ? '3rd' : `${n}th`
const seasonLabel = (startYear) => `${startYear}-${String((startYear + 1) % 100).padStart(2, '0')}`

// ---------- World Cup ---------------------------------------------------------
function genWorldCup() {
  const out = []
  const winners = WORLD_CUP.map((r) => r[2])
  const runners = WORLD_CUP.map((r) => r[3])
  const hosts = WORLD_CUP.map((r) => r[1])
  const years = WORLD_CUP.map((r) => String(r[0]))
  WORLD_CUP.forEach(([year, host, winner, runnerUp], i) => {
    out.push(buildQ(`Who won the FIFA World Cup in ${year}?`, winner,
      pickDistractors(winners, winner, 100 + i),
      `${winner} won the ${year} World Cup, beating ${runnerUp} in the final.`))
    out.push(buildQ(`Which country hosted the ${year} FIFA World Cup?`, host,
      pickDistractors(hosts, host, 200 + i),
      `The ${year} World Cup was hosted by ${host} and won by ${winner}.`))
    out.push(buildQ(`Which country finished as runner-up at the ${year} FIFA World Cup?`, runnerUp,
      pickDistractors(runners, runnerUp, 300 + i),
      `${runnerUp} lost the ${year} World Cup final to ${winner}.`))
    out.push(buildQ(`Who did ${winner} beat in the ${year} World Cup final?`, runnerUp,
      pickDistractors(runners, runnerUp, 400 + i),
      `${winner} beat ${runnerUp} in the ${year} World Cup final.`))
  })
  // Ordinal wins — unique by construction.
  const winsByTeam = {}
  WORLD_CUP.forEach(([year, , winner]) => {
    ;(winsByTeam[winner] ||= []).push(year)
  })
  Object.entries(winsByTeam).forEach(([team, yrs], ti) => {
    yrs.forEach((year, k) => {
      out.push(buildQ(
        `${team} won their ${ordinal(k + 1)} World Cup title in which year?`,
        String(year), pickDistractors(years, String(year), 500 + ti * 31 + k),
        `${team} won their ${ordinal(k + 1)} World Cup in ${year}.`))
    })
    out.push(buildQ(
      `In which year did ${team} win their first World Cup?`,
      String(yrs[0]), pickDistractors(years, String(yrs[0]), 600 + ti),
      `${team} first won the World Cup in ${yrs[0]}.`))
  })
  // Winner of the tournament hosted by X — only single-edition hosts.
  const hostCount = {}
  WORLD_CUP.forEach(([, host]) => { hostCount[host] = (hostCount[host] || 0) + 1 })
  WORLD_CUP.forEach(([year, host, winner], i) => {
    if (hostCount[host] !== 1) return
    out.push(buildQ(`Who won the World Cup hosted by ${host} in ${year}?`, winner,
      pickDistractors(winners, winner, 700 + i),
      `${winner} won the ${year} World Cup hosted by ${host}.`))
  })
  // Sole top scorers.
  const scorers = WORLD_CUP_TOP_SCORERS.map((r) => r[1])
  WORLD_CUP_TOP_SCORERS.forEach(([year, player], i) => {
    out.push(buildQ(`Who was the top scorer at the ${year} World Cup?`, player,
      pickDistractors(scorers, player, 800 + i),
      `${player} finished as the top scorer of the ${year} World Cup.`))
  })
  return out
}

// ---------- Champions League ----------------------------------------------------
function genChampionsLeague() {
  const out = []
  const winners = CHAMPIONS_LEAGUE.map((r) => r[1])
  const runners = CHAMPIONS_LEAGUE.map((r) => r[2])
  const cities = CHAMPIONS_LEAGUE.map((r) => r[3])
  const years = CHAMPIONS_LEAGUE.map((r) => String(r[0]))
  const comp = (y) => (y <= 1992 ? 'European Cup' : 'Champions League')
  CHAMPIONS_LEAGUE.forEach(([year, winner, runnerUp, city], i) => {
    out.push(buildQ(`Who won the ${comp(year)} in ${year}?`, winner,
      pickDistractors(winners, winner, 1100 + i),
      `${winner} won the ${year} ${comp(year)}, beating ${runnerUp} in the final.`))
    out.push(buildQ(`Who did ${winner} beat in the ${year} ${comp(year)} final?`, runnerUp,
      pickDistractors(runners, runnerUp, 1200 + i),
      `${winner} beat ${runnerUp} in the ${year} final.`))
    out.push(buildQ(`Which club finished as runner-up in the ${year} ${comp(year)}?`, runnerUp,
      pickDistractors(runners, runnerUp, 1300 + i),
      `${runnerUp} lost the ${year} final to ${winner}.`))
    out.push(buildQ(`In which city was the ${year} ${comp(year)} final played?`, city,
      pickDistractors(cities, city, 1400 + i),
      `The ${year} final was played in ${city}, where ${winner} beat ${runnerUp}.`))
  })
  const winsByClub = {}
  CHAMPIONS_LEAGUE.forEach(([year, winner]) => {
    ;(winsByClub[winner] ||= []).push(year)
  })
  Object.entries(winsByClub).forEach(([club, yrs], ci) => {
    yrs.forEach((year, k) => {
      if (yrs.length < 2 && k > 0) return
      out.push(buildQ(
        `${club} won their ${ordinal(k + 1)} European Cup / Champions League title in which year?`,
        String(year), pickDistractors(years, String(year), 1500 + ci * 37 + k),
        `${club} won their ${ordinal(k + 1)} European title in ${year}.`))
    })
    out.push(buildQ(
      `In which year did ${club} win their first European Cup / Champions League title?`,
      String(yrs[0]), pickDistractors(years, String(yrs[0]), 1700 + ci),
      `${club} won their first European title in ${yrs[0]}.`))
  })
  return out
}

// ---------- Ballon d'Or -----------------------------------------------------------
function genBallonDor() {
  const out = []
  const winners = BALLON_DOR.map((r) => r[1])
  const years = BALLON_DOR.map((r) => String(r[0]))
  BALLON_DOR.forEach(([year, winner], i) => {
    out.push(buildQ(`Who won the Ballon d\u2019Or in ${year}?`, winner,
      pickDistractors(winners, winner, 2100 + i),
      `${winner} won the Ballon d\u2019Or in ${year}.`))
  })
  const winsByPlayer = {}
  BALLON_DOR.forEach(([year, winner]) => {
    ;(winsByPlayer[winner] ||= []).push(year)
  })
  Object.entries(winsByPlayer).forEach(([player, yrs], pi) => {
    if (yrs.length > 1) {
      yrs.forEach((year, k) => {
        out.push(buildQ(
          `${player} won his ${ordinal(k + 1)} Ballon d\u2019Or in which year?`,
          String(year), pickDistractors(years, String(year), 2200 + pi * 29 + k),
          `${player} won his ${ordinal(k + 1)} Ballon d\u2019Or in ${year}.`))
      })
    }
    out.push(buildQ(
      `In which year did ${player} win his first Ballon d\u2019Or?`,
      String(yrs[0]), pickDistractors(years, String(yrs[0]), 2400 + pi),
      `${player} won his first Ballon d\u2019Or in ${yrs[0]}.`))
  })
  return out
}

// ---------- League champions ---------------------------------------------------------
function genLeague(table, leagueName, seedBase) {
  const out = []
  const champs = table.map((r) => r[1])
  const seasons = table.map((r) => seasonLabel(r[0]))
  table.forEach(([startYear, champ], i) => {
    out.push(buildQ(`Who won the ${leagueName} in the ${seasonLabel(startYear)} season?`, champ,
      pickDistractors(champs, champ, seedBase + i),
      `${champ} were ${leagueName} champions in ${seasonLabel(startYear)}.`))
  })
  const winsByClub = {}
  table.forEach(([startYear, champ]) => {
    ;(winsByClub[champ] ||= []).push(startYear)
  })
  Object.entries(winsByClub).forEach(([club, yrs], ci) => {
    out.push(buildQ(
      `In which season did ${club} win their first ${leagueName} title of this era (from the ${seasonLabel(table[0][0])} season onwards)?`,
      seasonLabel(yrs[0]), pickDistractors(seasons, seasonLabel(yrs[0]), seedBase + 500 + ci),
      `${club} first won the ${leagueName} in this era in ${seasonLabel(yrs[0])}.`))
  })
  return out
}

function genPremierLeagueOrdinals() {
  // Premier League ordinal titles for the most successful clubs of the era.
  const out = []
  const seasons = PREMIER_LEAGUE.map((r) => seasonLabel(r[0]))
  const winsByClub = {}
  PREMIER_LEAGUE.forEach(([startYear, champ]) => {
    ;(winsByClub[champ] ||= []).push(startYear)
  })
  Object.entries(winsByClub).forEach(([club, yrs], ci) => {
    if (yrs.length < 2) return
    yrs.forEach((startYear, k) => {
      out.push(buildQ(
        `${club} won their ${ordinal(k + 1)} Premier League title in which season?`,
        seasonLabel(startYear),
        pickDistractors(seasons, seasonLabel(startYear), 3900 + ci * 41 + k),
        `${club} won their ${ordinal(k + 1)} Premier League title in ${seasonLabel(startYear)}.`))
    })
  })
  return out
}

// ---------- Euros & Copa América -------------------------------------------------------
function genTournament(table, compName, seedBase) {
  const out = []
  const winners = table.map((r) => r[2])
  const runners = table.map((r) => r[3])
  const hosts = table.map((r) => r[1]).filter(Boolean)
  table.forEach((row, i) => {
    const [label, host, winner, runnerUp] = row
    out.push(buildQ(`Who won the ${compName} in ${label}?`, winner,
      pickDistractors(winners, winner, seedBase + i),
      `${winner} won the ${compName} in ${label}, beating ${runnerUp} in the final.`))
    out.push(buildQ(`Which country finished as runner-up at the ${compName} in ${label}?`, runnerUp,
      pickDistractors(runners, runnerUp, seedBase + 100 + i),
      `${runnerUp} lost the ${compName} ${label} final to ${winner}.`))
    out.push(buildQ(`Who did ${winner} beat in the ${compName} ${label} final?`, runnerUp,
      pickDistractors(runners, runnerUp, seedBase + 200 + i),
      `${winner} beat ${runnerUp} in the ${compName} ${label} final.`))
    if (host) {
      out.push(buildQ(`Which country hosted the ${compName} in ${label}?`, host,
        pickDistractors(hosts, host, seedBase + 300 + i),
        `The ${compName} in ${label} was hosted by ${host} and won by ${winner}.`))
    }
  })
  return out
}

// ---------- assemble pools ---------------------------------------------------------------
const seen = new Set()
function dedupe(list) {
  const out = []
  for (const q of list) {
    const key = q.q.trim().toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    out.push(q)
  }
  return out
}

const worldCupPool = dedupe([...V1_POOLS['world-cup'], ...genWorldCup()])
const championsPool = dedupe(genChampionsLeague())
const ballonPool = dedupe(genBallonDor())
const leaguePool = dedupe([
  ...genLeague(PREMIER_LEAGUE, 'Premier League', 3100),
  ...genPremierLeagueOrdinals(),
  ...genLeague(LA_LIGA, 'La Liga', 4100),
  ...genLeague(SERIE_A, 'Serie A', 5100),
  ...genLeague(BUNDESLIGA, 'Bundesliga', 6100),
])
const eurosCopaPool = dedupe([
  ...genTournament(EUROS, 'UEFA Euro', 7100),
  ...genTournament(COPA_AMERICA, 'Copa América', 7600),
])
const clubPool = dedupe([
  ...V1_POOLS['club-history'],
  ...CLUB_EXTRA_QS,
  ...FOUNDING_QS,
  ...NICKNAME_QS,
])
const recordsPool = dedupe([...V1_POOLS.records, ...RECORD_QS, ...STADIUM_QS])
const playerPool = dedupe([...V1_POOLS['guess-player'], ...NEW_PLAYERS])

export const ALL_QUESTIONS = [
  ...playerPool, ...clubPool, ...worldCupPool, ...championsPool,
  ...ballonPool, ...leaguePool, ...eurosCopaPool, ...recordsPool,
]

export const CATEGORIES = [
  { id: 'guess-player', name: 'Guess the Player', tagline: 'Three clues. One legend. Name him.', icon: '🕵️', mode: 'normal', accent: '#f472b6', questions: playerPool },
  { id: 'club-history', name: 'Club History', tagline: 'Founding years, derbies, nicknames, record winners.', icon: '🏟️', mode: 'normal', accent: '#38bdf8', questions: clubPool },
  { id: 'world-cup', name: 'World Cup Legends', tagline: 'The greatest stage, the greatest stories.', icon: '🏆', mode: 'normal', accent: '#fbbf24', questions: worldCupPool },
  { id: 'champions-league', name: 'Champions League', tagline: 'European nights: winners, finals and host cities.', icon: '⭐', mode: 'normal', accent: '#818cf8', questions: championsPool },
  { id: 'ballon-dor', name: 'Ballon d\u2019Or', tagline: 'Every winner of football\u2019s golden ball.', icon: '🥇', mode: 'normal', accent: '#facc15', questions: ballonPool },
  { id: 'league-champions', name: 'League Champions', tagline: 'Title winners across Europe\u2019s big leagues.', icon: '👑', mode: 'normal', accent: '#34d399', questions: leaguePool },
  { id: 'euros-copa', name: 'Euros & Copa', tagline: 'Continental glory with Europe and South America.', icon: '🌍', mode: 'normal', accent: '#fb923c', questions: eurosCopaPool },
  { id: 'records', name: 'Stadiums & Records', tagline: 'Famous grounds, firsts and unbreakable records.', icon: '📜', mode: 'normal', accent: '#2dd4bf', questions: recordsPool },
  { id: 'blitz', name: '60-Second Blitz', tagline: '60 seconds. 10 rapid-fire questions from the full bank. Go.', icon: '⚡', mode: 'blitz', accent: '#ef4444', questions: ALL_QUESTIONS },
  { id: 'daily', name: 'Daily Quiz', tagline: 'Five fresh questions every day. Keep the streak alive.', icon: '📅', mode: 'daily', accent: '#a78bfa', questions: ALL_QUESTIONS },
]

export const QUESTION_TIME = 20 // seconds per question in normal / daily modes
export const BLITZ_TIME = 60 // total seconds for the whole Blitz mode
export const POINTS_PER_CORRECT = 10
export const GAME_LENGTH = 10 // questions per normal / blitz game
