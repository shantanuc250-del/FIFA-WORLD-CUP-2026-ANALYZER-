/* ============ DASHBOARD ============ */

async function loadDashboard() {

    const response = await fetch("/api/dashboard");
    const data = await response.json();

    const values = [
        data.tournaments,
        data.matches,
        data.goals,
        data.nations
    ];

    document.querySelectorAll(".scoreboard .num").forEach((el, index) => {

        const target = values[index];

        let cur = 0;
        const step = Math.max(1, Math.ceil(target / 40));

        const timer = setInterval(() => {

            cur += step;

            if (cur >= target) {
                cur = target;
                clearInterval(timer);
            }

            el.textContent = cur.toLocaleString();

        }, 25);

    });

}

loadDashboard();


/* ============ CHARTS ============ */

Chart.defaults.color = "#8fa79a";
Chart.defaults.font.family = "JetBrains Mono";
Chart.defaults.borderColor = "rgba(237,239,231,0.08)";

new Chart(document.getElementById('goalsChart'), {
    type: 'line',
    data: {
        labels: Object.keys(goalsPerMatch),
        datasets: [{
            data: Object.values(goalsPerMatch),
            borderColor: "#6fd99a",
            backgroundColor: "rgba(111,217,154,0.12)",
            fill: true,
            tension: 0.35,
            pointRadius: 3,
            pointBackgroundColor: "#6fd99a"
        }]
    },
    options: {
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                suggestedMin: 1.5
            }
        }
    }
});

new Chart(document.getElementById('attendanceChart'), {
    type: 'bar',
    data: {
        labels: Object.keys(attendanceThousands),
        datasets: [{
            data: Object.values(attendanceThousands),
            backgroundColor: "#d8b463"
        }]
    },
    options: {
        plugins: {
            legend: {
                display: false
            }
        }
    }
});

new Chart(document.getElementById('clusterChart'), {
    type: 'scatter',
    data: {
        datasets: Object.keys(clusterColors).map(c => ({
            label: c,
            data: teams
                .filter(t => t.cluster === c)
                .map(t => ({
                    x: t.atk,
                    y: t.def,
                    label: t.name
                })),
            backgroundColor: clusterColors[c],
            pointRadius: 7
        }))
    },
    options: {
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                callbacks: {
                    label: ctx => ctx.raw.label + " — atk " + ctx.raw.x + " / def " + ctx.raw.y
                }
            }
        },
        scales: {
            x: {
                title: {
                    display: true,
                    text: "Attack Rating"
                },
                min: 45,
                max: 100
            },
            y: {
                title: {
                    display: true,
                    text: "Defense Rating"
                },
                min: 45,
                max: 100
            }
        }
    }
});
/* ============ WORLD CUP MATCH CENTER ============ */

async function loadMatchCenter() {

    try {

        const response = await fetch("/api/worldcupcenter");
        const data = await response.json();

        const container = document.getElementById("matchCenter");

        if (!container) return;

        let html = "";

        // Previous Match
        if (data.previous) {

            html += `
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

            html += `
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

            html += `
                <div class="wc-match-card">
                    <h3>🔴 Current Match</h3>

                    <p>No live World Cup match.</p>
                </div>
            `;

        }

        // Next Match
        if (data.next) {

            html += `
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

        container.innerHTML = html;

    }
    catch (err) {

        console.error("Match Center Error:", err);

    }

}

loadMatchCenter();
