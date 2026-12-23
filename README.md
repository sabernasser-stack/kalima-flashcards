# Kalima — Egyptian Arabic flashcards

![Kalima at work: the daily goal, a card flipping and being rated, then the progress page](docs/preview.gif)

A spaced-repetition flashcard app for Egyptian Arabic: four decks, a card that flips, and a schedule that pushes each word out one, four or nine days depending on how well you knew it.

**Live demo:** https://sabernasser-stack.github.io/kalima-flashcards/

**This is a self-built demo by Eng Saber**, made to show front-end and interface work. Kalima is an invented app: the decks, the streak and the review schedule are a demonstration, and all progress lives in this browser only. The Egyptian Arabic vocabulary itself is real. It is not client work.

## What it demonstrates

- **A card that flips**: Arabic script, transliteration and example on the back, revealed with a tap, a click or the space bar, with a proper 3D flip that is turned off for visitors who ask for reduced motion.
- **Rating that schedules the next review**: Again pushes a card out one day, Good four days, Easy nine, with `1` `2` `3` on the keyboard. Each card keeps its own due date and its own record of how often it was remembered.
- **Four decks of eight**: Café and street, Numbers and money, Getting around, Small talk — 32 words, each with the Arabic, a transliteration and an example sentence.
- **A queue that respects the schedule**: the drill builds its queue from the cards that are due, shows the deck name and progress through it, and ends on a summary of how many you remembered and how many are due again.
- **Progress that is drawn, not faked**: a seven-day review chart, per-deck mastery bars and a 28-day heat strip, all computed from what is stored in `localStorage` rather than hard-coded.
- **A home screen with a daily goal**: a ring that fills as you review, the current streak, and the week strip, with the deck that is next up, how many of its cards are ready now, and the review button beneath it.
- **Responsive to 390px**: the card, the three rating buttons and the keyboard hint all fit a phone screen without scrolling, and the header keeps its streak badge.

## Pages

| Page | What is on it |
| --- | --- |
| `index.html` | Daily goal ring, streak, week strip, the four decks, the review button |
| `drill.html` | The card, the flip, the three ratings, the keyboard shortcuts, the session summary |
| `progress.html` | Seven-day chart, deck mastery, 28-day heat strip |

## Screenshots

| Home, desktop | Home, 390px |
| --- | --- |
| ![Home](docs/preview.png) | ![Home on a phone](docs/preview-mobile.png) |

| Card front, desktop | Card rated, desktop |
| --- | --- |
| ![Drill](docs/drill.png) | ![Drill, flipped](docs/drill-flipped.png) |

| Progress, desktop | Progress, 390px |
| --- | --- |
| ![Progress](docs/progress.png) | ![Progress on a phone](docs/progress-mobile.png) |

The drill on a phone is in [docs/drill-mobile.png](docs/drill-mobile.png).

## Files

```
index.html      goal ring, streak, week strip, decks
drill.html      the card and the ratings
progress.html   chart, mastery, heat strip
styles.css      all styling, palette in custom properties
data.js         four decks, 32 cards
app.js          storage, streak, due cards, shared rendering
drill.js        the queue, the flip, the ratings, the summary
progress.js     the chart, mastery bars, heat strip
docs/           the preview and the captures used in this README
```

## Run it locally

No build step and no dependencies:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Notes

- Progress is kept in `localStorage` under one key; clearing site data resets the streak, the schedule and the chart.
- The vocabulary is real Egyptian Arabic, transliterated the way it is spoken in Cairo; the app around it is invented for the demo.
- Dates are computed in the browser from today, so the chart and the streak follow your own calendar.
- Everything works from `file://` as well as from a server.

---

Built by **Eng Saber** — front-end developer and UI designer.
[Mostaql](https://mostaql.com/u/sabernasser) · [Fiverr](https://www.fiverr.com/saber_nasser) · [Freelancer](https://www.freelancer.com/u/sabernasser) · [LinkedIn](https://www.linkedin.com/in/saber-nasser-b3685740b)
