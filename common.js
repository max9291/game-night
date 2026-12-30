// Shared by every game.
const app = document.getElementById("app");

// el("p.muted", {onclick}, ...children). Text is always inserted as text, never as HTML.
function el(tag, props, ...kids) {
  const [name, ...cls] = tag.split(".");
  const e = document.createElement(name);
  if (cls.length) e.className = cls.join(" ");
  for (const [k, v] of Object.entries(props || {})) k.includes("-") ? e.setAttribute(k, v) : (e[k] = v);
  e.append(...kids.filter(k => k != null && k !== false));
  return e;
}
function show(...kids) {
  app.dataset.screen = "";
  app.replaceChildren(...kids.filter(Boolean));
  scrollTo(0, 0);
  const h = app.querySelector("h1, h2");
  if (h) { h.tabIndex = -1; h.style.outline = "none"; h.focus({ preventScroll: true }); }
}
const btn = (text, onclick, cls = "") => el("button.btn" + cls, { onclick, type: "button" }, text);
const pick = a => a[Math.floor(Math.random() * a.length)];
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// Add and remove players. S.players is the list; redraw(true) puts the cursor back in the box.
function playersPanel(S, max, redraw) {
  const n = S.players.length;
  const input = el("input", { type: "text", maxLength: 20, placeholder: "Name", autocomplete: "off", "aria-label": "Player name" });
  const msg = el("p.bad", { hidden: true, role: "alert" });
  const form = el("form.add", { onsubmit: e => {
    e.preventDefault();
    const name = input.value.trim();
    if (!name) return;
    const problem = S.players.some(p => p.toLowerCase() === name.toLowerCase()) ? `${name} is already in.` : n >= max ? `${max} players is the limit.` : "";
    if (problem) { msg.textContent = problem; msg.hidden = false; return; }
    S.players.push(name); redraw(true);
  } }, input, el("button", { type: "submit" }, "Add"));
  const panel = el("section.panel.stack", null,
    el("h3", null, `Players (${n})`), form, msg,
    n > 0 && el("ul.chips", null, ...S.players.map((p, i) =>
      el("li", null, el("button.chip", { type: "button", "aria-label": `Remove ${p}`, onclick: () => { S.players.splice(i, 1); redraw(); } }, `${p}  ×`)))));
  return { panel, input };
}

// A card that shows its secret only while it is held down.
function secretCard(content, onSeen) {
  const card = el("button.secret", { type: "button", oncontextmenu: e => e.preventDefault() });
  const closed = () => {
    card.classList.remove("open");
    card.replaceChildren(el("h2", null, "Hold to look"), el("p", null, "Let go to hide it."));
  };
  const open = () => { card.classList.add("open"); card.replaceChildren(...content()); onSeen(); };
  card.onpointerdown = e => { try { card.setPointerCapture(e.pointerId); } catch {} open(); };
  card.onpointerup = card.onpointercancel = card.onblur = closed;
  card.onkeydown = e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) open(); } };
  card.onkeyup = closed;
  closed();
  return card;
}
