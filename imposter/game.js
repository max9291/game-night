const KEY = "game-night-imposter";
const CATS = Object.keys(WORDS);
const NAMES = { civ: "Civilian", white: "Mr. White", under: "Undercover" };

// Saved between visits: players, settings, scores and words already used.
let S = { players: [], white: 1, under: 0, cats: [...CATS], used: [], scores: {} };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
// Only switched-off categories are remembered, so new ones start switched on.
S.cats = CATS.filter(c => !(S.off || []).includes(c));
if (!S.cats.length) S.cats = [...CATS];
const save = () => { S.off = CATS.filter(c => !S.cats.includes(c)); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

let G = null; // the current round

/* ---------- Setup ---------- */
// Civilians must always outnumber everyone else at the start.
const maxBad = () => Math.max(1, Math.floor((S.players.length - 1) / 2));
function clampRoles() {
  S.white = Math.min(S.white, maxBad());
  S.under = Math.min(S.under, maxBad() - S.white);
  if (S.white + S.under < 1) S.white = 1;
}

function setup(focusInput) {
  clampRoles(); save();
  const n = S.players.length, y = app.dataset.screen === "setup" ? scrollY : 0;
  const players = playersPanel(S, 16, setup);

  const stepper = (key, label, hint) => {
    const other = key === "white" ? S.under : S.white;
    const change = d => () => { S[key] += d; setup(); };
    return el("div.row", null,
      el("div", null, el("h3", null, label), el("p.muted", null, hint)),
      el("div.step", null,
        el("button", { type: "button", onclick: change(-1), disabled: S[key] + other <= 1 || S[key] === 0, "aria-label": `Fewer ${label}` }, "−"),
        el("output", null, String(S[key])),
        el("button", { type: "button", onclick: change(1), disabled: S[key] + other >= maxBad(), "aria-label": `More ${label}` }, "+")));
  };

  const start = btn(n < 3 ? `Add ${3 - n} more to start` : "Deal the words", deal);
  start.disabled = n < 3;
  const all = S.cats.length === CATS.length;

  show(
    el("a.back", { href: "../index.html" }, "All games"),
    el("h1", null, "Imposter"),
    el("p", null, "Everyone gets the category. Civilians get the word too. Mr. White has to bluff."),
    players.panel,
    el("section.panel.stack", null,
      stepper("white", "Mr. White", "Sees only the category."),
      stepper("under", "Undercover", "Gets a similar word and isn't told.")),
    el("section.panel.stack", null,
      el("div.row", null, el("h3", null, "Categories"),
        el("button.link", { type: "button", onclick: () => { S.cats = all ? [CATS[0]] : [...CATS]; setup(); } }, all ? "Pick just a few" : "Use all")),
      el("div.chips", null, ...CATS.map(c => {
        const on = S.cats.includes(c);
        return el("button.chip", { type: "button", "aria-pressed": on, onclick: () => {
          if (on && S.cats.length === 1) return; // at least one has to stay on
          S.cats = on ? S.cats.filter(x => x !== c) : [...S.cats, c];
          setup();
        } }, c);
      }))),
    start);
  app.dataset.screen = "setup";
  scrollTo(0, y);
  if (focusInput) players.input.focus();
}

/* ---------- Deal ---------- */
function deal() {
  let pool = S.cats.flatMap(c => WORDS[c].map(pair => ({ c, pair })));
  let fresh = pool.filter(x => !S.used.includes(x.pair[0]));
  if (!fresh.length) { // every word in these categories was used, so start over
    const ids = pool.map(x => x.pair[0]);
    S.used = S.used.filter(u => !ids.includes(u));
    fresh = pool;
  }
  // Pick the category first, so each one comes up equally often.
  const cat = pick([...new Set(fresh.map(x => x.c))]);
  const { pair } = pick(fresh.filter(x => x.c === cat));
  S.used.push(pair[0]); save();
  const [word, decoy] = shuffle([...pair]);
  const n = S.players.length;
  const roles = shuffle(Array.from({ length: n }, (_, i) => i < S.white ? "white" : i < S.white + S.under ? "under" : "civ"));
  G = { cat, word, decoy, players: S.players.map((name, i) => ({ name, role: roles[i], out: false })) };
  pass(0);
}

/* ---------- Pass the phone ---------- */
function pass(i) {
  const p = G.players[i], last = i === G.players.length - 1;
  const next = btn(last ? "Everyone's ready" : `Pass to ${G.players[i + 1].name}`, () => last ? clues() : pass(i + 1));
  next.disabled = true;
  const card = secretCard(() => [
    el("p.cat", null, `Category: ${G.cat}`),
    el("h2", null, p.role === "white" ? "You are Mr. White" : p.role === "under" ? G.decoy : G.word),
    el("p", null, p.role === "white" ? "You don't get a word. Blend in and work out what it is." : "This is your word. Don't say it.")
  ], () => { next.disabled = false; });
  show(
    el("div", null, el("p.muted", null, `Player ${i + 1} of ${G.players.length}`), el("h2", null, `${p.name}, your turn`)),
    card, next);
}

/* ---------- Clues and voting ---------- */
const alive = () => G.players.filter(p => !p.out);

function clues() {
  const first = pick(alive());
  show(
    el("div", null, el("p.muted", null, "Category"), el("h2", null, G.cat)),
    el("section.panel.stack", null,
      el("h3", null, `${first.name} goes first`),
      el("p", null, "Go around the circle. Each person says one clue about their word. Too obvious helps Mr. White, too vague looks guilty."),
      el("p", null, "Then argue about it and vote.")),
    el("p.muted", null, `Still in: ${alive().map(p => p.name).join(", ")}`),
    el("div.grow"),
    btn("Vote", vote),
    G.players.every(p => !p.out) && btn("Nobody knows this word, deal again", deal, ".alt"));
}

function vote() {
  let choice = null;
  const go = btn("Choose someone", () => reveal(choice));
  go.disabled = true;
  const buttons = alive().map(p => {
    const b = el("button", { type: "button", "aria-pressed": false, onclick: () => {
      choice = p;
      buttons.forEach(x => x.setAttribute("aria-pressed", x === b));
      go.disabled = false; go.textContent = `Vote out ${p.name}`;
    } }, p.name);
    return b;
  });
  show(
    el("h2", null, "Who's out?"),
    el("p", null, "Everyone points on three. Tap whoever got the most votes."),
    el("ul.names", null, ...buttons.map(b => el("li", null, b))),
    el("div.grow"), go, btn("Tied, more clues", clues, ".alt"));
}

function reveal(p) {
  p.out = true;
  if (p.role === "white") {
    show(
      el("h2", null, `${p.name} was Mr. White`),
      el("p", null, `One last chance, ${p.name}. Guess the word and steal the win. The category is ${G.cat}.`),
      guessForm(p));
    return;
  }
  show(
    el("h2", null, `${p.name} was ${p.role === "under" ? "Undercover" : "a Civilian"}`),
    el("p", null, p.role === "under" ? "Good catch. They had a different word." : "You voted out one of your own."),
    el("div.grow"),
    btn("Continue", next));
}

// The guess is typed so the word stays hidden from anyone still playing.
function guessForm(p) {
  const input = el("input", { type: "text", placeholder: "Your guess", autocomplete: "off", "aria-label": "Your guess" });
  return el("form.stack", { onsubmit: e => {
    e.preventDefault();
    if (!input.value.trim()) return;
    if (matches(input.value, G.word)) return finish(false, `${p.name} guessed the word.`);
    show(
      el("h2", null, "Wrong guess"),
      el("p", null, `It isn't "${input.value.trim()}".`),
      el("div.grow"),
      btn("Continue", next));
  } }, el("div.add", null, input), el("button.btn", { type: "submit" }, "Lock in guess"), btn("No idea", next, ".alt"));
}

// Ignores case, accents, spaces, punctuation and a leading "the". Allows small typos.
function matches(guess, word) {
  const norm = w => w.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/^\s*the\s+/, "").replace(/[^a-z0-9]/g, "");
  const a = norm(guess), b = norm(word);
  if (a === b) return true;
  // A different word from the pool is a wrong guess, not a typo (Curling, Hurling).
  if (Object.values(WORDS).flat(2).some(w => norm(w) === a)) return false;
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(row[j] + 1, cur[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
    row = cur;
  }
  return row[b.length] <= (b.length > 9 ? 2 : b.length > 4 ? 1 : 0);
}

function next() {
  const bad = alive().filter(p => p.role !== "civ").length;
  const civ = alive().length - bad;
  if (!bad) finish(true, "Every imposter was caught.");
  else if (bad >= civ) finish(false, "There aren't enough civilians left to outvote them.");
  else clues();
}

/* ---------- Result ---------- */
function finish(civWin, why) {
  for (const p of G.players) {
    const won = (p.role === "civ") === civWin;
    S.scores[p.name] = (S.scores[p.name] || 0) + (won ? (civWin ? 1 : 3) : 0);
  }
  save(); result(civWin, why);
}

function result(civWin, why) {
  const look = w => el("a", { href: "https://en.wikipedia.org/w/index.php?search=" + encodeURIComponent(w), target: "_blank", rel: "noopener" }, w);
  const rows = [...G.players].sort((a, b) => S.scores[b.name] - S.scores[a.name]);
  show(
    el("h1", null, civWin ? "Civilians win" : "Imposters win"),
    el("p", null, why),
    el("section.panel.stack", null,
      el("p", null, "The word: ", look(G.word)),
      G.players.some(p => p.role === "under") && el("p", null, "Undercover word: ", look(G.decoy)),
      el("p.muted", null, "Tap a word to look it up.")),
    el("section.panel", null, el("table.board", null,
      el("thead", null, el("tr", null, el("th", null, "Player"), el("th", null, "Role"), el("th.n", null, "Score"))),
      el("tbody", null, ...rows.map(p => el("tr", null,
        el("td", null, p.name), el(p.role === "civ" ? "td" : "td.bad", null, NAMES[p.role]), el("td.n", null, String(S.scores[p.name]))))))),
    el("p.muted", null, "Civilians score 1 for a win. Imposters score 3."),
    el("div.grow"),
    btn("Play again", deal),
    btn("Change players or settings", () => setup(), ".alt"),
    el("button.link", { type: "button", onclick: () => { S.scores = Object.fromEntries(G.players.map(p => [p.name, 0])); save(); result(civWin, why); } }, "Reset scores"));
}

setup();
