const winners = {
  1930:"Uruguay",1934:"Italy",1938:"Italy",1950:"Uruguay",1954:"West Germany",
  1958:"Brazil",1962:"Brazil",1966:"England",1970:"Brazil",1974:"West Germany",
  1978:"Argentina",1982:"Italy",1986:"Argentina",1990:"West Germany",1994:"Brazil",
  1998:"France",2002:"Brazil",2006:"Italy",2010:"Spain",2014:"Germany",2018:"France",2022:"Argentina"
};

// Full tournament-by-tournament record: host, winner, runner-up, third place, final score, scale
const tournaments = [
  {year:1930, host:"Uruguay", winner:"Uruguay", runnerUp:"Argentina", third:null, finalScore:"4–2", teams:13, matches:18, goals:70, attendanceK:24},
  {year:1934, host:"Italy", winner:"Italy", runnerUp:"Czechoslovakia", third:"Germany", finalScore:"2–1 (aet)", teams:16, matches:17, goals:70, attendanceK:23},
  {year:1938, host:"France", winner:"Italy", runnerUp:"Hungary", third:"Brazil", finalScore:"4–2", teams:15, matches:18, goals:84, attendanceK:20},
  {year:1950, host:"Brazil", winner:"Uruguay", runnerUp:"Brazil", third:"Sweden", finalScore:"2–1 (final group match)", teams:13, matches:22, goals:88, attendanceK:46},
  {year:1954, host:"Switzerland", winner:"West Germany", runnerUp:"Hungary", third:"Austria", finalScore:"3–2", teams:16, matches:26, goals:140, attendanceK:34},
  {year:1958, host:"Sweden", winner:"Brazil", runnerUp:"Sweden", third:"France", finalScore:"5–2", teams:16, matches:35, goals:126, attendanceK:23},
  {year:1962, host:"Chile", winner:"Brazil", runnerUp:"Czechoslovakia", third:"Chile", finalScore:"3–1", teams:16, matches:32, goals:89, attendanceK:28},
  {year:1966, host:"England", winner:"England", runnerUp:"West Germany", third:"Portugal", finalScore:"4–2 (aet)", teams:16, matches:32, goals:89, attendanceK:47},
  {year:1970, host:"Mexico", winner:"Brazil", runnerUp:"Italy", third:"West Germany", finalScore:"4–1", teams:16, matches:32, goals:95, attendanceK:50},
  {year:1974, host:"West Germany", winner:"West Germany", runnerUp:"Netherlands", third:"Poland", finalScore:"2–1", teams:16, matches:38, goals:97, attendanceK:53},
  {year:1978, host:"Argentina", winner:"Argentina", runnerUp:"Netherlands", third:"Brazil", finalScore:"3–1 (aet)", teams:16, matches:38, goals:102, attendanceK:41},
  {year:1982, host:"Spain", winner:"Italy", runnerUp:"West Germany", third:"Poland", finalScore:"3–1", teams:24, matches:52, goals:146, attendanceK:40},
  {year:1986, host:"Mexico", winner:"Argentina", runnerUp:"West Germany", third:"France", finalScore:"3–2", teams:24, matches:52, goals:132, attendanceK:46},
  {year:1990, host:"Italy", winner:"West Germany", runnerUp:"Argentina", third:"Italy", finalScore:"1–0", teams:24, matches:52, goals:115, attendanceK:48},
  {year:1994, host:"United States", winner:"Brazil", runnerUp:"Italy", third:"Sweden", finalScore:"0–0 (3–2 pens)", teams:24, matches:52, goals:141, attendanceK:69},
  {year:1998, host:"France", winner:"France", runnerUp:"Brazil", third:"Croatia", finalScore:"3–0", teams:32, matches:64, goals:171, attendanceK:44},
  {year:2002, host:"South Korea / Japan", winner:"Brazil", runnerUp:"Germany", third:"Turkey", finalScore:"2–0", teams:32, matches:64, goals:161, attendanceK:43},
  {year:2006, host:"Germany", winner:"Italy", runnerUp:"France", third:"Germany", finalScore:"1–1 (5–3 pens)", teams:32, matches:64, goals:147, attendanceK:52},
  {year:2010, host:"South Africa", winner:"Spain", runnerUp:"Netherlands", third:"Germany", finalScore:"1–0 (aet)", teams:32, matches:64, goals:145, attendanceK:49},
  {year:2014, host:"Brazil", winner:"Germany", runnerUp:"Argentina", third:"Netherlands", finalScore:"1–0 (aet)", teams:32, matches:64, goals:171, attendanceK:53},
  {year:2018, host:"Russia", winner:"France", runnerUp:"Croatia", third:"Belgium", finalScore:"4–2", teams:32, matches:64, goals:169, attendanceK:47},
  {year:2022, host:"Qatar", winner:"Argentina", runnerUp:"France", third:"Croatia", finalScore:"3–3 (4–2 pens)", teams:32, matches:64, goals:172, attendanceK:51},
  {year:2026, host:"USA / Canada / Mexico", winner:null, runnerUp:null, third:null, finalScore:"In progress — final Jul 19, 2026", teams:48, matches:104, goals:null, attendanceK:null},
];

const goalsPerMatch = {
  1930:3.9,1938:4.7,1950:4.0,1958:3.6,1966:2.8,1974:2.6,1982:2.8,1990:2.2,1998:2.7,2006:2.3,2014:2.7,2022:2.7
};
const attendanceThousands = {
  1930:24,1938:20,1950:46,1958:23,1966:47,1974:53,1982:40,1990:48,1998:44,2006:52,2014:53,2022:53
};

