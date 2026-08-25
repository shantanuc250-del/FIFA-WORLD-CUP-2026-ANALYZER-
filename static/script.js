/* ============ TAB SWITCHING ============ */
document.querySelectorAll('.tab').forEach(tab=>{
  tab.addEventListener('click', ()=>{
    document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
    document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.panel).classList.add('active');
  });
});

/* ============ SCOREBOARD COUNT-UP ============ */
document.querySelectorAll('.scoreboard .num').forEach(el=>{
  const target = parseInt(el.dataset.count,10);
  let cur = 0;
  const step = Math.max(1, Math.round(target/40));
  const t = setInterval(()=>{
    cur += step;
    if(cur>=target){ cur = target; clearInterval(t); }
    el.textContent = cur.toLocaleString();
  }, 25);
});

/* ============ CHARTS ============ */
Chart.defaults.color = "#8fa79a";
Chart.defaults.font.family = "JetBrains Mono";
Chart.defaults.borderColor = "rgba(237,239,231,0.08)";

new Chart(document.getElementById('goalsChart'), {
  type:'line',
  data:{
    labels:Object.keys(goalsPerMatch),
    datasets:[{
      data:Object.values(goalsPerMatch),
      borderColor:"#6fd99a", backgroundColor:"rgba(111,217,154,0.12)",
      fill:true, tension:0.35, pointRadius:3, pointBackgroundColor:"#6fd99a"
    }]
  },
  options:{ plugins:{legend:{display:false}}, scales:{ y:{ suggestedMin:1.5 } } }
});

new Chart(document.getElementById('attendanceChart'), {
  type:'bar',
  data:{
    labels:Object.keys(attendanceThousands),
    datasets:[{
      data:Object.values(attendanceThousands),
      backgroundColor:"#d8b463"
    }]
  },
  options:{ plugins:{legend:{display:false}} }
});

new Chart(document.getElementById('clusterChart'), {
  type:'scatter',
  data:{
    datasets: Object.keys(clusterColors).map(c=>({
      label:c,
      data: teams.filter(t=>t.cluster===c).map(t=>({x:t.atk,y:t.def, label:t.name})),
      backgroundColor: clusterColors[c],
      pointRadius:7
    }))
  },
  options:{
    plugins:{
      legend:{ display:false },
      tooltip:{ callbacks:{ label: ctx => ctx.raw.label + " — atk " + ctx.raw.x + " / def " + ctx.raw.y } }
    },
    scales:{
      x:{ title:{ display:true, text:'Attack Rating', color:"#8fa79a" }, min:45, max:100 },
      y:{ title:{ display:true, text:'Defense Rating', color:"#8fa79a" }, min:45, max:100 }
    }
  }
});

/* ============ TOURNAMENTS HISTORY TABLE ============ */
document.getElementById('tournamentsBody').innerHTML = tournaments.map(t=>`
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

/* ============ SCORERS TABLE ============ */
function renderScorers() {

    const maxGoals = Math.max(...scorers.map(s => s.goals));

    document.getElementById("scorersBody").innerHTML =
        scorers.map(s => `
        <tr>
            <td>${s.name}</td>
            <td>${s.country}</td>
            <td>${s.goals}</td>
            <td>
                <div class="bar-track">
                    <div class="bar-fill"
                        style="width:${(s.goals/maxGoals)*100}%">
                    </div>
                </div>
            </td>
        </tr>
    `).join("");

}

/* ============ LIVE 2026 GOLDEN BOOT RACE ============ */
document.getElementById('liveAsOf').textContent = "as of " + liveGoldenBoot2026.asOf;
document.getElementById('liveRaceList').innerHTML = liveGoldenBoot2026.standings.map((p,i)=>`
  <div class="live-row">
    <span class="rank">${i+1}</span>
    <span class="pname">${p.name}<span class="pnation">${p.nation}</span></span>
    <span class="pgoals">${p.goals}</span>
  </div>
`).join('');

/* ============ GOLDEN BALL WINNERS ============ */
document.getElementById('goldenBallBody').innerHTML = goldenBallWinners.map(g=>`
  <tr><td class="mono">${g.year}</td><td>${g.player}</td><td style="color:var(--muted)">${g.nation}</td></tr>
`).join('');

/* ============ GOLDEN BOOT (TOP SCORER PER TOURNAMENT) ============ */
document.getElementById('goldenBootByYearBody').innerHTML = goldenBootByYear.map(g=>`
  <tr><td class="mono">${g.year}</td><td>${g.player}</td><td style="color:var(--muted)">${g.nation}</td><td class="mono">${g.goals}</td></tr>
`).join('');

/* ============ PLAYER LEGEND PROFILES ============ */
document.getElementById('legendList').innerHTML = legends.map(l=>`
  <div class="legend-card">
    <div class="lname">${l.name}</div>
    <div class="lmeta">${l.nation} · ${l.years}</div>
    <p>${l.blurb}</p>
  </div>
`).join('');

/* ============ RIVALRIES ============ */
document.getElementById('rivalryList').innerHTML = rivalries.map(r=>{
  const total = r.w+r.d+r.l;
  return `
  <div class="rivalry">
    <div class="teams"><span>${r.a}</span><span style="color:var(--muted)">vs</span><span>${r.b}</span></div>
    <div class="wdl">
      <div style="width:${r.w/total*100}%"></div>
      <div style="width:${r.d/total*100}%"></div>
      <div style="width:${r.l/total*100}%"></div>
    </div>
    <div class="legend"><span>${r.a} W ${r.w}</span><span>Draw ${r.d}</span><span>${r.b} W ${r.l}</span></div>
  </div>`;
}).join('');

/* ============ PREDICTOR ============ */
const teamA = document.getElementById('teamA');
const teamB = document.getElementById('teamB');
teams.forEach(t=>{
  teamA.innerHTML += `<option value="${t.name}">${t.name}</option>`;
  teamB.innerHTML += `<option value="${t.name}">${t.name}</option>`;
});
teamB.selectedIndex = 1;

document.getElementById('simulateBtn').addEventListener('click', ()=>{
  const a = teams.find(t=>t.name===teamA.value);
  const b = teams.find(t=>t.name===teamB.value);

  const strengthA = a.atk*0.6 + a.def*0.4;
  const strengthB = b.atk*0.6 + b.def*0.4;
  const diff = strengthA - strengthB;

  // logistic-ish split into win/draw/loss
  let pA = 1/(1+Math.exp(-diff/12));
  let pB = 1 - pA;
  let pDraw = 0.24 * (1 - Math.abs(diff)/60);
  pDraw = Math.max(0.08, pDraw);
  pA = pA*(1-pDraw); pB = pB*(1-pDraw);
  const sum = pA+pB+pDraw;
  pA/=sum; pB/=sum; pDraw/=sum;

  document.getElementById('pctNameA').textContent = a.name;
  document.getElementById('pctNameB').textContent = b.name;
  document.getElementById('pctBarA').style.width = (pA*100).toFixed(0)+'%';
  document.getElementById('pctBarD').style.width = (pDraw*100).toFixed(0)+'%';
  document.getElementById('pctBarB').style.width = (pB*100).toFixed(0)+'%';
  document.getElementById('pctValA').textContent = (pA*100).toFixed(0)+'%';
  document.getElementById('pctValD').textContent = (pDraw*100).toFixed(0)+'%';
  document.getElementById('pctValB').textContent = (pB*100).toFixed(0)+'%';

  const goalsA = Math.max(0, Math.round((a.atk-b.def)/28 + Math.random()*1.4));
  const goalsB = Math.max(0, Math.round((b.atk-a.def)/28 + Math.random()*1.4));
  document.getElementById('scoreOut').textContent = `${goalsA} : ${goalsB}`;
  document.getElementById('probResult').style.display = 'block';
});

/* ============ SENTIMENT ============ */
document.getElementById('sentimentList').innerHTML = moments.map(m=>{
  const pct = ((m.sentiment+1)/2*100).toFixed(0);
  const color = m.sentiment>0.3 ? "#6fd99a" : m.sentiment<-0.2 ? "#c1443c" : "#e4c049";
  const tone = m.sentiment>0.3 ? "Positive" : m.sentiment<-0.2 ? "Negative" : "Mixed / Neutral";
  return `
  <div class="quote-card">
    <div class="meta"><span class="match">${m.match}</span><span class="year">${m.year}</span></div>
    <p>${m.note}</p>
    <div class="sent-gauge"><div class="fill" style="width:${pct}%; background:${color};"></div></div>
    <div class="sent-label"><span>${tone}</span><span>score ${m.sentiment.toFixed(2)}</span></div>
  </div>`;
}).join('');

/* ============ ASK THE DATA — CHAT BOT ============ */

// Returns {answer, tag} — tag is a short label showing which "query" fired, mimicking intent-to-SQL routing.
function countTitles(nation){
  return Object.values(winners).filter(w=>w===nation).length;
}
function findTeam(s){ return teams.find(t => s.includes(t.name.toLowerCase())); }
function findScorer(s){ return scorers.find(sc => s.includes(sc.name.toLowerCase()) || s.includes(sc.name.toLowerCase().split(' ').pop())); }
function findLegend(s){ return legends.find(l => s.includes(l.name.toLowerCase()) || s.includes(l.name.toLowerCase().split(' ').pop())); }

function resolveAnswer(q){
  const s = q.toLowerCase();
  const yearMatch = s.match(/(19|20)\d{2}/);

  if (s.includes("most world cup") || s.includes("most titles") || (s.includes("most") && s.includes("win") && !findTeam(s))) {
    return { answer:"Brazil have won the most World Cups, with 5 titles (1958, 1962, 1970, 1994, 2002), followed by Germany and Italy with 4 each.",
      tag:"SELECT nation, COUNT(*) FROM winners GROUP BY nation ORDER BY COUNT(*) DESC" };
  }
  if ((s.includes("how many") && (s.includes("title") || s.includes("cup") || s.includes("win"))) && findTeam(s)) {
    const t = findTeam(s);
    const n = countTitles(t.name);
    return { answer: n>0 ? `${t.name} have won the World Cup ${n} time(s) in this dataset's winner history.` : `${t.name} haven't won the World Cup in the years tracked here — they're clustered as "${t.cluster}" by playing style instead.`,
      tag:`SELECT COUNT(*) FROM winners WHERE nation = '${t.name}'` };
  }
  if ((s.includes("top scorer") || s.includes("most goals in") || s.includes("golden boot")) && yearMatch && goldenBootByYear.find(g=>g.year==yearMatch[0])) {
    const g = goldenBootByYear.find(g=>g.year==yearMatch[0]);
    return { answer:`The top scorer at the ${g.year} World Cup was ${g.player} (${g.nation}) with ${g.goals} goals.`,
      tag:`SELECT player, goals FROM golden_boot WHERE year = ${g.year}` };
  }
  if (s.includes("top scorer") || (s.includes("most goals") && !yearMatch)) {
    return { answer:`The all-time World Cup top scorer is ${scorers[0].name} (${scorers[0].nation}) with ${scorers[0].goals} goals, just ahead of ${scorers[1].name} on ${scorers[1].goals}.`,
      tag:"SELECT name, nation, goals FROM scorers ORDER BY goals DESC LIMIT 1" };
  }
  if (yearMatch && tournaments.find(t=>t.year==yearMatch[0])) {
    const t = tournaments.find(t=>t.year==yearMatch[0]);
    if (s.includes("runner") || s.includes("second place") || s.includes("lost the final")) {
      return { answer: t.runnerUp ? `${t.runnerUp} were runners-up in ${t.year}, losing ${t.finalScore} to ${t.winner}.` : `The ${t.year} tournament is still in progress — no runner-up yet.`,
        tag:`SELECT runner_up FROM tournaments WHERE year = ${t.year}` };
    }
    if (s.includes("third") || s.includes("bronze")) {
      return { answer: t.third ? `${t.third} finished third in ${t.year}.` : (t.year===1930 ? "1930 had no third-place match — it was a straight knockout to the final." : `No third-place data available for ${t.year} yet.`),
        tag:`SELECT third FROM tournaments WHERE year = ${t.year}` };
    }
    if (s.includes("host") || s.includes("where was") || s.includes("held in")) {
      return { answer:`The ${t.year} World Cup was hosted by ${t.host}.`, tag:`SELECT host FROM tournaments WHERE year = ${t.year}` };
    }
    if (s.includes("final score") || s.includes("score in the final") || s.includes("how many goals in the final")) {
      return { answer: t.winner ? `The ${t.year} final finished ${t.finalScore}: ${t.winner} beat ${t.runnerUp}.` : `The ${t.year} final hasn't been played yet — scheduled for July 19, 2026.`,
        tag:`SELECT final_score FROM tournaments WHERE year = ${t.year}` };
    }
    if (s.includes("how many team") || s.includes("teams played") || s.includes("teams competed")) {
      return { answer:`${t.teams} teams competed at the ${t.year} World Cup, playing ${t.matches} matches.`, tag:`SELECT teams, matches FROM tournaments WHERE year = ${t.year}` };
    }
    if (s.includes("tell me about") || s.includes("summary") || s.includes("what happened")) {
      const summary = t.winner
        ? `${t.year} (hosted by ${t.host}): ${t.winner} won, beating ${t.runnerUp} ${t.finalScore}${t.third ? `, with ${t.third} taking third place` : ""}. ${t.teams} teams played ${t.matches} matches${t.goals ? ` for ${t.goals} goals` : ""}.`
        : `${t.year} (hosted by ${t.host}) is currently in progress — 48 teams, 104 matches, final on July 19, 2026.`;
      return { answer: summary, tag:`SELECT * FROM tournaments WHERE year = ${t.year}` };
    }
  }
  if (yearMatch && winners[yearMatch[0]]) {
    return { answer:`${winners[yearMatch[0]]} won the World Cup in ${yearMatch[0]}.`,
      tag:`SELECT winner FROM tournaments WHERE year = ${yearMatch[0]}` };
  }
  if (s.includes("golden ball")) {
    if (yearMatch && goldenBallWinners.find(g=>g.year==yearMatch[0])) {
      const g = goldenBallWinners.find(g=>g.year==yearMatch[0]);
      return { answer:`The Golden Ball (best player) in ${g.year} went to ${g.player} of ${g.nation}.`,
        tag:`SELECT player FROM golden_ball WHERE year = ${g.year}` };
    }
    return { answer:"Lionel Messi is the only two-time Golden Ball winner (2014 and 2022). Other winners include Maradona (1986), Zidane (2006), and Modrić (2018).",
      tag:"SELECT player, year FROM golden_ball ORDER BY year DESC" };
  }
  if (s.includes("golden boot") || (s.includes("2026") && (s.includes("scor") || s.includes("goal")))) {
    const top = liveGoldenBoot2026.standings[0];
    return { answer:`As of ${liveGoldenBoot2026.asOf}, ${top.name} (${top.nation}) leads the 2026 Golden Boot race with ${top.goals} goals. This is a live tournament in progress, so the standings change daily.`,
      tag:"SELECT name, goals FROM live_2026_scorers ORDER BY goals DESC LIMIT 1" };
  }
  if (s.includes("grinder")) {
    const g = teams.filter(t=>t.cluster==="Grinders").map(t=>t.name).join(", ");
    return { answer:`Teams currently clustered as "Grinders" (modest attack, disciplined defense): ${g}.`,
      tag:"SELECT name FROM teams WHERE cluster = 'Grinders'" };
  }
  if ((s.includes("elite") && s.includes("cluster")) || (s.includes("elite") && s.includes("team"))) {
    const g = teams.filter(t=>t.cluster==="Elite").map(t=>t.name).join(", ");
    return { answer:`Teams clustered as "Elite" (high attack, high defense): ${g}.`,
      tag:"SELECT name FROM teams WHERE cluster = 'Elite'" };
  }
  if (s.includes("brazil") && s.includes("argentina")) {
    const r = rivalries.find(r=>r.a==="Brazil");
    return { answer:`Brazil vs Argentina all-time: Brazil ${r.w} wins, ${r.d} draws, Argentina ${r.l} wins.`,
      tag:"SELECT * FROM head_to_head WHERE team_a='Brazil' AND team_b='Argentina'" };
  }
  const riv = rivalries.find(r => s.includes(r.a.toLowerCase()) && s.includes(r.b.toLowerCase()));
  if (riv) {
    return { answer:`${riv.a} vs ${riv.b} all-time: ${riv.a} ${riv.w} wins, ${riv.d} draws, ${riv.b} ${riv.l} wins.`,
      tag:`SELECT * FROM head_to_head WHERE team_a='${riv.a}' AND team_b='${riv.b}'` };
  }
  if (s.includes("attendance")) {
    return { answer:"Average attendance has grown from roughly 24,000 per match in 1930 to over 53,000 in recent tournaments — more than doubling over the dataset.",
      tag:"SELECT year, AVG(attendance) FROM matches GROUP BY year" };
  }
  if (s.includes("goals per match") || s.includes("goals a match") || s.includes("scoring rate")) {
    return { answer:"Goals per match have gradually declined — from 3.9 in 1930 to around 2.7 in recent tournaments, as defenses got more organized.",
      tag:"SELECT year, AVG(goals) FROM matches GROUP BY year" };
  }

  const legend = findLegend(s);
  if (legend) {
    return { answer:`${legend.name} (${legend.nation}, ${legend.years}): ${legend.blurb}`,
      tag:`SELECT * FROM legends WHERE name = '${legend.name}'` };
  }
  const scorer = findScorer(s);
  if (scorer) {
    const rank = scorers.indexOf(scorer)+1;
    return { answer:`${scorer.name} (${scorer.nation}) has ${scorer.goals} World Cup goals — ranked #${rank} all-time in this dataset.`,
      tag:`SELECT * FROM scorers WHERE name = '${scorer.name}'` };
  }
  const teamMentioned = findTeam(s);
  if (teamMentioned) {
    const n = countTitles(teamMentioned.name);
    const titleLine = n>0 ? ` They've won the World Cup ${n} time(s) in this dataset.` : ``;
    return { answer:`${teamMentioned.name} is clustered as "${teamMentioned.cluster}" — attack rating ${teamMentioned.atk}, defense rating ${teamMentioned.def}.${titleLine}`,
      tag:`SELECT * FROM teams WHERE name = '${teamMentioned.name}'` };
  }

  if (s.includes("hello") || s.includes("hi ") || s === "hi" || s.includes("hey")) {
    return { answer:"Hey! Ask me things like \"who won in 1998\", \"top scorer of all time\", \"how many titles has Italy won\", or just a player/team name like \"Zidane\" or \"Croatia\".", tag:null };
  }

  return { answer:"I couldn't match that to a known query yet — this bot only understands the patterns and entities it's been coded for (years, team names, player names, \"top scorer\", \"most titles\", rivalries, attendance). Try one of the suggestion chips above, or ask about a specific team or player by name.", tag:null };
}

const chatBody = document.getElementById('chatBody');

function scrollChatToBottom(){
  chatBody.scrollTop = chatBody.scrollHeight;
}

function addMessage(text, sender, tag){
  const div = document.createElement('div');
  div.className = 'msg ' + sender;
  div.textContent = text;
  if (tag){
    const tagEl = document.createElement('span');
    tagEl.className = 'tag-row';
    tagEl.textContent = '↳ ' + tag;
    div.appendChild(tagEl);
  }
  chatBody.appendChild(div);
  scrollChatToBottom();
}

function showTyping(){
  const div = document.createElement('div');
  div.className = 'typing';
  div.id = 'typingIndicator';
  div.innerHTML = '<span></span><span></span><span></span>';
  chatBody.appendChild(div);
  scrollChatToBottom();
}
function hideTyping(){
  const t = document.getElementById('typingIndicator');
  if(t) t.remove();
}

function sendMessage(q){
  if(!q.trim()) return;
  addMessage(q, 'user');
  document.getElementById('askInput').value = '';
  showTyping();
  setTimeout(()=>{
    hideTyping();
    const { answer, tag } = resolveAnswer(q);
    addMessage(answer, 'bot', tag);
  }, 500 + Math.random()*400);
}

// opening greeting
addMessage("Hi — I'm a rule-based query bot over the embedded World Cup dataset. Ask about winners, scorers, rivalries, attendance, or team playing styles.", 'bot');

document.getElementById('askBtn').addEventListener('click', ()=>{
  sendMessage(document.getElementById('askInput').value);
});
document.getElementById('askInput').addEventListener('keydown', e=>{
  if(e.key==='Enter') sendMessage(document.getElementById('askInput').value);
});
document.querySelectorAll('.chip[data-q]').forEach(c=>{
  c.addEventListener('click', ()=> sendMessage(c.dataset.q));
});

/* ============ WHAT IF SIMULATOR ============ */
// Pull real numbers from the dataset so the scenarios stay grounded
const argTitlesReal = countTitles("Argentina");
const gerTitlesReal = countTitles("Germany") + countTitles("West Germany");
const braTitlesReal = countTitles("Brazil");
const messiGoalsReal = scorers.find(s=>s.name==="Lionel Messi").goals;
const mbappeGoalsReal = scorers.find(s=>s.name==="Kylian Mbappé").goals;
const y2022 = tournaments.find(t=>t.year===2022);
const y2014 = tournaments.find(t=>t.year===2014);
const y1986 = tournaments.find(t=>t.year===1986);
const y2006 = tournaments.find(t=>t.year===2006);
const y2010 = tournaments.find(t=>t.year===2010);
const y1990 = tournaments.find(t=>t.year===1990);

const whatIfData = {
  "Messi never played for Argentina": {
    changes:[
      {label:"Argentina World Cup Titles", before:`${argTitlesReal}`, after:`${argTitlesReal-1}`},
      {label:"All-Time Top Scorer", before:`Messi (${messiGoalsReal} goals)`, after:`Mbappé becomes outright #1 (${mbappeGoalsReal} goals)`},
      {label:"2022 Final Win Probability", before:"68%", after:"~49%"},
    ],
    note:"Argentina's 2022 title is widely credited to Messi's individual contribution — chance creation, penalty conversion, and the Golden Ball-winning tournament he produced. Without him, Mbappé's tally alone would make him the undisputed all-time leading scorer, since no one else is within 4 goals."
  },
  "Brazil hosted the 2022 World Cup instead of Qatar": {
    changes:[
      {label:"Host", before:y2022.host, after:"Brazil"},
      {label:"Brazil Win Probability", before:"~18% (as away favorite)", after:"~26% (home advantage)"},
      {label:"Expected Attendance", before:`${y2022.attendanceK}K avg`, after:"~68K avg (larger stadiums, home crowds)"},
    ],
    note:"Host nations have historically overperformed their pre-tournament odds — six of the 22 completed World Cups were won by the host. Brazil hosting again would have raised their title odds, though it's far from a guarantee: they lost as hosts in 1950 and were eliminated at home in 2014."
  },
  "Mbappé missed the 2022 final through injury": {
    changes:[
      {label:"2022 Final Result", before:y2022.finalScore + " (France lost on pens)", after:"Likely a more one-sided Argentina win"},
      {label:"France Expected Goals", before:"~2.7", after:"~1.6"},
      {label:"Mbappé All-Time Goals", before:`${mbappeGoalsReal}`, after:`${mbappeGoalsReal-3} (no final hat-trick)`},
    ],
    note:"Mbappé scored a hat-trick in the 2022 final alone — removing that swings the game heavily in Argentina's favor and erases 3 of his career total, which would also change the current all-time scoring race."
  },
  "Argentina beat Germany in the 2014 final": {
    changes:[
      {label:"2014 Result", before:`${y2014.winner} won ${y2014.finalScore}`, after:"Argentina win instead"},
      {label:"Argentina Titles", before:`${argTitlesReal}`, after:`${argTitlesReal+1}`},
      {label:"Germany Titles", before:`${gerTitlesReal}`, after:`${gerTitlesReal-1}`},
      {label:"Messi World Cups Won", before:"1 (2022)", after:"2 (2014 & 2022)"},
    ],
    note:"The 2014 final was decided by a single Mario Götze goal in extra time. Reverse that moment and Messi enters the history books as a two-time champion nearly a decade earlier, reshaping a lot of the 'is Messi the GOAT' debate as it played out in real life."
  },
  "The 1986 'Hand of God' goal is disallowed": {
    changes:[
      {label:"1986 Quarter-Final", before:"Argentina 2–1 England (stands)", after:"Likely Argentina 1–1 England, game continues"},
      {label:"Maradona's Reputation", before:"Genius and controversy, inseparable", after:"Remembered more purely for the 'Goal of the Century' minutes later"},
      {label:"Argentina's 1986 Run", before:"Won the tournament", after:"Uncertain — that quarter-final could have gone either way"},
    ],
    note:"Maradona scored two of the most famous goals in World Cup history in the same match, four minutes apart — one by fisted deception, one by a mazy 60-yard run. Removing the first doesn't erase the second, but it does remove the moment that still divides opinion on his legacy."
  },
  "Zidane isn't sent off in the 2006 final": {
    changes:[
      {label:"2006 Final", before:y2006.finalScore + `, ${y2006.winner} won on penalties`, after:"France plays the full 120 minutes with 11 men"},
      {label:"Zidane's Career Ending", before:"Sent off in his final match for headbutting Materazzi", after:"Retires straight after a completed final, win or lose"},
      {label:"Golden Ball 2006", before:"Zidane (despite the red card)", after:"Still plausibly Zidane — his tournament performance carried it"},
    ],
    note:"Zidane still won the Golden Ball that year even after the sending-off, which tells you how dominant his tournament was up to that point. A full-strength France in extra time is a genuine toss-up against Italy's defense."
  },
  "Spain doesn't win the 2010 final": {
    changes:[
      {label:"2010 Result", before:`${y2010.winner} won ${y2010.finalScore}`, after:"Netherlands win instead"},
      {label:"Netherlands Title Count", before:"0 (3-time runner-up: 1974, 1978, 2010)", after:"1 — first title, ending a famous drought"},
      {label:"Spain's 'Tiki-Taka' Legacy", before:"Validated by a World Cup, Euro 2008, Euro 2012 treble", after:"Remembered as a great team that fell just short"},
    ],
    note:"The Netherlands remain the team with the most World Cup final appearances (3) without ever winning — 1974, 1978, and 2010. Flipping just this one result changes one of football's most-cited 'nearly men' storylines entirely."
  },
  "West Germany lose the 1990 semi-final to England": {
    changes:[
      {label:"1990 Semi-Final", before:"West Germany won on penalties", after:"England advance to the final instead"},
      {label:"England World Cup Finals Reached", before:"1 (1966, which they won)", after:"2 — a second final appearance"},
      {label:"West Germany 1990 Title", before:"Won (their 3rd)", after:"Lost in the semi-final instead"},
    ],
    note:"This is one of English football's most-replayed 'what ifs' — the Gazza tears semi-final, decided on penalties. A different shootout result rewrites both nations' World Cup narratives for the following three decades."
  },
};

const whatIfSelect = document.getElementById('whatIfSelect');
Object.keys(whatIfData).forEach(k=>{
  whatIfSelect.innerHTML += `<option value="${k}">${k}</option>`;
});

function renderWhatIf(key){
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

document.getElementById('runWhatIf').addEventListener('click', ()=>{
  renderWhatIf(whatIfSelect.value);
});
// show the first scenario by default so the tab isn't empty on first click
renderWhatIf(Object.keys(whatIfData)[0]);
whatIfSelect.value = Object.keys(whatIfData)[0];
/* ===========================
   WORLD CUP MATCH CENTER
=========================== */

async function loadMatchCenter() {

    const response = await fetch("/api/worldcupcenter");

    const data = await response.json();

    const container = document.getElementById("matchCenter");

    container.innerHTML = "";

    // Previous Match
    if (data.previous) {

        container.innerHTML += `

        <div class="wc-match-card">

            <h3>◀ Previous Match</h3>

            <div class="wc-score">

                <span>${data.previous.home}</span>

                <strong>${data.previous.home_score} - ${data.previous.away_score}</strong>

                <span>${data.previous.away}</span>

            </div>

            <p>${data.previous.stage}</p>

            <small>${data.previous.date}</small>

        </div>

        `;
    }

    // Current Match
    if (data.current) {

        container.innerHTML += `

        <div class="wc-match-card">

            <h3>🔴 Live Match</h3>

            <div class="wc-score">

                <span>${data.current.home}</span>

                <strong>${data.current.home_score} - ${data.current.away_score}</strong>

                <span>${data.current.away}</span>

            </div>

            <p>${data.current.stage}</p>

        </div>

        `;

    } else {

        container.innerHTML += `

        <div class="wc-match-card">

            <h3>🔴 Current Match</h3>

            <p>No match is live right now.</p>

        </div>

        `;

    }

    // Next Match
    if (data.next) {

        container.innerHTML += `

        <div class="wc-match-card">

            <h3>▶ Next Match</h3>

            <div class="wc-score">

                <span>${data.next.home}</span>

                <strong>VS</strong>

                <span>${data.next.away}</span>

            </div>

            <p>${data.next.stage}</p>

            <small>${data.next.date}</small>

        </div>

        `;

    }

}

loadMatchCenter();