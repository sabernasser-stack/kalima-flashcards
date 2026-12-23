/* Kalima — shared state: the daily log, per-card progress, and the dashboard. */
const KEY = "kalima.state.v1";

function todayKey(d) {
  const x = d ? new Date(d) : new Date();
  return x.toISOString().slice(0, 10);
}
function shift(key, n) {
  const d = new Date(key + "T12:00:00");
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}
function blank() { return { log: {}, cards: {} }; }
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || "null");
    if (s && s.log && s.cards) return s;
  } catch (e) {}
  return blank();
}
function save(s) { localStorage.setItem(KEY, JSON.stringify(s)); }
function state() { return window.__kalima || (window.__kalima = load()); }

function todayCount(s) { return (s.log[todayKey()] || 0); }

function streak(s) {
  let n = 0;
  let key = todayKey();
  if (!s.log[key]) key = shift(key, -1);
  while (s.log[key]) { n++; key = shift(key, -1); }
  return n;
}

function cardKey(deckId, i) { return deckId + ":" + i; }

function deckStats(s, deck) {
  let seen = 0, known = 0, due = 0;
  const t = todayKey();
  deck.cards.forEach(function (c, i) {
    const st = s.cards[cardKey(deck.id, i)];
    if (!st) { due++; return; }
    seen++;
    if (st.good >= 2) known++;
    if (st.due <= t) due++;
  });
  return { seen: seen, known: known, due: due, total: deck.cards.length, pct: Math.round((known / deck.cards.length) * 100) };
}

function allDue(s) {
  let n = 0;
  DECKS.forEach(function (d) { n += deckStats(s, d).due; });
  return n;
}

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return "Still up";
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

/* ---------- dashboard ---------- */
(function initDash() {
  const host = document.getElementById("decks");
  if (!host) return;
  const s = state();
  const done = todayCount(s);
  const pct = Math.min(100, Math.round((done / DAILY_GOAL) * 100));

  document.getElementById("helloName").textContent = greeting() + ", Saber.";
  document.getElementById("helloSub").textContent = allDue(s) + " cards are due across four decks. Twenty a day keeps the streak.";

  const circ = 2 * Math.PI * 44;
  const ring = document.getElementById("ring");
  ring.innerHTML =
    '<svg width="104" height="104" viewBox="0 0 104 104" aria-hidden="true">' +
      '<circle cx="52" cy="52" r="44" fill="none" stroke="#1E2740" stroke-width="9"/>' +
      '<circle cx="52" cy="52" r="44" fill="none" stroke="#6EE7B7" stroke-width="9" stroke-linecap="round" ' +
        'stroke-dasharray="' + circ + '" stroke-dashoffset="' + (circ - (circ * pct) / 100) + '"/>' +
    '</svg>' +
    '<div class="ring-num">' + done + '<small>of ' + DAILY_GOAL + '</small></div>';

  const next = DECKS.filter(function (d) { return deckStats(s, d).due > 0; })[0] || DECKS[0];
  document.getElementById("nextName").textContent = next.name;
  document.getElementById("nextNote").textContent = deckStats(s, next).due + " of " + next.cards.length + " cards ready now.";
  document.getElementById("startBtn").href = "drill.html?deck=" + next.id;

  document.getElementById("streakNum").textContent = streak(s);

  /* this week strip */
  const week = document.getElementById("week");
  const labels = ["M", "T", "W", "T", "F", "S", "S"];
  const todayIdx = (new Date().getDay() + 6) % 7;
  let html = "";
  for (let i = 0; i < 7; i++) {
    const key = shift(todayKey(), i - todayIdx);
    const hit = (s.log[key] || 0) > 0;
    html += '<div class="day' + (hit ? " done" : "") + (i === todayIdx ? " today" : "") + '"><span></span>' + labels[i] + "</div>";
  }
  week.innerHTML = html;

  host.innerHTML = DECKS.map(function (d) {
    const st = deckStats(s, d);
    return '<article class="deck"><div class="deck-top"><div><h3>' + d.name + '</h3><p>' + d.note + '</p></div>' +
      '<span class="pill ' + d.tint + '">' + st.due + ' due</span></div>' +
      '<div class="bar"><i style="width:' + st.pct + '%"></i></div>' +
      '<div class="deck-foot"><span>' + st.known + " of " + st.total + ' known · ' + st.pct + '%</span>' +
      '<a href="drill.html?deck=' + d.id + '">Practise →</a></div></article>';
  }).join("");
})();
