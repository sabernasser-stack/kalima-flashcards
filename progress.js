/* Kalima — progress page: totals, a seven-day chart, deck mastery, a four-week heat strip. */
(function () {
  const s = state();
  const t = todayKey();
  document.getElementById("streakNum").textContent = streak(s);

  let known = 0, reviews = 0, due = 0;
  DECKS.forEach(function (d) {
    const st = deckStats(s, d);
    known += st.known; due += st.due;
  });
  Object.keys(s.log).forEach(function (k) { reviews += s.log[k]; });
  document.getElementById("known").textContent = known;
  document.getElementById("reviews").textContent = reviews;
  document.getElementById("due").textContent = due;

  /* seven day chart */
  const chart = document.getElementById("chart");
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const todayIdx = (new Date().getDay() + 6) % 7;
  const days = [];
  for (let i = 6; i >= 0; i--) days.push(shift(t, -i));
  const peak = Math.max(DAILY_GOAL, Math.max.apply(null, days.map(function (d) { return s.log[d] || 0; })));
  chart.innerHTML = days.map(function (d) {
    const n = s.log[d] || 0;
    const h = Math.max(4, Math.round((n / peak) * 118));
    const isToday = d === t;
    return '<div class="col' + (isToday ? " today" : "") + '"><i style="height:' + h + 'px" title="' + n + ' reviews"></i>' +
      '<span>' + labels[(new Date(d + "T12:00:00").getDay() + 6) % 7] + '</span></div>';
  }).join("");

  /* mastery */
  document.getElementById("mastery").innerHTML = DECKS.map(function (d) {
    const st = deckStats(s, d);
    return '<div class="mrow"><span>' + d.name + '</span><div class="bar"><i style="width:' + st.pct + '%"></i></div><b>' + st.pct + '%</b></div>';
  }).join("");

  /* four week heat */
  const heat = document.getElementById("heat");
  let out = "";
  for (let i = 27; i >= 0; i--) {
    const d = shift(t, -i);
    const n = s.log[d] || 0;
    const lvl = n === 0 ? "" : n < 8 ? "l1" : n < 16 ? "l2" : "l3";
    out += '<span class="' + lvl + '" title="' + d + ": " + n + '"></span>';
  }
  heat.innerHTML = out;
})();
