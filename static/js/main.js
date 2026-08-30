/* ============ MAIN.JS ============
   Core page behavior: tab navigation, hero scoreboard count-up animation,
   the full tournament history table, and the sentiment cards.

   Depends on (must be loaded first, via <script> tags in index.html):
     - static/data/tournaments.js  → tournaments
     - static/data/sentiment.js    → moments
*/

/* ---- Tab switching ---- */
document.querySelectorAll('.tab').forEach(tab => {

    tab.addEventListener('click', () => {

        document.querySelectorAll('.tab').forEach(t =>
            t.classList.remove('active')
        );

        document.querySelectorAll('.panel').forEach(p =>
            p.classList.remove('active')
        );

        tab.classList.add('active');

        const panel = document.getElementById(tab.dataset.panel);

        if (panel) panel.classList.add('active');
    });
});

/* ---- Hero scoreboard count-up ---- */
document.querySelectorAll('.scoreboard .num').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    let cur = 0;
    const step = Math.max(1, Math.round(target / 40));
    const t = setInterval(() => {
        cur += step;
        if (cur >= target) { cur = target; clearInterval(t); }
        el.textContent = cur.toLocaleString();
    }, 25);
});

/* ---- Full tournament history table (1930-2026) ---- */
document.getElementById('tournamentsBody').innerHTML = tournaments.map(t => `
  <tr>
    <td class="mono">${t.year}</td>
    <td style="color:var(--muted)">${t.host}</td>
    <td>${t.winner ?? '<span style="color:var(--muted)">TBD</span>'}</td>
    <td style="color:var(--muted)">${t.runnerUp ?? '—'}</td>
    <td style="color:var(--muted)">${t.third ?? '—'}</td>
    <td class="mono" style="font-size:12px;">${t.finalScore}</td>
    <td class="mono">${t.teams}</td>
  </tr>
`).join('');

/* ---- Sentiment cards ---- */
document.getElementById('sentimentList').innerHTML = moments.map(m => {
    const pct = ((m.sentiment + 1) / 2 * 100).toFixed(0);
    const color = m.sentiment > 0.3 ? "#6fd99a" : m.sentiment < -0.2 ? "#c1443c" : "#e4c049";
    const tone = m.sentiment > 0.3 ? "Positive" : m.sentiment < -0.2 ? "Negative" : "Mixed / Neutral";
    return `
    <div class="quote-card">
      <div class="meta"><span class="match">${m.match}</span><span class="year">${m.year}</span></div>
      <p>${m.note}</p>
      <div class="sent-gauge"><div class="fill" style="width:${pct}%; background:${color};"></div></div>
      <div class="sent-label"><span>${tone}</span><span>score ${m.sentiment.toFixed(2)}</span></div>
    </div>`;
}).join('');
// ---- Real-time clock ----
function updateClock() {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const seconds = now.getSeconds().toString().padStart(2, '0');
  document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
}
setInterval(updateClock, 1000);
updateClock();
