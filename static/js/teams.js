/* ============ TEAMS.JS ============
   Renders the historic rivalries list (Top Scorers & Rivalries tab).
   Depends on: data/teams.js (rivalries).
   NOTE: this file lives at static/js/teams.js — don't confuse it with
   data/teams.js, which holds the raw `teams` / `rivalries` / `clusterColors` arrays. */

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
