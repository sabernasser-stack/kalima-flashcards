/* Kalima — the drill: a queue of due cards, a flip, three ratings, a summary. */
(function () {
  const s = state();
  const params = new URLSearchParams(location.search);
  const deck = DECKS.filter(function (d) { return d.id === params.get("deck"); })[0] || DECKS[0];
  document.getElementById("streakNum").textContent = streak(s);
  document.getElementById("deckName").textContent = deck.name;

  const t = todayKey();
  let queue = deck.cards.map(function (c, i) { return i; }).filter(function (i) {
    const st = s.cards[cardKey(deck.id, i)];
    return !st || st.due <= t;
  });
  if (!queue.length) queue = deck.cards.map(function (c, i) { return i; }).slice(0, 8);

  let at = 0, good = 0, again = 0, flipped = false;

  const flash = document.getElementById("flash");
  const rate = document.getElementById("rate");
  const counter = document.getElementById("counter");
  const bar = document.getElementById("progressBar");

  function paint() {
    const i = queue[at];
    const card = deck.cards[i];
    document.getElementById("arabic").textContent = card.ar;
    document.getElementById("tr").textContent = card.tr;
    document.getElementById("en").textContent = card.en;
    const parts = card.ex.split(" — ");
    document.getElementById("ex").innerHTML = '<bdi dir="rtl">' + parts[0] + '</bdi>' +
      (parts[1] ? '<span dir="ltr"> — ' + parts[1] + '</span>' : "");
    counter.textContent = (at + 1) + " / " + queue.length;
    bar.style.width = Math.round((at / queue.length) * 100) + "%";
    flash.classList.remove("flipped");
    rate.hidden = true;
    flipped = false;
  }

  function flip() {
    if (flipped) return;
    flipped = true;
    flash.classList.add("flipped");
    rate.hidden = false;
    document.getElementById("tapHint").textContent = "How well did you know it?";
  }

  function rateCard(kind) {
    if (at >= queue.length) return;
    if (!flipped) { flip(); return; }
    const i = queue[at];
    const k = cardKey(deck.id, i);
    const st = s.cards[k] || { seen: 0, good: 0, due: t };
    st.seen++;
    if (kind === "again") { again++; st.due = shift(t, 1); }
    if (kind === "good") { good++; st.good++; st.due = shift(t, 4); }
    if (kind === "easy") { good++; st.good += 2; st.due = shift(t, 9); }
    s.cards[k] = st;
    s.log[t] = (s.log[t] || 0) + 1;
    save(s);

    at++;
    if (at >= queue.length) finish(); else paint();
  }

  function finish() {
    bar.style.width = "100%";
    document.getElementById("sessionView").hidden = true;
    const sum = document.getElementById("summary");
    sum.classList.add("on");
    document.getElementById("sCount").textContent = queue.length;
    document.getElementById("sGood").textContent = good;
    document.getElementById("sAgain").textContent = again;
    document.getElementById("summaryLine").textContent = queue.length + " cards, " + good + " remembered" + (again ? ", " + again + " to revisit." : ".");
    document.getElementById("streakNum").textContent = streak(s);
  }

  flash.addEventListener("click", flip);
  flash.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } });
  rate.addEventListener("click", function (e) {
    const b = e.target.closest("[data-r]");
    if (b) rateCard(b.getAttribute("data-r"));
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === " ") { e.preventDefault(); flip(); }
    if (e.key === "1") rateCard("again");
    if (e.key === "2") rateCard("good");
    if (e.key === "3") rateCard("easy");
  });

  paint();
})();
