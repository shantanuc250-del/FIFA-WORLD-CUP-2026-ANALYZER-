/* ============ CHATBOT.JS ============
   "Ask The Data" tab: a rule-based intent parser (resolveAnswer) plus the
   chat window UI (message bubbles, typing indicator, input handling).

   Depends on:
     - static/data/tournaments.js  → winners, tournaments
     - static/data/players.js      → scorers, goldenBallWinners, goldenBootByYear,
                                       liveGoldenBoot2026, legends
     - static/data/teams.js        → teams, rivalries
*/

function countTitles(nation) {
    return Object.values(winners).filter(w => w === nation).length;
}
function findTeam(s) { return teams.find(t => s.includes(t.name.toLowerCase())); }
function findScorer(s) { return scorers.find(sc => s.includes(sc.name.toLowerCase()) || s.includes(sc.name.toLowerCase().split(' ').pop())); }
function findLegend(s) { return legends.find(l => s.includes(l.name.toLowerCase()) || s.includes(l.name.toLowerCase().split(' ').pop())); }

// Returns {answer, tag} — tag is a short label showing which "query" fired, mimicking intent-to-SQL routing.
function resolveAnswer(q) {
    const s = q.toLowerCase();
    const yearMatch = s.match(/(19|20)\d{2}/);

    if (s.includes("most world cup") || s.includes("most titles") || (s.includes("most") && s.includes("win") && !findTeam(s))) {
        return {
            answer: "Brazil have won the most World Cups, with 5 titles (1958, 1962, 1970, 1994, 2002), followed by Germany and Italy with 4 each.",
            tag: "SELECT nation, COUNT(*) FROM winners GROUP BY nation ORDER BY COUNT(*) DESC"
        };
    }
    if ((s.includes("how many") && (s.includes("title") || s.includes("cup") || s.includes("win"))) && findTeam(s)) {
        const t = findTeam(s);
        const n = countTitles(t.name);
        return {
            answer: n > 0 ? `${t.name} have won the World Cup ${n} time(s) in this dataset's winner history.` : `${t.name} haven't won the World Cup in the years tracked here — they're clustered as "${t.cluster}" by playing style instead.`,
            tag: `SELECT COUNT(*) FROM winners WHERE nation = '${t.name}'`
        };
    }
    if ((s.includes("top scorer") || s.includes("most goals in") || s.includes("golden boot")) && yearMatch && goldenBootByYear.find(g => g.year == yearMatch[0])) {
        const g = goldenBootByYear.find(g => g.year == yearMatch[0]);
        return {
            answer: `The top scorer at the ${g.year} World Cup was ${g.player} (${g.nation}) with ${g.goals} goals.`,
            tag: `SELECT player, goals FROM golden_boot WHERE year = ${g.year}`
        };
    }
    if (s.includes("top scorer") || (s.includes("most goals") && !yearMatch)) {
        return {
            answer: `The all-time World Cup top scorer is ${scorers[0].name} (${scorers[0].nation}) with ${scorers[0].goals} goals, just ahead of ${scorers[1].name} on ${scorers[1].goals}.`,
            tag: "SELECT name, nation, goals FROM scorers ORDER BY goals DESC LIMIT 1"
        };
    }
    if (yearMatch && tournaments.find(t => t.year == yearMatch[0])) {
        const t = tournaments.find(t => t.year == yearMatch[0]);
        if (s.includes("runner") || s.includes("second place") || s.includes("lost the final")) {
            return {
                answer: t.runnerUp ? `${t.runnerUp} were runners-up in ${t.year}, losing ${t.finalScore} to ${t.winner}.` : `The ${t.year} tournament is still in progress — no runner-up yet.`,
                tag: `SELECT runner_up FROM tournaments WHERE year = ${t.year}`
            };
        }
        if (s.includes("third") || s.includes("bronze")) {
            return {
                answer: t.third ? `${t.third} finished third in ${t.year}.` : (t.year === 1930 ? "1930 had no third-place match — it was a straight knockout to the final." : `No third-place data available for ${t.year} yet.`),
                tag: `SELECT third FROM tournaments WHERE year = ${t.year}`
            };
        }
        if (s.includes("host") || s.includes("where was") || s.includes("held in")) {
            return { answer: `The ${t.year} World Cup was hosted by ${t.host}.`, tag: `SELECT host FROM tournaments WHERE year = ${t.year}` };
        }
        if (s.includes("final score") || s.includes("score in the final") || s.includes("how many goals in the final")) {
            return {
                answer: t.winner ? `The ${t.year} final finished ${t.finalScore}: ${t.winner} beat ${t.runnerUp}.` : `The ${t.year} final hasn't been played yet — scheduled for July 19, 2026.`,
                tag: `SELECT final_score FROM tournaments WHERE year = ${t.year}`
            };
        }
        if (s.includes("how many team") || s.includes("teams played") || s.includes("teams competed")) {
            return { answer: `${t.teams} teams competed at the ${t.year} World Cup, playing ${t.matches} matches.`, tag: `SELECT teams, matches FROM tournaments WHERE year = ${t.year}` };
        }
        if (s.includes("tell me about") || s.includes("summary") || s.includes("what happened")) {
            const summary = t.winner
                ? `${t.year} (hosted by ${t.host}): ${t.winner} won, beating ${t.runnerUp} ${t.finalScore}${t.third ? `, with ${t.third} taking third place` : ""}. ${t.teams} teams played ${t.matches} matches${t.goals ? ` for ${t.goals} goals` : ""}.`
                : `${t.year} (hosted by ${t.host}) is currently in progress — 48 teams, 104 matches, final on July 19, 2026.`;
            return { answer: summary, tag: `SELECT * FROM tournaments WHERE year = ${t.year}` };
        }
    }
    if (yearMatch && winners[yearMatch[0]]) {
        return {
            answer: `${winners[yearMatch[0]]} won the World Cup in ${yearMatch[0]}.`,
            tag: `SELECT winner FROM tournaments WHERE year = ${yearMatch[0]}`
        };
    }
    if (s.includes("golden ball")) {
        if (yearMatch && goldenBallWinners.find(g => g.year == yearMatch[0])) {
            const g = goldenBallWinners.find(g => g.year == yearMatch[0]);
            return {
                answer: `The Golden Ball (best player) in ${g.year} went to ${g.player} of ${g.nation}.`,
                tag: `SELECT player FROM golden_ball WHERE year = ${g.year}`
            };
        }
        return {
            answer: "Lionel Messi is the only two-time Golden Ball winner (2014 and 2022). Other winners include Maradona (1986), Zidane (2006), and Modrić (2018).",
            tag: "SELECT player, year FROM golden_ball ORDER BY year DESC"
        };
    }
    if (s.includes("golden boot") || (s.includes("2026") && (s.includes("scor") || s.includes("goal")))) {
        const top = liveGoldenBoot2026.standings[0];
        return {
            answer: `As of ${liveGoldenBoot2026.asOf}, ${top.name} (${top.nation}) leads the 2026 Golden Boot race with ${top.goals} goals. This is a live tournament in progress, so the standings change daily.`,
            tag: "SELECT name, goals FROM live_2026_scorers ORDER BY goals DESC LIMIT 1"
        };
    }
    if (s.includes("grinder")) {
        const g = teams.filter(t => t.cluster === "Grinders").map(t => t.name).join(", ");
        return { answer: `Teams currently clustered as "Grinders" (modest attack, disciplined defense): ${g}.`, tag: "SELECT name FROM teams WHERE cluster = 'Grinders'" };
    }
    if ((s.includes("elite") && s.includes("cluster")) || (s.includes("elite") && s.includes("team"))) {
        const g = teams.filter(t => t.cluster === "Elite").map(t => t.name).join(", ");
        return { answer: `Teams clustered as "Elite" (high attack, high defense): ${g}.`, tag: "SELECT name FROM teams WHERE cluster = 'Elite'" };
    }
    if (s.includes("brazil") && s.includes("argentina")) {
        const r = rivalries.find(r => r.a === "Brazil");
        return {
            answer: `Brazil vs Argentina all-time: Brazil ${r.w} wins, ${r.d} draws, Argentina ${r.l} wins.`,
            tag: "SELECT * FROM head_to_head WHERE team_a='Brazil' AND team_b='Argentina'"
        };
    }
    const riv = rivalries.find(r => s.includes(r.a.toLowerCase()) && s.includes(r.b.toLowerCase()));
    if (riv) {
        return {
            answer: `${riv.a} vs ${riv.b} all-time: ${riv.a} ${riv.w} wins, ${riv.d} draws, ${riv.b} ${riv.l} wins.`,
            tag: `SELECT * FROM head_to_head WHERE team_a='${riv.a}' AND team_b='${riv.b}'`
        };
    }
    if (s.includes("attendance")) {
        return {
            answer: "Average attendance has grown from roughly 24,000 per match in 1930 to over 53,000 in recent tournaments — more than doubling over the dataset.",
            tag: "SELECT year, AVG(attendance) FROM matches GROUP BY year"
        };
    }
    if (s.includes("goals per match") || s.includes("goals a match") || s.includes("scoring rate")) {
        return {
            answer: "Goals per match have gradually declined — from 3.9 in 1930 to around 2.7 in recent tournaments, as defenses got more organized.",
            tag: "SELECT year, AVG(goals) FROM matches GROUP BY year"
        };
    }

    const legend = findLegend(s);
    if (legend) {
        return { answer: `${legend.name} (${legend.nation}, ${legend.years}): ${legend.blurb}`, tag: `SELECT * FROM legends WHERE name = '${legend.name}'` };
    }
    const scorer = findScorer(s);
    if (scorer) {
        const rank = scorers.indexOf(scorer) + 1;
        return { answer: `${scorer.name} (${scorer.nation}) has ${scorer.goals} World Cup goals — ranked #${rank} all-time in this dataset.`, tag: `SELECT * FROM scorers WHERE name = '${scorer.name}'` };
    }
    const teamMentioned = findTeam(s);
    if (teamMentioned) {
        const n = countTitles(teamMentioned.name);
        const titleLine = n > 0 ? ` They've won the World Cup ${n} time(s) in this dataset.` : ``;
        return {
            answer: `${teamMentioned.name} is clustered as "${teamMentioned.cluster}" — attack rating ${teamMentioned.atk}, defense rating ${teamMentioned.def}.${titleLine}`,
            tag: `SELECT * FROM teams WHERE name = '${teamMentioned.name}'`
        };
    }

    if (s.includes("hello") || s.includes("hi ") || s === "hi" || s.includes("hey")) {
        return { answer: "Hey! Ask me things like \"who won in 1998\", \"top scorer of all time\", \"how many titles has Italy won\", or just a player/team name like \"Zidane\" or \"Croatia\".", tag: null };
    }

    return { answer: "I couldn't match that to a known query yet — this bot only understands the patterns and entities it's been coded for (years, team names, player names, \"top scorer\", \"most titles\", rivalries, attendance). Try one of the suggestion chips above, or ask about a specific team or player by name.", tag: null };
}

/* ---- Chat window UI ---- */
const chatBody = document.getElementById('chatBody');

function scrollChatToBottom() {
    chatBody.scrollTop = chatBody.scrollHeight;
}

function addMessage(text, sender, tag) {
    const div = document.createElement('div');
    div.className = 'msg ' + sender;
    div.textContent = text;
    if (tag) {
        const tagEl = document.createElement('span');
        tagEl.className = 'tag-row';
        tagEl.textContent = '↳ ' + tag;
        div.appendChild(tagEl);
    }
    chatBody.appendChild(div);
    scrollChatToBottom();
}

function showTyping() {
    const div = document.createElement('div');
    div.className = 'typing';
    div.id = 'typingIndicator';
    div.innerHTML = '<span></span><span></span><span></span>';
    chatBody.appendChild(div);
    scrollChatToBottom();
}
function hideTyping() {
    const t = document.getElementById('typingIndicator');
    if (t) t.remove();
}

function sendMessage(q) {
    if (!q.trim()) return;
    addMessage(q, 'user');
    document.getElementById('askInput').value = '';
    showTyping();
    setTimeout(() => {
        hideTyping();
        const { answer, tag } = resolveAnswer(q);
        addMessage(answer, 'bot', tag);
    }, 500 + Math.random() * 400);
}

// opening greeting
addMessage("Hi — I'm a rule-based query bot over the embedded World Cup dataset. Ask about winners, scorers, rivalries, attendance, or team playing styles.", 'bot');

document.getElementById('askBtn').addEventListener('click', () => {
    sendMessage(document.getElementById('askInput').value);
});
document.getElementById('askInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') sendMessage(document.getElementById('askInput').value);
});
document.querySelectorAll('.chip[data-q]').forEach(c => {
    c.addEventListener('click', () => sendMessage(c.dataset.q));
});
