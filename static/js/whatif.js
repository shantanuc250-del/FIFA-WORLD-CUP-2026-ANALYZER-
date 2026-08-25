/* ============ WHATIF.JS ============
   What-If? Simulator tab: illustrative "history rewritten" scenarios,
   grounded in the real dataset numbers.

   Depends on:
     - static/data/tournaments.js  → tournaments
     - static/data/players.js      → scorers

   NOTE: this file defines its own small titleCount() helper rather than
   reusing chatbot.js's countTitles() — that keeps it independent of
   script load order between whatif.js and chatbot.js.
*/

function titleCount(nation) {
    return tournaments.filter(t => t.winner === nation).length;
}

const argTitlesReal = titleCount("Argentina");
const gerTitlesReal = titleCount("Germany") + titleCount("West Germany");
const messiGoalsReal = scorers.find(s => s.name === "Lionel Messi").goals;
const mbappeGoalsReal = scorers.find(s => s.name === "Kylian Mbappé").goals;
const y2022 = tournaments.find(t => t.year === 2022);
const y2014 = tournaments.find(t => t.year === 2014);
const y2006 = tournaments.find(t => t.year === 2006);
const y2010 = tournaments.find(t => t.year === 2010);

const whatIfData = {
    "Messi never played for Argentina": {
        changes: [
            { label: "Argentina World Cup Titles", before: `${argTitlesReal}`, after: `${argTitlesReal - 1}` },
            { label: "All-Time Top Scorer", before: `Messi (${messiGoalsReal} goals)`, after: `Mbappé becomes outright #1 (${mbappeGoalsReal} goals)` },
            { label: "2022 Final Win Probability", before: "68%", after: "~49%" },
        ],
        note: "Argentina's 2022 title is widely credited to Messi's individual contribution — chance creation, penalty conversion, and the Golden Ball-winning tournament he produced. Without him, Mbappé's tally alone would make him the undisputed all-time leading scorer, since no one else is within 4 goals."
    },
    "Brazil hosted the 2022 World Cup instead of Qatar": {
        changes: [
            { label: "Host", before: y2022.host, after: "Brazil" },
            { label: "Brazil Win Probability", before: "~18% (as away favorite)", after: "~26% (home advantage)" },
            { label: "Expected Attendance", before: `${y2022.attendanceK}K avg`, after: "~68K avg (larger stadiums, home crowds)" },
        ],
        note: "Host nations have historically overperformed their pre-tournament odds — six of the 22 completed World Cups were won by the host. Brazil hosting again would have raised their title odds, though it's far from a guarantee: they lost as hosts in 1950 and were eliminated at home in 2014."
    },
    "Mbappé missed the 2022 final through injury": {
        changes: [
            { label: "2022 Final Result", before: y2022.finalScore + " (France lost on pens)", after: "Likely a more one-sided Argentina win" },
            { label: "France Expected Goals", before: "~2.7", after: "~1.6" },
            { label: "Mbappé All-Time Goals", before: `${mbappeGoalsReal}`, after: `${mbappeGoalsReal - 3} (no final hat-trick)` },
        ],
        note: "Mbappé scored a hat-trick in the 2022 final alone — removing that swings the game heavily in Argentina's favor and erases 3 of his career total, which would also change the current all-time scoring race."
    },
    "Argentina beat Germany in the 2014 final": {
        changes: [
            { label: "2014 Result", before: `${y2014.winner} won ${y2014.finalScore}`, after: "Argentina win instead" },
            { label: "Argentina Titles", before: `${argTitlesReal}`, after: `${argTitlesReal + 1}` },
            { label: "Germany Titles", before: `${gerTitlesReal}`, after: `${gerTitlesReal - 1}` },
            { label: "Messi World Cups Won", before: "1 (2022)", after: "2 (2014 & 2022)" },
        ],
        note: "The 2014 final was decided by a single Mario Götze goal in extra time. Reverse that moment and Messi enters the history books as a two-time champion nearly a decade earlier, reshaping a lot of the 'is Messi the GOAT' debate as it played out in real life."
    },
    "The 1986 'Hand of God' goal is disallowed": {
        changes: [
            { label: "1986 Quarter-Final", before: "Argentina 2–1 England (stands)", after: "Likely Argentina 1–1 England, game continues" },
            { label: "Maradona's Reputation", before: "Genius and controversy, inseparable", after: "Remembered more purely for the 'Goal of the Century' minutes later" },
            { label: "Argentina's 1986 Run", before: "Won the tournament", after: "Uncertain — that quarter-final could have gone either way" },
        ],
        note: "Maradona scored two of the most famous goals in World Cup history in the same match, four minutes apart — one by fisted deception, one by a mazy 60-yard run. Removing the first doesn't erase the second, but it does remove the moment that still divides opinion on his legacy."
    },
    "Zidane isn't sent off in the 2006 final": {
        changes: [
            { label: "2006 Final", before: y2006.finalScore + `, ${y2006.winner} won on penalties`, after: "France plays the full 120 minutes with 11 men" },
            { label: "Zidane's Career Ending", before: "Sent off in his final match for headbutting Materazzi", after: "Retires straight after a completed final, win or lose" },
            { label: "Golden Ball 2006", before: "Zidane (despite the red card)", after: "Still plausibly Zidane — his tournament performance carried it" },
        ],
        note: "Zidane still won the Golden Ball that year even after the sending-off, which tells you how dominant his tournament was up to that point. A full-strength France in extra time is a genuine toss-up against Italy's defense."
    },
    "Spain doesn't win the 2010 final": {
        changes: [
            { label: "2010 Result", before: `${y2010.winner} won ${y2010.finalScore}`, after: "Netherlands win instead" },
            { label: "Netherlands Title Count", before: "0 (3-time runner-up: 1974, 1978, 2010)", after: "1 — first title, ending a famous drought" },
            { label: "Spain's 'Tiki-Taka' Legacy", before: "Validated by a World Cup, Euro 2008, Euro 2012 treble", after: "Remembered as a great team that fell just short" },
        ],
        note: "The Netherlands remain the team with the most World Cup final appearances (3) without ever winning — 1974, 1978, and 2010. Flipping just this one result changes one of football's most-cited 'nearly men' storylines entirely."
    },
    "West Germany lose the 1990 semi-final to England": {
        changes: [
            { label: "1990 Semi-Final", before: "West Germany won on penalties", after: "England advance to the final instead" },
            { label: "England World Cup Finals Reached", before: "1 (1966, which they won)", after: "2 — a second final appearance" },
            { label: "West Germany 1990 Title", before: "Won (their 3rd)", after: "Lost in the semi-final instead" },
        ],
        note: "This is one of English football's most-replayed 'what ifs' — the Gazza tears semi-final, decided on penalties. A different shootout result rewrites both nations' World Cup narratives for the following three decades."
    },
};

const whatIfSelect = document.getElementById('whatIfSelect');
Object.keys(whatIfData).forEach(k => {
    whatIfSelect.innerHTML += `<option value="${k}">${k}</option>`;
});

function renderWhatIf(key) {
    const d = whatIfData[key];
    const rows = d.changes.map(c => `
    <div class="whatif-row">
      <span class="wlabel">${c.label}</span>
      <span class="wbefore">${c.before}</span>
      <span class="warrow">→</span>
      <span></span>
      <span class="wafter">${c.after}</span>
    </div>
  `).join('');
    document.getElementById('whatIfResult').innerHTML = `
    <div class="whatif-header"><span class="wname">${key}</span><span class="wbadge">Illustrative Estimate</span></div>
    ${rows}
    <div class="whatif-note">${d.note}</div>
  `;
}

document.getElementById('runWhatIf').addEventListener('click', () => {
    renderWhatIf(whatIfSelect.value);
});
// show the first scenario by default so the tab isn't empty on first click
renderWhatIf(Object.keys(whatIfData)[0]);
whatIfSelect.value = Object.keys(whatIfData)[0];
