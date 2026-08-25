/* ============ SCORERS.JS ============
   Everything on the "Top Scorers & Rivalries" tab.

   Depends on:
     - static/data/players.js  → scorers, goldenBallWinners, liveGoldenBoot2026, goldenBootByYear, legends
     - static/data/teams.js    → rivalries

   NOTE: rivalries rendering lives here (not in a separate teams.js) since
   it's on the same tab as the scorer tables.
*/

/* ---- All-time top scorers table ---- */
const maxGoals = Math.max(...scorers.map(s => s.goals));
document.getElementById('scorersBody').innerHTML = scorers.map(s => `
  <tr>
    <td>${s.name}</td>
    <td style="color:var(--muted)">${s.nation}</td>
    <td class="mono">${s.goals}</td>
    <td style="width:120px;"><div class="bar-track"><div class="bar-fill" style="width:${(s.goals / maxGoals * 100).toFixed(0)}%"></div></div></td>
  </tr>
`).join('');

/* ---- Historic rivalries ---- */
document.getElementById('rivalryList').innerHTML = rivalries.map(r => {
    const total = r.w + r.d + r.l;
    return `
  <div class="rivalry">
    <div class="teams"><span>${r.a}</span><span style="color:var(--muted)">vs</span><span>${r.b}</span></div>
    <div class="wdl">
      <div style="width:${r.w / total * 100}%"></div>
      <div style="width:${r.d / total * 100}%"></div>
      <div style="width:${r.l / total * 100}%"></div>
    </div>
    <div class="legend"><span>${r.a} W ${r.w}</span><span>Draw ${r.d}</span><span>${r.b} W ${r.l}</span></div>
  </div>`;
}).join('');

/* ---- Live 2026 Golden Boot race ---- */
document.getElementById('liveAsOf').textContent = "as of " + liveGoldenBoot2026.asOf;
document.getElementById('liveRaceList').innerHTML = liveGoldenBoot2026.standings.map((p, i) => `
  <div class="live-row">
    <span class="rank">${i + 1}</span>
    <span class="pname">${p.name}<span class="pnation">${p.nation}</span></span>
    <span class="pgoals">${p.goals}</span>
  </div>
`).join('');

/* ---- Golden Ball winners (best player of the tournament) ---- */
document.getElementById('goldenBallBody').innerHTML = goldenBallWinners.map(g => `
  <tr><td class="mono">${g.year}</td><td>${g.player}</td><td style="color:var(--muted)">${g.nation}</td></tr>
`).join('');

/* ---- Golden Boot winner of every individual tournament ---- */
document.getElementById('goldenBootByYearBody').innerHTML = goldenBootByYear.map(g => `
  <tr><td class="mono">${g.year}</td><td>${g.player}</td><td style="color:var(--muted)">${g.nation}</td><td class="mono">${g.goals}</td></tr>
`).join('');

/* ---- Player legend profile cards ---- */
document.getElementById('legendList').innerHTML = legends.map(l => `
  <div class="legend-card">
    <div class="lname">${l.name}</div>
    <div class="lmeta">${l.nation} · ${l.years}</div>
    <p>${l.blurb}</p>
  </div>
`).join('');
