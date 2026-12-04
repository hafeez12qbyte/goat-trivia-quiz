// GOAT Trivia Quiz v2 — curated question sets.
// Includes the 50 hand-written v1 questions (imported from curatedV1.js and
// re-homed into v2 pools) plus new curated sets: Guess-the-Player clues,
// club founding years, stadiums, nicknames and famous records.
// FACT RULE: stable, uncontested facts only.

import { CATEGORIES as V1_CATEGORIES } from './curatedV1.js'

// --- tiny deterministic helpers for table-driven curated sets -------------
function mulberry(seed) {
  let s = seed | 0
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
function makeQ(q, correct, distractors, why, seed) {
  const rand = mulberry(seed)
  const opts = [correct, ...distractors]
  for (let i = opts.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[opts[i], opts[j]] = [opts[j], opts[i]]
  }
  return { q, options: opts, answer: opts.indexOf(correct), why }
}
function pick3(pool, correct, seed) {
  const rand = mulberry(seed)
  const others = pool.filter((x) => x !== correct)
  const out = []
  while (out.length < 3) {
    const c = others[Math.floor(rand() * others.length)]
    if (!out.includes(c)) out.push(c)
  }
  return out
}

// --- v1 questions, re-homed -------------------------------------------------
const v1ById = Object.fromEntries(V1_CATEGORIES.map((c) => [c.id, c.questions]))
export const V1_POOLS = {
  'guess-player': v1ById['guess-player'],
  'club-history': [...v1ById['club-history'], ...v1ById['daily']],
  'world-cup': v1ById['world-cup'],
  records: v1ById['blitz'], // v1 blitz = football basics; lives in Stadiums & Records pool
}

// --- New Guess-the-Player clue sets -----------------------------------------
export const NEW_PLAYERS = [
  { q: 'Clue 1: Brazilian playmaker with a famous smile. Clue 2: Won the 2002 World Cup. Clue 3: Won the Ballon d\u2019Or in 2005 while at Barcelona. Who is he?', options: ['Rivaldo', 'Ronaldinho', 'Kaká', 'Romário'], answer: 1, why: 'Ronaldinho won the 2002 World Cup with Brazil and the 2005 Ballon d\u2019Or at Barcelona.' },
  { q: 'Clue 1: Italian defender. Clue 2: Captained Italy to the 2006 World Cup. Clue 3: Won the Ballon d\u2019Or that same year, a rare feat for a defender. Who is he?', options: ['Paolo Maldini', 'Alessandro Nesta', 'Fabio Cannavaro', 'Franco Baresi'], answer: 2, why: 'Cannavaro captained Italy to the 2006 World Cup and won the Ballon d\u2019Or as a defender.' },
  { q: 'Clue 1: French striker. Clue 2: Arsenal\u2019s all-time top scorer. Clue 3: Won the 1998 World Cup and Euro 2000 with France. Who is he?', options: ['Thierry Henry', 'Eric Cantona', 'Nicolas Anelka', 'David Trezeguet'], answer: 0, why: 'Henry is Arsenal\u2019s record scorer and a 1998 World Cup and Euro 2000 winner with France.' },
  { q: 'Clue 1: German striker nicknamed "Der Bomber". Clue 2: Scored 10 goals at the 1970 World Cup. Clue 3: Won the Ballon d\u2019Or in 1970. Who is he?', options: ['Karl-Heinz Rummenigge', 'Gerd Müller', 'Jürgen Klinsmann', 'Rudi Völler'], answer: 1, why: 'Gerd Müller, "Der Bomber", scored 10 goals at the 1970 World Cup and won that year\u2019s Ballon d\u2019Or.' },
  { q: 'Clue 1: English midfielder. Clue 2: Famous for bending free kicks. Clue 3: Won the treble with Manchester United in 1999. Who is he?', options: ['Paul Scholes', 'David Beckham', 'Steven Gerrard', 'Frank Lampard'], answer: 1, why: 'Beckham\u2019s bending free kicks and the 1999 treble with Manchester United made him a global icon.' },
  { q: 'Clue 1: Cameroonian striker. Clue 2: Won the Champions League with Barcelona and then Inter. Clue 3: Won Olympic gold with Cameroon in 2000. Who is he?', options: ['Samuel Eto\u2019o', 'Roger Milla', 'Didier Drogba', 'George Weah'], answer: 0, why: 'Eto\u2019o won the Champions League with Barcelona (2006, 2009) and Inter (2010).' },
  { q: 'Clue 1: Ivorian striker. Clue 2: Chelsea legend. Clue 3: Scored the winning penalty in the 2012 Champions League final shootout. Who is he?', options: ['Yaya Touré', 'Didier Drogba', 'Salomon Kalou', 'Emmanuel Adebayor'], answer: 1, why: 'Drogba headed Chelsea\u2019s late equaliser and scored the winning penalty in the 2012 final.' },
  { q: 'Clue 1: Liberian striker turned president of his country. Clue 2: Won the Ballon d\u2019Or in 1995. Clue 3: Starred for AC Milan. Who is he?', options: ['Samuel Eto\u2019o', 'Abedi Pele', 'George Weah', 'Roger Milla'], answer: 2, why: 'George Weah won the 1995 Ballon d\u2019Or with AC Milan and later became president of Liberia.' },
  { q: 'Clue 1: Soviet goalkeeper nicknamed "The Black Spider". Clue 2: The only goalkeeper ever to win the Ballon d\u2019Or (1963). Clue 3: Won Euro 1960 with the USSR. Who is he?', options: ['Lev Yashin', 'Dino Zoff', 'Gordon Banks', 'Rinat Dasayev'], answer: 0, why: 'Lev Yashin remains the only goalkeeper to win the Ballon d\u2019Or, in 1963.' },
  { q: 'Clue 1: Italian goalkeeper. Clue 2: Won the 1982 World Cup at the age of 40. Clue 3: Captained Italy in that final. Who is he?', options: ['Gianluigi Buffon', 'Dino Zoff', 'Walter Zenga', 'Francesco Toldo'], answer: 1, why: 'Dino Zoff captained Italy to the 1982 World Cup at 40, the oldest winner of the tournament.' },
  { q: 'Clue 1: Uruguayan striker. Clue 2: Won the Copa América in 2011. Clue 3: Ajax, Liverpool, Barcelona and Atlético Madrid all had him leading the line. Who is he?', options: ['Edinson Cavani', 'Diego Forlán', 'Luis Suárez', 'Álvaro Recoba'], answer: 2, why: 'Luis Suárez won the 2011 Copa América with Uruguay and starred for Ajax, Liverpool, Barcelona and Atlético.' },
  { q: 'Clue 1: Spanish striker nicknamed "El Niño". Clue 2: Scored the winning goal in the Euro 2008 final. Clue 3: Won the 2010 World Cup with Spain. Who is he?', options: ['David Villa', 'Fernando Torres', 'Raúl', 'Fernando Morientes'], answer: 1, why: 'Fernando Torres, "El Niño", scored the only goal of the Euro 2008 final against Germany.' },
  { q: 'Clue 1: Spanish goalkeeper nicknamed "San Iker" (Saint Iker). Clue 2: Captained Spain to the 2010 World Cup. Clue 3: A Real Madrid legend with three Champions League titles. Who is he?', options: ['Víctor Valdés', 'Iker Casillas', 'Pepe Reina', 'David de Gea'], answer: 1, why: 'Iker Casillas captained Spain to Euro 2008, the 2010 World Cup and Euro 2012.' },
  { q: 'Clue 1: Croatian midfielder. Clue 2: Won the Ballon d\u2019Or in 2018, breaking a decade of Messi–Ronaldo wins. Clue 3: A Real Madrid midfield metronome. Who is he?', options: ['Ivan Rakitić', 'Luka Modrić', 'Zvonimir Boban', 'Mateo Kovačić'], answer: 1, why: 'Modrić won the 2018 Ballon d\u2019Or after leading Croatia to the World Cup final.' },
  { q: 'Clue 1: Brazilian striker nicknamed "O Fenômeno". Clue 2: Won the World Cup in 1994 and 2002. Clue 3: Top scorer at the 2002 World Cup with eight goals. Who is he?', options: ['Romário', 'Bebeto', 'Ronaldo Nazário', 'Adriano'], answer: 2, why: 'Ronaldo Nazário scored eight goals at the 2002 World Cup, including both goals in the final.' },
  { q: 'Clue 1: Argentine striker. Clue 2: Fiorentina and Roma legend. Clue 3: Won the 1991 and 1993 Copa América with Argentina. His long hair and powerful shots earned him the name "Batigol". Who is he?', options: ['Gabriel Batistuta', 'Hernán Crespo', 'Claudio Caniggia', 'Sergio Agüero'], answer: 0, why: 'Gabriel "Batigol" Batistuta won back-to-back Copa América titles with Argentina in 1991 and 1993.' },
  { q: 'Clue 1: English striker. Clue 2: Top scorer at the 1986 World Cup with six goals. Clue 3: Later became a famous football TV presenter. Who is he?', options: ['Alan Shearer', 'Gary Lineker', 'Ian Wright', 'Michael Owen'], answer: 1, why: 'Gary Lineker won the Golden Boot at the 1986 World Cup and became a leading football presenter.' },
  { q: 'Clue 1: English striker. Clue 2: The Premier League\u2019s all-time top scorer with 260 goals. Clue 3: Won the Premier League with Blackburn Rovers in 1995. Who is he?', options: ['Alan Shearer', 'Wayne Rooney', 'Andy Cole', 'Harry Kane'], answer: 0, why: 'Alan Shearer scored a record 260 Premier League goals and won the 1994-95 title with Blackburn.' },
  { q: 'Clue 1: German midfielder. Clue 2: Won the 2014 World Cup. Clue 3: Famous for chipped and curled passes from deep; a Real Madrid number 8. Who is he?', options: ['Mesut Özil', 'Toni Kroos', 'Bastian Schweinsteiger', 'İlkay Gündoğan'], answer: 1, why: 'Toni Kroos won the 2014 World Cup with Germany and ran Real Madrid\u2019s midfield for a decade.' },
  { q: 'Clue 1: Dutch striker. Clue 2: Won the Ballon d\u2019Or three times (1988, 1989, 1992). Clue 3: His zero-angle volley won Euro 1988 for the Netherlands. Who is he?', options: ['Ruud Gullit', 'Marco van Basten', 'Dennis Bergkamp', 'Patrick Kluivert'], answer: 1, why: 'Van Basten\u2019s impossible volley in the Euro 1988 final is one of football\u2019s greatest goals.' },
  { q: 'Clue 1: Dutch winger. Clue 2: Famous for cutting inside from the right and curling the ball with his left foot. Clue 3: Won the Champions League with Bayern Munich in 2013. Who is he?', options: ['Arjen Robben', 'Wesley Sneijder', 'Robin van Persie', 'Rafael van der Vaart'], answer: 0, why: 'Arjen Robben scored Bayern\u2019s winner in the 2013 Champions League final at Wembley.' },
  { q: 'Clue 1: Dutch midfielder. Clue 2: The only player to win the Champions League with three different clubs (Ajax, Real Madrid, AC Milan). Clue 3: Famous dreadlocks and protective goggles in his later career. Who is he?', options: ['Edgar Davids', 'Clarence Seedorf', 'Frank Rijkaard', 'Ruud Gullit'], answer: 1, why: 'Clarence Seedorf won the Champions League with Ajax (1995), Real Madrid (1998) and Milan (2003, 2007).' },
  { q: 'Clue 1: Italian midfielder with a famous beard. Clue 2: Won the 2006 World Cup. Clue 3: A deep-lying playmaker for AC Milan and Juventus, nicknamed "The Architect". Who is he?', options: ['Andrea Pirlo', 'Gennaro Gattuso', 'Daniele De Rossi', 'Claudio Marchisio'], answer: 0, why: 'Andrea Pirlo, "The Architect", won the 2006 World Cup and two Champions Leagues with Milan.' },
  { q: 'Clue 1: Italian forward. Clue 2: Won the Ballon d\u2019Or in 1993. Clue 3: His missed penalty in the 1994 World Cup final shootout broke Italian hearts. He is known as "The Divine Ponytail". Who is he?', options: ['Alessandro Del Piero', 'Roberto Baggio', 'Francesco Totti', 'Gianluca Vialli'], answer: 1, why: 'Roberto Baggio, "The Divine Ponytail", won the 1993 Ballon d\u2019Or with Juventus.' },
  { q: 'Clue 1: Italian forward. Clue 2: Spent his whole club career at Roma, the club\u2019s record scorer. Clue 3: Won the 2006 World Cup with Italy. Who is he?', options: ['Francesco Totti', 'Alessandro Del Piero', 'Filippo Inzaghi', 'Christian Vieri'], answer: 0, why: 'Francesco Totti played only for Roma, scoring a club-record 307 goals, and won the 2006 World Cup.' },
  { q: 'Clue 1: Spanish midfielder. Clue 2: The passing brain of Barcelona and Spain. Clue 3: Won the 2010 World Cup and two Euros (2008, 2012) with Spain. Who is he?', options: ['Andrés Iniesta', 'Xavi Hernández', 'Sergio Busquets', 'Xabi Alonso'], answer: 1, why: 'Xavi Hernández dictated play for Barcelona and Spain\u2019s golden generation of 2008–2012.' },
  { q: 'Clue 1: Spanish defender. Clue 2: His 93rd-minute header saved Real Madrid in the 2014 Champions League final. Clue 3: Captained Spain and Real Madrid for years. Who is he?', options: ['Gerard Piqué', 'Carles Puyol', 'Sergio Ramos', 'Nacho'], answer: 2, why: 'Sergio Ramos\u2019 93rd-minute header against Atlético forced extra time in the 2014 final, which Madrid won.' },
  { q: 'Clue 1: Welsh winger. Clue 2: His overhead kick won the 2018 Champions League final for Real Madrid. Clue 3: Scored Wales\u2019 goals on their run to the Euro 2016 semi-finals. Who is he?', options: ['Ryan Giggs', 'Gareth Bale', 'Aaron Ramsey', 'Ian Rush'], answer: 1, why: 'Gareth Bale\u2019s overhead kick against Liverpool in Kyiv decided the 2018 Champions League final.' },
  { q: 'Clue 1: Belgian playmaker. Clue 2: Manchester City\u2019s assist king for a decade. Clue 3: Won six Premier League titles with City between 2018 and 2024. Who is he?', options: ['Eden Hazard', 'Kevin De Bruyne', 'Romelu Lukaku', 'Youri Tielemans'], answer: 1, why: 'Kevin De Bruyne won six Premier League titles with Manchester City from 2018 to 2024.' },
  { q: 'Clue 1: French striker. Clue 2: Won the World Cup in 2018 as a teenager. Clue 3: Scored a hat-trick in the 2022 World Cup final. Who is he?', options: ['Antoine Griezmann', 'Kylian Mbappé', 'Ousmane Dembélé', 'Karim Benzema'], answer: 1, why: 'Mbappé scored a hat-trick in the 2022 final — only the second hat-trick in a World Cup final.' },
]

// --- Club founding years ------------------------------------------------------
// [club, year]
const FOUNDING = [
  ['Sheffield FC', 1857], ['AC Milan', 1899], ['FC Barcelona', 1899],
  ['Bayern Munich', 1900], ['Real Madrid', 1902], ['Ajax', 1900],
  ['Manchester United', 1878], ['Liverpool', 1892], ['Arsenal', 1886],
  ['Chelsea', 1905], ['Manchester City', 1880], ['Tottenham Hotspur', 1882],
  ['Juventus', 1897], ['Inter', 1908], ['AS Roma', 1927],
  ['Borussia Dortmund', 1909], ['Paris Saint-Germain', 1970],
  ['Celtic', 1888], ['Rangers', 1872], ['Benfica', 1904],
  ['FC Porto', 1893], ['Atlético Madrid', 1903], ['Sevilla', 1890],
  ['Napoli', 1926], ['Newcastle United', 1892], ['Aston Villa', 1874],
  ['Everton', 1878], ['West Ham United', 1895], ['Feyenoord', 1908],
  ['Olympique Marseille', 1899],
]
export const FOUNDING_QS = FOUNDING.map(([club, year], i) => {
  const offs = pick3([-11, -7, -4, -3, -2, 2, 3, 4, 5, 7, 10], 0, 500 + i).map((o) => year + o)
  return makeQ(
    `In which year was ${club} founded?`,
    String(year),
    offs.map(String),
    `${club} were founded in ${year}.`,
    900 + i
  )
})

// --- Stadiums -----------------------------------------------------------------
// [club, stadium]
const STADIUMS = [
  ['Real Madrid', 'Santiago Bernabéu'], ['FC Barcelona', 'Camp Nou'],
  ['Manchester United', 'Old Trafford'], ['Liverpool', 'Anfield'],
  ['Arsenal', 'Emirates Stadium'], ['Chelsea', 'Stamford Bridge'],
  ['Manchester City', 'Etihad Stadium'], ['Tottenham Hotspur', 'Tottenham Hotspur Stadium'],
  ['Bayern Munich', 'Allianz Arena'], ['Borussia Dortmund', 'Signal Iduna Park'],
  ['AC Milan', 'San Siro'], ['Inter', 'San Siro'],
  ['Juventus', 'Allianz Stadium'], ['Napoli', 'Stadio Diego Armando Maradona'],
  ['Atlético Madrid', 'Metropolitano'], ['Paris Saint-Germain', 'Parc des Princes'],
  ['Ajax', 'Johan Cruyff Arena'], ['Celtic', 'Celtic Park'],
  ['Rangers', 'Ibrox Stadium'], ['Benfica', 'Estádio da Luz'],
  ['FC Porto', 'Estádio do Dragão'], ['Newcastle United', 'St James\u2019 Park'],
  ['West Ham United', 'London Stadium'], ['AS Roma', 'Stadio Olimpico'],
]
const STADIUM_NAMES = [...new Set(STADIUMS.map(([, s]) => s))]
const CLUB_NAMES = STADIUMS.map(([c]) => c)
export const STADIUM_QS = [
  ...STADIUMS.map(([club, stadium], i) =>
    makeQ(
      `At which stadium does ${club} play its home matches?`,
      stadium,
      pick3(STADIUM_NAMES, stadium, 1200 + i),
      `${club} play their home matches at ${stadium}.`,
      1300 + i
    )
  ),
  // Reverse direction only where the stadium maps to exactly one club in the
  // table AND is not shared in real life (Stadio Olimpico is shared by Roma
  // and Lazio, so it is forward-only).
  ...STADIUMS.filter(
    ([, s]) => s !== 'Stadio Olimpico' && STADIUMS.filter(([, x]) => x === s).length === 1
  ).map(
    ([club, stadium], i) =>
      makeQ(
        `Which club plays its home matches at ${stadium}?`,
        club,
        pick3(CLUB_NAMES, club, 1500 + i),
        `${stadium} is the home of ${club}.`,
        1600 + i
      )
  ),
]

// --- Nicknames ------------------------------------------------------------------
// [club, nickname]
const NICKNAMES = [
  ['Manchester United', 'The Red Devils'], ['Liverpool', 'The Reds'],
  ['Arsenal', 'The Gunners'], ['Chelsea', 'The Blues'],
  ['Manchester City', 'The Citizens'], ['Tottenham Hotspur', 'Spurs'],
  ['Newcastle United', 'The Magpies'], ['Juventus', 'The Old Lady'],
  ['Real Madrid', 'Los Blancos'], ['FC Barcelona', 'Barça'],
  ['Atlético Madrid', 'Los Colchoneros'], ['Bayern Munich', 'Der FCB'],
  ['Borussia Dortmund', 'Die Schwarzgelben'], ['AC Milan', 'The Rossoneri'],
  ['Inter', 'The Nerazzurri'], ['AS Roma', 'The Giallorossi'],
  ['Napoli', 'The Partenopei'], ['Celtic', 'The Hoops'],
  ['Rangers', 'The Gers'], ['Ajax', 'De Godenzonen'],
  ['Benfica', 'The Eagles'], ['FC Porto', 'The Dragons'],
  ['Everton', 'The Toffees'], ['West Ham United', 'The Hammers'],
  ['Aston Villa', 'The Villans'], ['Leeds United', 'The Whites'],
]
const NICK_NAMES = NICKNAMES.map(([, n]) => n)
const NICK_CLUBS = NICKNAMES.map(([c]) => c)
export const NICKNAME_QS = [
  ...NICKNAMES.map(([club, nick], i) =>
    makeQ(
      `Which club is nicknamed "${nick}"?`,
      club,
      pick3(NICK_CLUBS, club, 1900 + i),
      `${club} are known as "${nick}".`,
      2000 + i
    )
  ),
  ...NICKNAMES.slice(0, 14).map(([club, nick], i) =>
    makeQ(
      `What is the nickname of ${club}?`,
      nick,
      pick3(NICK_NAMES, nick, 2200 + i),
      `${club} are nicknamed "${nick}".`,
      2300 + i
    )
  ),
]

// --- Famous records & firsts (fully curated MCQs) --------------------------------
export const RECORD_QS = [
  { q: 'Who is the all-time top scorer in World Cup history, with 16 goals?', options: ['Ronaldo Nazário', 'Miroslav Klose', 'Gerd Müller', 'Just Fontaine'], answer: 1, why: 'Klose scored 16 World Cup goals across four tournaments (2002–2014).' },
  { q: 'Who scored a record 13 goals at a single World Cup (1958)?', options: ['Pelé', 'Just Fontaine', 'Sándor Kocsis', 'Gerd Müller'], answer: 1, why: 'Just Fontaine scored 13 goals at the 1958 World Cup — still the single-tournament record.' },
  { q: 'Which club has won the most European Cup / Champions League titles?', options: ['AC Milan', 'Liverpool', 'Real Madrid', 'Bayern Munich'], answer: 2, why: 'Real Madrid lead with a record 15 titles, the latest in 2024.' },
  { q: 'Which player has won the most Ballon d\u2019Or awards?', options: ['Cristiano Ronaldo', 'Lionel Messi', 'Michel Platini', 'Johan Cruyff'], answer: 1, why: 'Messi won a record eight Ballon d\u2019Or awards between 2009 and 2023.' },
  { q: 'Who is the all-time top scorer in men\u2019s international football?', options: ['Pelé', 'Ali Daei', 'Cristiano Ronaldo', 'Lionel Messi'], answer: 2, why: 'Cristiano Ronaldo holds the record for the most goals in men\u2019s international football.' },
  { q: 'Who is the Premier League\u2019s all-time top scorer, with 260 goals?', options: ['Wayne Rooney', 'Alan Shearer', 'Harry Kane', 'Andy Cole'], answer: 1, why: 'Alan Shearer scored 260 Premier League goals for Blackburn and Newcastle.' },
  { q: 'Which country has won the most World Cups (five)?', options: ['Germany', 'Italy', 'Argentina', 'Brazil'], answer: 3, why: 'Brazil won the World Cup in 1958, 1962, 1970, 1994 and 2002.' },
  { q: 'Which is the oldest football club in the world, founded in 1857?', options: ['Sheffield FC', 'Notts County', 'Stoke City', 'Wrexham'], answer: 0, why: 'Sheffield FC, founded in 1857, is recognised by FIFA as the world\u2019s oldest football club.' },
  { q: 'Who is the only player to have won three World Cups?', options: ['Pelé', 'Maradona', 'Cafu', 'Ronaldo Nazário'], answer: 0, why: 'Pelé won the World Cup with Brazil in 1958, 1962 and 1970.' },
  { q: 'Which goalkeeper is the only one ever to win the Ballon d\u2019Or?', options: ['Dino Zoff', 'Lev Yashin', 'Gordon Banks', 'Manuel Neuer'], answer: 1, why: 'Lev Yashin won the Ballon d\u2019Or in 1963 — no other goalkeeper has won it.' },
  { q: 'Which club won the European Cup in 1967 with a team of players all born near their home city — the "Lisbon Lions"?', options: ['Celtic', 'Rangers', 'Manchester United', 'Ajax'], answer: 0, why: 'Celtic\u2019s Lisbon Lions beat Inter in 1967; every player was born within 30 miles of Celtic Park.' },
  { q: 'Who scored the famous "Hand of God" goal at the 1986 World Cup?', options: ['Diego Maradona', 'Jorge Valdano', 'Gary Lineker', 'Emilio Butragueño'], answer: 0, why: 'Maradona scored the "Hand of God" against England in the 1986 quarter-final.' },
  { q: 'Which team completed the first-ever European treble (league, cup and European Cup) in 1967?', options: ['Ajax', 'Celtic', 'Manchester United', 'Inter'], answer: 1, why: 'Celtic won the league, Scottish Cup and European Cup in 1966-67 — the first treble of its kind.' },
  { q: 'Which club went unbeaten through the entire 2003-04 Premier League season as "The Invincibles"?', options: ['Manchester United', 'Chelsea', 'Arsenal', 'Liverpool'], answer: 2, why: 'Arsenal\u2019s Invincibles won the 2003-04 Premier League without losing a match.' },
  { q: 'Who scored the winning goal in the Euro 2004 final, sealing Greece\u2019s shock triumph?', options: ['Angelos Charisteas', 'Theodoros Zagorakis', 'Angelos Basinas', 'Traianos Dellas'], answer: 0, why: 'Charisteas headed the only goal as Greece beat hosts Portugal in the Euro 2004 final.' },
  { q: 'Which player scored five goals in nine minutes for Bayern Munich against Wolfsburg in 2015?', options: ['Thomas Müller', 'Robert Lewandowski', 'Arjen Robben', 'Mario Götze'], answer: 1, why: 'Lewandowski came off the bench in September 2015 and scored five goals in nine minutes.' },
  { q: 'Who is the youngest player ever to play at a World Cup, aged 17 years and 41 days in 1982?', options: ['Pelé', 'Norman Whiteside', 'Michael Owen', 'Samuel Eto\u2019o'], answer: 1, why: 'Northern Ireland\u2019s Norman Whiteside played at the 1982 World Cup aged 17 years and 41 days.' },
  { q: 'Which stadium hosted the 1966 World Cup final?', options: ['Wembley Stadium', 'Old Trafford', 'Anfield', 'Hampden Park'], answer: 0, why: 'England beat West Germany 4–2 at Wembley in the 1966 final.' },
  { q: 'Which country won the first-ever European Championship in 1960?', options: ['Spain', 'Soviet Union', 'Yugoslavia', 'France'], answer: 1, why: 'The Soviet Union beat Yugoslavia 2–1 after extra time in the Euro 1960 final in Paris.' },
  { q: 'Who scored a panenka penalty to win the Euro 1976 final shootout?', options: ['Antonín Panenka', 'Zdeněk Nehoda', 'Uli Hoeneß', 'Sepp Maier'], answer: 0, why: 'Panenka\u2019s chipped penalty for Czechoslovakia against West Germany gave the technique its name.' },
  { q: 'Which club has won the most FA Cup titles?', options: ['Manchester United', 'Liverpool', 'Arsenal', 'Tottenham Hotspur'], answer: 2, why: 'Arsenal have won the FA Cup a record 14 times, the latest in 2020.' },
  { q: 'Who won the first-ever Ballon d\u2019Or in 1956?', options: ['Alfredo Di Stéfano', 'Stanley Matthews', 'Raymond Kopa', 'Ferenc Puskás'], answer: 1, why: 'Stanley Matthews of Blackpool won the first Ballon d\u2019Or in 1956, aged 41.' },
  { q: 'Which African country was the first to reach a World Cup quarter-final (1990)?', options: ['Nigeria', 'Cameroon', 'Ghana', 'Senegal'], answer: 1, why: 'Cameroon\u2019s Indomitable Lions reached the 1990 quarter-finals, led by Roger Milla.' },
  { q: 'Who scored the fastest hat-trick in Premier League history (176 seconds) in 2015?', options: ['Sadio Mané', 'Mohamed Salah', 'Robbie Fowler', 'Jermain Defoe'], answer: 0, why: 'Sadio Mané scored three goals in 176 seconds for Southampton against Aston Villa in May 2015.' },
]

// --- Extra club-history curated ---------------------------------------------------
export const CLUB_EXTRA_QS = [
  { q: 'Which club is the oldest professional football club in the world still playing, founded in 1862?', options: ['Notts County', 'Sheffield Wednesday', 'Stoke City', 'Nottingham Forest'], answer: 0, why: 'Notts County, founded in 1862, are the world\u2019s oldest professional league club.' },
  { q: 'In which city is the Italian club Napoli based?', options: ['Rome', 'Naples', 'Turin', 'Milan'], answer: 1, why: 'Napoli represent the city of Naples in southern Italy.' },
  { q: 'Which two clubs contest the "Der Klassiker" derby in Germany?', options: ['Bayern Munich & Borussia Dortmund', 'Schalke & Dortmund', 'Hamburg & Werder Bremen', 'Bayern Munich & Leverkusen'], answer: 0, why: 'Der Klassiker is played between Bayern Munich and Borussia Dortmund.' },
  { q: 'Which two clubs contest "El Clásico" in Spain?', options: ['Real Madrid & Atlético Madrid', 'Real Madrid & FC Barcelona', 'Barcelona & Sevilla', 'Valencia & Barcelona'], answer: 1, why: 'El Clásico is the famous rivalry between Real Madrid and FC Barcelona.' },
  { q: 'The Manchester derby is contested between Manchester United and which other club?', options: ['Manchester City', 'Liverpool', 'Everton', 'Leeds United'], answer: 0, why: 'The Manchester derby pits Manchester United against Manchester City.' },
  { q: 'Which London clubs contest the North London derby?', options: ['Chelsea & Fulham', 'Arsenal & Tottenham Hotspur', 'West Ham & Chelsea', 'Arsenal & Chelsea'], answer: 1, why: 'The North London derby is Arsenal versus Tottenham Hotspur.' },
  { q: 'Which Scottish clubs contest the Old Firm derby?', options: ['Celtic & Rangers', 'Hearts & Hibernian', 'Aberdeen & Celtic', 'Rangers & Hearts'], answer: 0, why: 'The Old Firm derby is between Glasgow rivals Celtic and Rangers.' },
  { q: 'Which Italian clubs contest the Derby della Madonnina in Milan?', options: ['AC Milan & Inter', 'Juventus & Torino', 'Roma & Lazio', 'Napoli & Roma'], answer: 0, why: 'AC Milan and Inter share the San Siro and contest the Derby della Madonnina.' },
  { q: 'Which club won the very first Premier League title in 1992-93?', options: ['Arsenal', 'Blackburn Rovers', 'Manchester United', 'Liverpool'], answer: 2, why: 'Manchester United won the inaugural Premier League title in 1992-93.' },
  { q: 'Which club famously won the 2015-16 Premier League title against 5000-1 odds?', options: ['Leicester City', 'West Ham United', 'Southampton', 'Everton'], answer: 0, why: 'Leicester City\u2019s 2015-16 title is considered the greatest underdog story in league football.' },
  { q: 'Which German club won the Bundesliga in 2023-24 without losing a single match?', options: ['Bayern Munich', 'Borussia Dortmund', 'Bayer Leverkusen', 'RB Leipzig'], answer: 2, why: 'Bayer Leverkusen won the 2023-24 Bundesliga unbeaten under Xabi Alonso.' },
  { q: 'Which club plays at the largest club stadium in Europe, Camp Nou?', options: ['Real Madrid', 'FC Barcelona', 'Atlético Madrid', 'Valencia'], answer: 1, why: 'Camp Nou, home of FC Barcelona, is Europe\u2019s largest club stadium.' },
  { q: 'Which English club is based at St James\u2019 Park?', options: ['Newcastle United', 'Sunderland', 'Middlesbrough', 'Leeds United'], answer: 0, why: 'St James\u2019 Park has been Newcastle United\u2019s home since 1892.' },
  { q: 'Which club\u2019s fans sing "You\u2019ll Never Walk Alone" as their anthem?', options: ['Liverpool', 'Manchester United', 'Celtic', 'Both Liverpool and Celtic use it'], answer: 3, why: '"You\u2019ll Never Walk Alone" is famously sung at both Anfield (Liverpool) and Celtic Park.' },
  { q: 'Which club won nine Serie A titles in a row between 2012 and 2020?', options: ['AC Milan', 'Inter', 'Juventus', 'Napoli'], answer: 2, why: 'Juventus won nine consecutive Scudetti from 2011-12 to 2019-20.' },
  { q: 'Which French club won seven Ligue 1 titles in a row between 2002 and 2008?', options: ['Olympique Lyon', 'Olympique Marseille', 'Paris Saint-Germain', 'AS Monaco'], answer: 0, why: 'Olympique Lyon dominated French football with seven straight titles in the 2000s.' },
]
