const KEY = "game-night-range";
const fmt = n => n.toLocaleString("en-US");

// Saved between visits: players, scores and questions already used.
let S = { players: null, used: [], scores: {} };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
if (!S.players) { // first visit: bring the players over from Imposter
  try { S.players = JSON.parse(localStorage.getItem("game-night-imposter")).players; } catch {}
  S.players = S.players || [];
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

let G = null; // the current round

/* ---------- Setup ---------- */
function setup(focusInput) {
  save();
  const n = S.players.length, players = playersPanel(S, 16, setup);
  const start = btn(n < 3 ? `Add ${3 - n} more to start` : "Hand out the question", deal);
  start.disabled = n < 3;
  show(
    el("a.back", { href: "../index.html" }, "All games"),
    el("h1", null, "Fake Number"),
    el("p", null, "Everyone answers the same question with a number. The imposter only sees a range and has to make one up."),
    players.panel,
    el("div.grow"),
    start);
  if (focusInput) players.input.focus();
}

function deal() {
  let fresh = QUESTIONS.filter(q => !S.used.includes(q.text));
  if (!fresh.length) { S.used = []; fresh = QUESTIONS; }
  const q = pick(fresh);
  S.used.push(q.text); save();
  const bad = Math.floor(Math.random() * S.players.length);
  G = { q, players: S.players.map((name, i) => ({ name, fake: i === bad, answer: null })) };
  pass(0);
}

/* ---------- Pass the phone ---------- */
function pass(i) {
  const p = G.players[i], last = i === G.players.length - 1;
  let seen = false;
  const input = el("input", { type: "number", inputMode: "decimal", step: "any", min: "0", placeholder: "Your number", autocomplete: "off", "aria-label": "Your number" });
  const next = el("button.btn", { type: "submit", disabled: true }, last ? "Show the answers" : `Pass to ${G.players[i + 1].name}`);
  const check = () => { next.disabled = !seen || input.value === "" || !input.validity.valid; };
  input.oninput = check;
  const card = secretCard(() => p.fake
    ? [el("h2", null, "You are the imposter"), el("p.cat", null, `Pick a number from ${fmt(G.q.low)} to ${fmt(G.q.high)}`), el("p", null, "Everyone else got a question. Make your number fit in.")]
    : [el("h2", null, G.q.text), el("p", null, "Answer with a number. Don't say it out loud.")],
  () => { seen = true; check(); });
  show(
    el("div", null, el("p.muted", null, `Player ${i + 1} of ${G.players.length}`), el("h2", null, `${p.name}, your turn`)),
    card,
    el("form.stack", { onsubmit: e => {
      e.preventDefault();
      if (next.disabled) return;
      p.answer = input.valueAsNumber;
      last ? ready() : pass(i + 1);
    } }, el("div.add", null, input), next));
}

// A pause, so the last player doesn't see the answers before everyone else.
function ready() {
  show(
    el("h2", null, "Everyone's in"),
    el("p", null, "Put the phone where you can all see it."),
    el("div.grow"),
    btn("Show the answers", answers));
}

/* ---------- Answers and voting ---------- */
function answers() {
  show(
    el("div", null, el("p.muted", null, "The question was"), el("h2", null, G.q.text)),
    el("section.panel", null, el("table.board", null, el("tbody", null,
      ...G.players.map(p => el("tr", null, el("td", null, p.name), el("td.n.big", null, fmt(p.answer))))))),
    el("p", null, "Explain your number. Whoever can't is probably faking it."),
    el("div.grow"),
    btn("Vote", vote),
    btn("Bad question, deal again", deal, ".alt"));
}

function vote() {
  let choice = null;
  const go = btn("Choose someone", () => finish(choice));
  go.disabled = true;
  const buttons = G.players.map(p => {
    const b = el("button", { type: "button", "aria-pressed": false, onclick: () => {
      choice = p;
      buttons.forEach(x => x.setAttribute("aria-pressed", x === b));
      go.disabled = false; go.textContent = `Accuse ${p.name}`;
    } }, `${p.name}: ${fmt(p.answer)}`);
    return b;
  });
  show(
    el("h2", null, "Who's faking?"),
    el("p", null, "Everyone points on three. Tap whoever got the most votes."),
    el("ul.names", null, ...buttons.map(b => el("li", null, b))),
    el("div.grow"), go, btn("Back to the answers", answers, ".alt"));
}

/* ---------- Result ---------- */
function finish(accused) {
  for (const p of G.players) S.scores[p.name] = (S.scores[p.name] || 0) + (accused.fake ? (p.fake ? 0 : 1) : (p.fake ? 3 : 0));
  save(); result(accused);
}

function result(accused) {
  const fake = G.players.find(p => p.fake);
  const rows = [...G.players].sort((a, b) => S.scores[b.name] - S.scores[a.name]);
  show(
    el("h1", null, accused.fake ? "Caught!" : "Fooled you"),
    el("p", null, accused.fake ? `${fake.name} was the imposter.` : `${accused.name} was honest. ${fake.name} was the imposter.`),
    el("p", null, `${fake.name} only saw "${fmt(G.q.low)} to ${fmt(G.q.high)}" and said ${fmt(fake.answer)}.`),
    el("section.panel", null, el("table.board", null,
      el("thead", null, el("tr", null, el("th", null, "Player"), el("th.n", null, "Score"))),
      el("tbody", null, ...rows.map(p => el("tr", null, el(p.fake ? "td.bad" : "td", null, p.name), el("td.n", null, String(S.scores[p.name]))))))),
    el("p.muted", null, "Catching the imposter scores 1 each. Getting away with it scores 3."),
    el("div.grow"),
    btn("Play again", deal),
    btn("Change players", () => setup(), ".alt"),
    el("button.link", { type: "button", onclick: () => { S.scores = Object.fromEntries(G.players.map(p => [p.name, 0])); save(); result(accused); } }, "Reset scores"));
}

setup();
