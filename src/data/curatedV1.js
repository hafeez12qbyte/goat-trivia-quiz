// GOAT Trivia Quiz — question bank.
// FACT RULE: only stable, well-established football facts (historic winners,
// uncontested records, founding years). No current-season stats, no transfer
// values, nothing disputed. Every question carries a 1-line explanation.

export const CATEGORIES = [
  {
    id: 'guess-player',
    name: 'Guess the Player',
    tagline: 'Three clues. One legend. Name him.',
    icon: '🕵️',
    mode: 'normal',
    questions: [
      {
        q: 'Clue 1: Argentine captain. Clue 2: Won the World Cup in 2022. Clue 3: Won the Ballon d\u2019Or a record eight times between 2009 and 2023. Who is he?',
        options: ['Lionel Messi', 'Cristiano Ronaldo', 'Neymar', 'Kylian Mbappé'],
        answer: 0,
        why: 'Messi won a record eight Ballon d\u2019Or awards and captained Argentina to the 2022 World Cup.',
      },
      {
        q: 'Clue 1: Portuguese forward. Clue 2: Five-time Champions League winner. Clue 3: All-time top scorer in men\u2019s international football. Who is he?',
        options: ['Eusébio', 'Luís Figo', 'Cristiano Ronaldo', 'Bruno Fernandes'],
        answer: 2,
        why: 'Cristiano Ronaldo holds the record for the most goals in men\u2019s international football.',
      },
      {
        q: 'Clue 1: Brazilian icon known as "O Rei" (The King). Clue 2: Won the World Cup in 1958, 1962 and 1970. Clue 3: Spent most of his club career at Santos. Who is he?',
        options: ['Ronaldo Nazário', 'Garrincha', 'Zico', 'Pelé'],
        answer: 3,
        why: 'Pelé is the only player in history to have won three World Cups.',
      },
      {
        q: 'Clue 1: French playmaker. Clue 2: Won the 1998 World Cup with France. Clue 3: His left-foot volley won the 2002 Champions League final for Real Madrid. Who is he?',
        options: ['Michel Platini', 'Zinedine Zidane', 'Thierry Henry', 'Patrick Vieira'],
        answer: 1,
        why: 'Zidane\u2019s famous volley against Bayer Leverkusen decided the 2002 Champions League final.',
      },
      {
        q: 'Clue 1: Dutch master of Ajax and Barcelona. Clue 2: Won the Ballon d\u2019Or three times. Clue 3: A famous turn on the ball is named after him. Who is he?',
        options: ['Marco van Basten', 'Ruud Gullit', 'Johan Cruyff', 'Dennis Bergkamp'],
        answer: 2,
        why: 'The "Cruyff Turn", first shown at the 1974 World Cup, is named after Johan Cruyff.',
      },
      {
        q: 'Clue 1: Argentine number 10. Clue 2: Scored the "Hand of God" goal in 1986. Clue 3: A Napoli legend who led Argentina to the 1986 World Cup. Who is he?',
        options: ['Gabriel Batistuta', 'Mario Kempes', 'Diego Maradona', 'Alfredo Di Stéfano'],
        answer: 2,
        why: 'Maradona scored the "Hand of God" and the "Goal of the Century" against England in the same 1986 match.',
      },
      {
        q: 'Clue 1: German goalkeeper. Clue 2: Won the 2014 World Cup. Clue 3: Famous for the "sweeper-keeper" style, rushing far out of his box. Who is he?',
        options: ['Oliver Kahn', 'Marc-André ter Stegen', 'Jens Lehmann', 'Manuel Neuer'],
        answer: 3,
        why: 'Neuer redefined goalkeeping with his sweeper-keeper style and won the 2014 World Cup with Germany.',
      },
      {
        q: 'Clue 1: Spanish midfielder. Clue 2: Barcelona legend. Clue 3: Scored the only goal of the 2010 World Cup final. Who is he?',
        options: ['Xavi Hernández', 'Andrés Iniesta', 'Sergio Busquets', 'Cesc Fàbregas'],
        answer: 1,
        why: 'Iniesta scored the extra-time winner against the Netherlands in the 2010 World Cup final.',
      },
      {
        q: 'Clue 1: Egyptian forward nicknamed "The Egyptian King". Clue 2: Plays for Liverpool. Clue 3: Won the Premier League and the Champions League with Liverpool. Who is he?',
        options: ['Sadio Mané', 'Roberto Firmino', 'Mohamed Salah', 'Son Heung-min'],
        answer: 2,
        why: 'Salah, "The Egyptian King", won the Champions League in 2019 and the Premier League in 2020 with Liverpool.',
      },
      {
        q: 'Clue 1: Polish striker. Clue 2: Joined Bayern Munich from rivals Borussia Dortmund in 2014. Clue 3: Once scored five goals in nine minutes. Who is he?',
        options: ['Thomas Müller', 'Erling Haaland', 'Harry Kane', 'Robert Lewandowski'],
        answer: 3,
        why: 'In September 2015, Lewandowski came off the bench to score five goals in nine minutes against Wolfsburg.',
      },
    ],
  },
  {
    id: 'blitz',
    name: '60-Second Blitz',
    tagline: '60 seconds. 10 rapid-fire questions. Go.',
    icon: '⚡',
    mode: 'blitz',
    questions: [
      {
        q: 'How many players does one football team have on the pitch at the start of a match?',
        options: ['9', '10', '11', '12'],
        answer: 2,
        why: 'A football team fields 11 players, including the goalkeeper.',
      },
      {
        q: 'How long is a standard football match, not counting extra time?',
        options: ['80 minutes', '90 minutes', '100 minutes', '120 minutes'],
        answer: 1,
        why: 'A standard match is two halves of 45 minutes — 90 minutes in total.',
      },
      {
        q: 'What happens to a player who is shown a red card?',
        options: ['He gets a warning', 'He is substituted for free', 'He takes a penalty', 'He is sent off'],
        answer: 3,
        why: 'A red card means the player is sent off and cannot be replaced.',
      },
      {
        q: 'Which player is allowed to handle the ball inside his own penalty area?',
        options: ['The captain', 'The goalkeeper', 'The striker', 'Any defender'],
        answer: 1,
        why: 'Only the goalkeeper may handle the ball inside his own penalty area.',
      },
      {
        q: 'In most league competitions, how many points does a team get for a win?',
        options: ['1', '2', '3', '4'],
        answer: 2,
        why: 'A win is worth three points in most league formats around the world.',
      },
      {
        q: 'What is it called when one player scores three goals in a single match?',
        options: ['A brace', 'A hat-trick', 'A treble', 'A volley'],
        answer: 1,
        why: 'Three goals by one player in a match is a hat-trick; two goals is a brace.',
      },
      {
        q: 'From how far is a penalty kick taken?',
        options: ['6 yards', '10 yards', '18 yards', '12 yards'],
        answer: 3,
        why: 'The penalty spot is 12 yards (11 metres) from the goal line.',
      },
      {
        q: 'Which country won UEFA Euro 2016?',
        options: ['France', 'Portugal', 'Germany', 'Spain'],
        answer: 1,
        why: 'Portugal beat hosts France 1–0 after extra time to win Euro 2016.',
      },
      {
        q: 'How often is the FIFA World Cup held?',
        options: ['Every 2 years', 'Every 3 years', 'Every 4 years', 'Every 5 years'],
        answer: 2,
        why: 'The World Cup has been held every four years since 1930, apart from the war years 1942 and 1946.',
      },
      {
        q: 'Which colour card does a referee show for a caution (a warning)?',
        options: ['Blue', 'Yellow', 'Green', 'White'],
        answer: 1,
        why: 'A yellow card is a caution; a red card is a sending-off.',
      },
    ],
  },
  {
    id: 'club-history',
    name: 'Club History',
    tagline: 'Founding years, famous grounds, record winners.',
    icon: '🏟️',
    mode: 'normal',
    questions: [
      {
        q: 'Which club has won the most European Cup / Champions League titles?',
        options: ['AC Milan', 'Liverpool', 'Real Madrid', 'Bayern Munich'],
        answer: 2,
        why: 'Real Madrid lead the way with a record 15 European Cup / Champions League titles, the latest in 2024.',
      },
      {
        q: 'In which year was FC Barcelona founded?',
        options: ['1902', '1899', '1905', '1910'],
        answer: 1,
        why: 'Barcelona were founded on 29 November 1899 by a group led by Joan Gamper.',
      },
      {
        q: 'Which club is nicknamed "The Red Devils"?',
        options: ['Liverpool', 'Arsenal', 'AC Milan', 'Manchester United'],
        answer: 3,
        why: 'Manchester United are known worldwide as the Red Devils.',
      },
      {
        q: 'Which Italian club has won the European Cup / Champions League the most times, with seven titles?',
        options: ['Inter', 'Juventus', 'AC Milan', 'Roma'],
        answer: 2,
        why: 'AC Milan\u2019s seven European titles make them Italy\u2019s most successful club in the competition.',
      },
      {
        q: 'Which club plays its home matches at Anfield?',
        options: ['Everton', 'Liverpool', 'Newcastle United', 'Leeds United'],
        answer: 1,
        why: 'Anfield has been Liverpool\u2019s home ground since the club was founded in 1892.',
      },
      {
        q: 'Which German club has won the most Bundesliga titles?',
        options: ['Borussia Dortmund', 'Hamburger SV', 'Bayern Munich', 'Werder Bremen'],
        answer: 2,
        why: 'Bayern Munich have won more Bundesliga titles than any other German club.',
      },
      {
        q: 'In which year was Liverpool FC founded?',
        options: ['1878', '1888', '1900', '1892'],
        answer: 3,
        why: 'Liverpool were founded in 1892 after a dispute between Everton and Anfield\u2019s owner.',
      },
      {
        q: 'Which club became the first British team to win the European Cup, in 1967?',
        options: ['Celtic', 'Rangers', 'Manchester United', 'Liverpool'],
        answer: 0,
        why: 'Celtic\u2019s "Lisbon Lions" beat Inter in 1967 to become the first British European champions.',
      },
      {
        q: 'Which club is known in Italy as "La Vecchia Signora" — The Old Lady?',
        options: ['Napoli', 'Juventus', 'Torino', 'Fiorentina'],
        answer: 1,
        why: 'Juventus have carried the nickname "The Old Lady" for over a century.',
      },
      {
        q: 'In which city is the famous club Ajax based?',
        options: ['Rotterdam', 'Eindhoven', 'Amsterdam', 'Utrecht'],
        answer: 2,
        why: 'AFC Ajax are based in Amsterdam and are named after the Greek hero Ajax.',
      },
    ],
  },
  {
    id: 'world-cup',
    name: 'World Cup Legends',
    tagline: 'The greatest stage, the greatest stories.',
    icon: '🏆',
    mode: 'normal',
    questions: [
      {
        q: 'Which country has won the most FIFA World Cups?',
        options: ['Germany', 'Argentina', 'Italy', 'Brazil'],
        answer: 3,
        why: 'Brazil have won the World Cup five times: 1958, 1962, 1970, 1994 and 2002.',
      },
      {
        q: 'Who is the all-time top scorer in World Cup history?',
        options: ['Miroslav Klose', 'Ronaldo Nazário', 'Gerd Müller', 'Pelé'],
        answer: 0,
        why: 'Klose scored 16 World Cup goals across four tournaments, a record set in 2014.',
      },
      {
        q: 'Which country won the very first World Cup in 1930?',
        options: ['Argentina', 'Brazil', 'Uruguay', 'Italy'],
        answer: 2,
        why: 'Hosts Uruguay beat Argentina 4–2 in the final of the first World Cup in 1930.',
      },
      {
        q: 'Who scored a hat-trick for England in the 1966 World Cup final?',
        options: ['Bobby Charlton', 'Geoff Hurst', 'Jimmy Greaves', 'Gary Lineker'],
        answer: 1,
        why: 'Hurst\u2019s hat-trick helped England beat West Germany 4–2 in the 1966 final at Wembley.',
      },
      {
        q: 'Who captained West Germany to the 1974 World Cup and then coached them to the 1990 title?',
        options: ['Lothar Matthäus', 'Franz Beckenbauer', 'Gerd Müller', 'Karl-Heinz Rummenigge'],
        answer: 1,
        why: 'Beckenbauer lifted the trophy as captain in 1974 and as head coach in 1990.',
      },
      {
        q: 'In which year did Argentina win their third World Cup?',
        options: ['2014', '2018', '2022', '1986'],
        answer: 2,
        why: 'Argentina beat France on penalties in the 2022 final in Qatar to win their third star.',
      },
      {
        q: 'Which country both hosted and won the 1998 World Cup?',
        options: ['Brazil', 'France', 'Germany', 'Italy'],
        answer: 1,
        why: 'France won their first World Cup on home soil in 1998, beating Brazil 3–0 in the final.',
      },
      {
        q: 'Which is the only country to have played in every World Cup tournament?',
        options: ['Germany', 'Argentina', 'Brazil', 'Italy'],
        answer: 2,
        why: 'Brazil are the only nation to have qualified for every World Cup finals tournament.',
      },
      {
        q: 'Maradona\u2019s "Goal of the Century" at the 1986 World Cup was scored against which country?',
        options: ['Brazil', 'Germany', 'England', 'Uruguay'],
        answer: 2,
        why: 'Maradona dribbled past five England players to score the "Goal of the Century" in the 1986 quarter-final.',
      },
      {
        q: 'Who scored Germany\u2019s winning goal in the 2014 World Cup final against Argentina?',
        options: ['Thomas Müller', 'Toni Kroos', 'Philipp Lahm', 'Mario Götze'],
        answer: 3,
        why: 'Substitute Mario Götze scored the extra-time winner in the 2014 final in Rio de Janeiro.',
      },
    ],
  },
  {
    id: 'daily',
    name: 'Daily Quiz',
    tagline: 'Five fresh questions every day. Keep the streak alive.',
    icon: '📅',
    mode: 'daily',
    // Pool of 10 — 5 are picked deterministically by date each day.
    questions: [
      {
        q: 'Which club has won the most Premier League titles?',
        options: ['Arsenal', 'Manchester City', 'Manchester United', 'Chelsea'],
        answer: 2,
        why: 'Manchester United have won a record 13 Premier League titles, all under Sir Alex Ferguson.',
      },
      {
        q: 'Which country won the 2018 FIFA World Cup?',
        options: ['Croatia', 'France', 'Belgium', 'England'],
        answer: 1,
        why: 'France beat Croatia 4–2 in the 2018 final in Moscow to win their second World Cup.',
      },
      {
        q: 'Which stadium is nicknamed "The Theatre of Dreams"?',
        options: ['Anfield', 'Old Trafford', 'Stamford Bridge', 'Wembley'],
        answer: 1,
        why: 'Old Trafford, home of Manchester United, is famous as the Theatre of Dreams.',
      },
      {
        q: 'Ronaldo Nazário — "O Fenômeno" — comes from which country?',
        options: ['Portugal', 'Argentina', 'Spain', 'Brazil'],
        answer: 3,
        why: 'Ronaldo Nazário is Brazilian and won the World Cup in 1994 and 2002.',
      },
      {
        q: 'Which club did Pep Guardiola manage immediately before Manchester City?',
        options: ['Barcelona', 'Bayern Munich', 'Chelsea', 'Real Madrid'],
        answer: 1,
        why: 'Guardiola coached Bayern Munich from 2013 to 2016 before joining Manchester City.',
      },
      {
        q: 'Which country won the 2010 FIFA World Cup?',
        options: ['Netherlands', 'Germany', 'Spain', 'Brazil'],
        answer: 2,
        why: 'Spain won their only World Cup in 2010, beating the Netherlands 1–0 in the final.',
      },
      {
        q: 'In the famous 2005 "Miracle of Istanbul", which club came back from 3–0 down to win the Champions League final?',
        options: ['AC Milan', 'Liverpool', 'Barcelona', 'Bayern Munich'],
        answer: 1,
        why: 'Liverpool scored three times in six second-half minutes, then beat AC Milan on penalties.',
      },
      {
        q: 'Which superstar is known around the world by the nickname "CR7"?',
        options: ['Cristiano Ronaldo', 'Ronaldinho', 'Rivaldo', 'Romário'],
        answer: 0,
        why: 'CR7 combines Cristiano Ronaldo\u2019s initials with his famous number 7 shirt.',
      },
      {
        q: 'In which country was the 2014 FIFA World Cup held?',
        options: ['South Africa', 'Russia', 'Brazil', 'Germany'],
        answer: 2,
        why: 'Brazil hosted the 2014 World Cup, which Germany won by beating Argentina in the final.',
      },
      {
        q: 'Which club plays its home matches at Camp Nou?',
        options: ['Real Madrid', 'Atlético Madrid', 'Valencia', 'FC Barcelona'],
        answer: 3,
        why: 'Camp Nou in Barcelona has been FC Barcelona\u2019s home since 1957.',
      },
    ],
  },
]

export const QUESTION_TIME = 20 // seconds per question in normal / daily modes
export const BLITZ_TIME = 60 // total seconds for the whole Blitz mode
export const POINTS_PER_CORRECT = 10
