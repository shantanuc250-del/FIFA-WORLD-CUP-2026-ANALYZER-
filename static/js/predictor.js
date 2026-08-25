/* ============ PREDICTOR.JS ============
   Match Predictor tab: populates the team dropdowns and runs the
   simplified attack/defense-rating formula when "Simulate Match" is clicked.

   Depends on:
     - static/data/teams.js  → teams
*/

const teamA = document.getElementById('teamA');
const teamB = document.getElementById('teamB');
teams.forEach(t => {
    teamA.innerHTML += `<option value="${t.name}">${t.name}</option>`;
    teamB.innerHTML += `<option value="${t.name}">${t.name}</option>`;
});
teamB.selectedIndex = 1;

document.getElementById('simulateBtn').addEventListener('click', () => {
    const a = teams.find(t => t.name === teamA.value);
    const b = teams.find(t => t.name === teamB.value);

    const strengthA = a.atk * 0.6 + a.def * 0.4;
    const strengthB = b.atk * 0.6 + b.def * 0.4;
    const diff = strengthA - strengthB;

    // logistic-ish split into win/draw/loss
    let pA = 1 / (1 + Math.exp(-diff / 12));
    let pB = 1 - pA;
    let pDraw = 0.24 * (1 - Math.abs(diff) / 60);
    pDraw = Math.max(0.08, pDraw);
    pA = pA * (1 - pDraw); pB = pB * (1 - pDraw);
    const sum = pA + pB + pDraw;
    pA /= sum; pB /= sum; pDraw /= sum;

    document.getElementById('pctNameA').textContent = a.name;
    document.getElementById('pctNameB').textContent = b.name;
    document.getElementById('pctBarA').style.width = (pA * 100).toFixed(0) + '%';
    document.getElementById('pctBarD').style.width = (pDraw * 100).toFixed(0) + '%';
    document.getElementById('pctBarB').style.width = (pB * 100).toFixed(0) + '%';
    document.getElementById('pctValA').textContent = (pA * 100).toFixed(0) + '%';
    document.getElementById('pctValD').textContent = (pDraw * 100).toFixed(0) + '%';
    document.getElementById('pctValB').textContent = (pB * 100).toFixed(0) + '%';

    const goalsA = Math.max(0, Math.round((a.atk - b.def) / 28 + Math.random() * 1.4));
    const goalsB = Math.max(0, Math.round((b.atk - a.def) / 28 + Math.random() * 1.4));
    document.getElementById('scoreOut').textContent = `${goalsA} : ${goalsB}`;
    document.getElementById('probResult').style.display = 'block';
});
