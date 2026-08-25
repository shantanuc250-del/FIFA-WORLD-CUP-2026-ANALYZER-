const scorers = [
  {name:"Lionel Messi", nation:"Argentina", goals:21},
  {name:"Kylian Mbappé", nation:"France", goals:20},
  {name:"Miroslav Klose", nation:"Germany", goals:16},
  {name:"Ronaldo Nazário", nation:"Brazil", goals:15},
  {name:"Gerd Müller", nation:"West Germany", goals:14},
  {name:"Just Fontaine", nation:"France", goals:13},
  {name:"Harry Kane", nation:"England", goals:13},
  {name:"Pelé", nation:"Brazil", goals:12},
  {name:"Sándor Kocsis", nation:"Hungary", goals:11},
  {name:"Jürgen Klinsmann", nation:"Germany", goals:11},
  {name:"Gabriel Batistuta", nation:"Argentina", goals:10},
  {name:"Thomas Müller", nation:"Germany", goals:10},
];

// Golden Ball (best player of the tournament) winners since the award began in 1982
const goldenBallWinners = [
  {year:1982, player:"Paolo Rossi", nation:"Italy"},
  {year:1986, player:"Diego Maradona", nation:"Argentina"},
  {year:1990, player:"Salvatore Schillaci", nation:"Italy"},
  {year:1994, player:"Romário", nation:"Brazil"},
  {year:1998, player:"Ronaldo Nazário", nation:"Brazil"},
  {year:2002, player:"Oliver Kahn", nation:"Germany"},
  {year:2006, player:"Zinedine Zidane", nation:"France"},
  {year:2010, player:"Diego Forlán", nation:"Uruguay"},
  {year:2014, player:"Lionel Messi", nation:"Argentina"},
  {year:2018, player:"Luka Modrić", nation:"Croatia"},
  {year:2022, player:"Lionel Messi", nation:"Argentina"},
];

// Live snapshot of the 2026 Golden Boot race — tournament in progress
const liveGoldenBoot2026 = {

  asOf: "July 10, 2026 — Quarter Finals",

  standings: [

    {
      name: "Kylian Mbappé",
      nation: "France",
      goals: 8
    },

    {
      name: "Lionel Messi",
      nation: "Argentina",
      goals: 8
    },

    {
      name: "Erling Haaland",
      nation: "Norway",
      goals: 7
    },

    {
      name: "Harry Kane",
      nation: "England",
      goals: 6
    },

    {
      name: "Ousmane Dembélé",
      nation: "France",
      goals: 5
    }

  ]

};

// Short profiles on a handful of the sport's most decorated individual players
// The leading goalscorer of every individual tournament, 1930-2022 (some years were shared)
const goldenBootByYear = [
  {year:1930, player:"Guillermo Stábile", nation:"Argentina", goals:8},
  {year:1934, player:"Oldřich Nejedlý", nation:"Czechoslovakia", goals:5},
  {year:1938, player:"Leônidas", nation:"Brazil", goals:7},
  {year:1950, player:"Ademir", nation:"Brazil", goals:9},
  {year:1954, player:"Sándor Kocsis", nation:"Hungary", goals:11},
  {year:1958, player:"Just Fontaine", nation:"France", goals:13},
  {year:1962, player:"Garrincha (shared, 6 players)", nation:"Brazil", goals:4},
  {year:1966, player:"Eusébio", nation:"Portugal", goals:9},
  {year:1970, player:"Gerd Müller", nation:"West Germany", goals:10},
  {year:1974, player:"Grzegorz Lato", nation:"Poland", goals:7},
  {year:1978, player:"Mario Kempes", nation:"Argentina", goals:6},
  {year:1982, player:"Paolo Rossi", nation:"Italy", goals:6},
  {year:1986, player:"Gary Lineker", nation:"England", goals:6},
  {year:1990, player:"Salvatore Schillaci", nation:"Italy", goals:6},
  {year:1994, player:"Oleg Salenko & Hristo Stoichkov (shared)", nation:"Russia / Bulgaria", goals:6},
  {year:1998, player:"Davor Šuker", nation:"Croatia", goals:6},
  {year:2002, player:"Ronaldo Nazário", nation:"Brazil", goals:8},
  {year:2006, player:"Miroslav Klose", nation:"Germany", goals:5},
  {year:2010, player:"Thomas Müller", nation:"Germany", goals:5},
  {year:2014, player:"James Rodríguez", nation:"Colombia", goals:6},
  {year:2018, player:"Harry Kane", nation:"England", goals:6},
  {year:2022, player:"Kylian Mbappé", nation:"France", goals:8},
];

const legends = [
  {name:"Pelé", nation:"Brazil", years:"1958–1970", blurb:"The only player to win three World Cups, breaking through as a 17-year-old in 1958 and anchoring Brazil's golden generation through 1970."},
  {name:"Diego Maradona", nation:"Argentina", years:"1986", blurb:"Carried Argentina to the 1986 title almost single-handedly, producing two of the tournament's most debated and most celebrated goals in the same match."},
  {name:"Zinedine Zidane", nation:"France", years:"1998–2006", blurb:"Scored twice in the 1998 final to deliver France's first title, then returned in 2006 to win the Golden Ball despite the final ending in his sending-off."},
  {name:"Lionel Messi", nation:"Argentina", years:"2006–2026", blurb:"The tournament's all-time leading scorer as of 2026, and the only two-time Golden Ball winner, finally lifting the trophy itself in 2022."},
  {name:"Kylian Mbappé", nation:"France", years:"2018–2026", blurb:"A World Cup winner at 19 in 2018 and scorer of a final hat-trick in 2022 — now closing in on the tournament's all-time scoring record."},
  {name:"Ronaldo Nazário", nation:"Brazil", years:"1994–2006", blurb:"Overcame a pre-final medical scare in 1998 to become the 2002 tournament's Golden Boot winner and a two-time World Cup champion."},
  {name:"Cristiano Ronaldo", nation:"Portugal", years:"2006–2026", blurb:"The only player to score in six different World Cups, and — as of 2026 — the oldest player ever to score in the tournament, doing so in his fifth and likely final appearance."},
];

