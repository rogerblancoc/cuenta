const KEY = 'la-cuenta:v1';
const app = document.getElementById('app');
const ask = document.getElementById('ask');
const live = document.getElementById('live');
const TYPE = { carne: 'Carn', pescado: 'Peix', verdura: 'Verdura', quemado: 'Cremat' };
const L = Logic;

const fresh = () => ({ screen: 'home', count: 4, names: [], rounds: [], bill: L.emptyBill(), tab: 'carne', pay: newPay(), art: shuffle() });
const newPay = () => ({ payer: null, mode: 'solo', friend: null, birthday: null, away: [] });

let S, error = '', justPaid = false;

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.screen && L.validCount(s.count)) {
      const all = { ...fresh(), ...s };
      if (all.art.length !== Art.dishes.length) all.art = shuffle();
      return all;
    }
  } catch { /* sense emmagatzematge o dades trencades: comencem de zero */ }
  return fresh();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* mode privat */ } }

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const eur = n => `${n < 0 ? '−' : ''}${Math.abs(n)}€`;
const list = a => new Intl.ListFormat('ca').format(a);
const dish = i => Art.dishes[S.art[i]];
// Baralla els plats: cada jugador rep el del seu lloc, i no se'n repeteix cap.
const shuffle = () => {
  const a = Art.dishes.map((_, i) => i);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const money = () => L.budgets(S.count, S.rounds);
const pressed = b => `aria-pressed="${!!b}"`;

/* ---------- Pantalles ---------- */
const screens = {
  home: () => `<div class="screen">
    <header class="plaque"><h1><small>La</small>Cuenta</h1></header>
    <p class="tag">Guanya qui no paga!</p>
    <h2 id="q">Quants sou a taula?</h2>
    <div class="nums" role="group" aria-labelledby="q">${[3, 4, 5, 6, 7, 8].map(n =>
      `<button class="card num" data-do="count" data-v="${n}" ${pressed(+n === S.count)} aria-label="${n} jugadors">${n}</button>`).join('')}
      <button class="card num more" data-do="count" data-v="9" ${pressed(S.count > 8)}>Més de 8</button></div>
    ${S.count > 8 ? `<div class="stepper"><button data-do="step" data-v="-1" aria-label="Un jugador menys">−</button><input id="many" type="number" inputmode="numeric" min="${L.MIN}" max="${L.MAX}" value="${S.count}" aria-label="Nombre de jugadors"><button data-do="step" data-v="1" aria-label="Un jugador més" ${S.count >= L.MAX ? 'disabled' : ''}>+</button><p>Fins a ${L.MAX} jugadors</p></div>` : ''}
    <div class="start">${Art.bill}<p>Cadascú comença amb<b id="each">${eur(L.savings(S.count))}</b></p></div>
    <div class="foot"><button class="btn" data-do="go" data-v="names">Posar els noms</button></div>
  </div>`,

  names: () => `<div class="screen">
    <header class="top"><button class="back" data-do="go" data-v="home" aria-label="Tornar">←</button><h1>Qui juga?</h1></header>
    <p class="note">Tothom comença amb ${eur(L.savings(S.count))}.</p>
    <ol class="names">${Array.from({ length: S.count }, (_, i) =>
      `<li class="${dish(i).color}"><span class="pic">${dish(i).art}</span><input data-name="${i}" value="${esc(S.names[i] || '')}" placeholder="Jugador ${i + 1}" aria-label="Nom del jugador ${i + 1}" maxlength="14" autocomplete="off" autocapitalize="words" enterkeyhint="${i === S.count - 1 ? 'done' : 'next'}"></li>`).join('')}</ol>
    ${error ? `<p class="error" role="alert">${esc(error)}</p>` : ''}
    <div class="foot"><button class="btn" data-do="start">Començar la partida</button></div>
  </div>`,

  table: () => {
    const b = money(), last = S.rounds.at(-1);
    return `<div class="screen">
    <header class="top"><h1>Ronda ${S.rounds.length + 1}</h1></header>
    <p class="note">${last ? `Comença <b>${esc(S.names[last.payer])}</b>, que ha pagat l'última.` : "Comença qui hagi pagat un compte més recentment."} Jugueu la ronda i, quan algú demani el compte, apunteu-lo aquí.</p>
    <section class="table ${justPaid ? 'new' : ''}" aria-label="Estalvis">${b.map((x, i) => seat(i, x, last)).join('')}</section>
    ${history()}
    <div class="links">${last ? '<button class="link" data-do="undo">Corregir l\'últim compte</button>' : ''}<button class="link" data-do="reset">Partida nova</button></div>
    <div class="foot"><button class="btn" data-do="go" data-v="bill">El compte, si us plau!</button></div>
  </div>`;
  },

  bill: () => {
    const B = S.bill, tip = L.tipValue(B), raw = L.rawTotal(B), q = S.tab === 'quemado';
    const line = (c, what, amt, id, mult) => `<li class="${c}"><span class="dot"></span><span class="what">${what}</span>${mult ?
      `<button class="prem" data-do="mult" data-v="${id}" aria-label="Cartes Premium a ${what}: ${[0, 1, 0, 2][mult - 1]} de 2">${Art.star(mult > 1)}${Art.star(mult > 2)}</button>` : ''}<span class="amt">${eur(amt)}</span><button class="del" data-do="del" data-v="${id}" aria-label="Treure ${what}">×</button></li>`;
    const lines = B.items.map((it, i) => line(it.type, it.type === 'quemado' ? 'Plat cremat' : TYPE[it.type], it.price * it.mult, i, it.mult)).join('')
      + (B.wine ? line('turquesa', `Vi, ${B.wine} ${B.wine > 1 ? 'cartes' : 'carta'}`, L.wineTotal(B.wine), 'wine') : '')
      + (B.cake ? line('rosa', 'Pastís d\'aniversari', L.CAKE, 'cake') : '')
      + (B.tip ? line('negra', B.tip > 1 ? `Propina, ${B.tip} cartes` : 'Propina', B.tip * tip, 'tip') : '');
    return `<div class="screen bill">
    <header class="top"><button class="back" data-do="go" data-v="table" aria-label="Tornar a la taula">←</button><h1>El compte</h1></header>
    <section class="receipt" aria-label="Compte"><ul class="lines">${lines || '<li class="empty" style="border:0">Toca els preus de les cartes que hi ha a la taula. Cada estrella és una carta Premium: una dobla el preu i dues el multipliquen per quatre.</li>'}</ul>
      <p class="total"><span>Total${raw < 0 ? ' (convida la casa)' : ''}</span><b>${eur(L.billTotal(B))}</b></p></section>
    <div class="tabs" role="group" aria-label="Tipus de tapa">${Object.entries(TYPE).map(([k, n]) =>
      `<button class="tab ${k}" data-do="tab" data-v="${k}" ${pressed(S.tab === k)}>${n}</button>`).join('')}</div>
    <div class="keys">${(q ? L.BURNT : L.PRICES).map(p =>
      `<button class="key ${S.tab}" data-do="add" data-v="${p}" aria-label="Afegir ${TYPE[S.tab]} ${eur(p)}">${eur(p)}</button>`).join('')}</div>
    <div class="extras">
      <button class="key turquesa" data-do="wine">Vi<small>${L.wineTotal(B.wine + 1) - L.wineTotal(B.wine)}€ més</small></button>
      <button class="key rosa" data-do="cake" ${pressed(B.cake)}>Pastís<small>${L.CAKE}€</small></button>
      <button class="key negra" data-do="tip" ${tip ? '' : 'disabled'}>Propina<small>${tip ? `${tip}€ més` : 'Falta una tapa'}</small></button></div>
    <div class="foot"><button class="btn" data-do="go" data-v="pay" ${L.isEmpty(B) ? 'disabled' : ''}>Qui paga?</button></div>
  </div>`;
  },

  pay: () => {
    const P = S.pay, total = L.billTotal(S.bill), b = money(), all = S.names.map((_, i) => i);
    const cake = S.bill.cake, sh = shares();
    const person = (i, act, on, off) => `<button class="person ${dish(i).color}" data-do="${act}" data-v="${i}" ${pressed(on)} ${off ? 'disabled' : ''}><span class="mini">${dish(i).art}</span><span class="t"><b>${esc(S.names[i])}</b>${off || eur(b[i])}</span><span class="tick" aria-hidden="true">✓</span></button>`;
    const bday = i => cake && P.birthday === i ? 'Fa anys' : '';
    const ask = (id, title, html, hint = '') => `<section class="ask" aria-labelledby="${id}"><h2 id="${id}">${title}</h2>${hint ? `<p>${hint}</p>` : ''}${html}</section>`;
    const mode = (k, n, d) => `<button class="card mode" data-do="mode" data-v="${k}" ${pressed(P.mode === k)}>${n}<small>${d}</small></button>`;
    const people = h => `<div class="people">${h}</div>`;
    const others = all.filter(i => i !== P.payer);
    return `<div class="screen">
    <header class="top"><button class="back" data-do="go" data-v="bill" aria-label="Tornar al compte">←</button><h1>A pagar</h1></header>
    <p class="big">El compte puja a<b>${eur(total)}</b></p>
    ${cake ? ask('q0', 'Qui fa anys?', people(all.map(i => person(i, 'birthday', P.birthday === i)).join('')), 'A qui fa anys se\'l convida: no paga.') : ''}
    ${ask('q1', 'Qui paga?', people(all.map(i => person(i, 'payer', P.payer === i, bday(i))).join('')))}
    ${P.payer !== null && total > 0 ? ask('q2', 'Algú més hi posa diners?', `<div class="modes">${mode('solo', 'Paga tot', 'Sense ajuda')}${mode('medias', 'A mitges', 'Entre dos')}${mode('pachas', 'A escot', 'Entre tots')}</div>`) : ''}
    ${P.payer !== null && total > 0 && P.mode === 'medias' ? ask('q3', 'Amb qui va a mitges?', people(others.map(i => person(i, 'friend', P.friend === i, bday(i))).join(''))) : ''}
    ${P.payer !== null && total > 0 && P.mode === 'pachas' ? ask('q3', 'Qui paga a escot?', people(others.map(i => person(i, 'away', !P.away.includes(i) && !bday(i), bday(i))).join('')), 'Treu qui sigui al lavabo.') : ''}
    ${sh ? `<section class="receipt" aria-label="Repartiment"><ul class="shares">${Object.entries(sh).map(([i, x]) =>
      `<li><span>${esc(S.names[i])}<small>${b[i] - x > 0 ? `Li queden ${eur(b[i] - x)}` : 'Es queda sense estalvis'}</small></span><b>${eur(-x)}</b></li>`).join('')}</ul></section>` : ''}
    <div class="foot"><button class="btn" data-do="confirm" ${sh ? '' : 'disabled'}>${sh ? 'Pagar el compte' : missing()}</button></div>
  </div>`;
  },

  end: () => {
    const b = money(), w = L.winners(b), broke = S.names.filter((_, i) => b[i] <= 0).map(esc);
    const rank = b.map((x, i) => i).sort((x, y) => b[y] - b[x]);
    return `<div class="screen">
    <section class="card winner ${dish(w[0]).color}"><span class="corner">${eur(b[w[0]])}</span><div class="pic">${dish(w[0]).art}</div>
      <h1>${w.length > 1 ? `Empat entre ${list(w.map(i => esc(S.names[i])))}` : `Guanya ${esc(S.names[w[0]])}!`}</h1>
      ${w.length > 1 ? '<p>Guanya qui porti més diners a la butxaca ara mateix.</p>' : ''}</section>
    <h2>${list(broke)} ${broke.length > 1 ? 'perden: s\'han' : 'perd: s\'ha'} quedat sense estalvis</h2>
    <section class="receipt" aria-label="Classificació"><ol class="shares">${rank.map(i => `<li><span>${esc(S.names[i])}</span><b>${eur(b[i])}</b></li>`).join('')}</ol></section>
    ${history()}
    <div class="links"><button class="link" data-do="undo">Corregir l'últim compte</button><button class="link" data-do="reset">Canviar jugadors</button></div>
    <div class="foot"><button class="btn" data-do="rematch">Jugar la revenja</button></div>
  </div>`;
  },
};

// Color de la barra: verd amb tots els estalvis, ambre a la meitat i vermell a prop de zero.
const barColor = left => {
  const RED = [7, 69, 51], AMBER = [40, 87, 55], GREEN = [109, 45, 42];
  const [from, to, t] = left < .5 ? [RED, AMBER, left * 2] : [AMBER, GREEN, left * 2 - 1];
  const [h, s, l] = from.map((v, k) => Math.round(v + (to[k] - v) * t));
  return `hsl(${h} ${s}% ${l}%)`;
};
const seat = (i, x, last) => {
  const left = Math.max(0, x / L.savings(S.count));
  const paid = last && last.shares[i];
  return `<article class="card seat ${dish(i).color}"><span class="corner">${eur(x)}</span>${paid ? `<span class="delta">${eur(-paid)}</span>` : ''}
    <div class="pic">${dish(i).art}</div><h2 class="name">${esc(S.names[i])}</h2>
    <div class="bar" aria-hidden="true"><i style="width:${left * 100}%;background:${barColor(left)}"></i></div></article>`;
};

const MODE = { solo: 'ho paga tot', medias: 'a mitges', pachas: 'a escot' };
const history = () => S.rounds.length ? `<details class="history"><summary>Comptes pagats (${S.rounds.length})</summary><ol>${S.rounds.map((r, n) => {
  const others = Object.keys(r.shares).filter(i => +i !== r.payer).map(i => esc(S.names[i]));
  return `<li><span>${n + 1}. ${esc(S.names[r.payer])}, ${MODE[r.mode]}${others.length ? ` amb ${list(others)}` : ''}</span><b>${eur(r.total)}</b></li>`;
}).reverse().join('')}</ol></details>` : '';

/* ---------- Repartiment ---------- */
function missing() {
  const P = S.pay;
  if (S.bill.cake && P.birthday === null) return 'Tria qui fa anys';
  if (P.payer === null) return 'Tria qui paga';
  if (L.billTotal(S.bill) > 0 && P.mode === 'medias' && P.friend === null) return 'Tria amb qui';
  return '';
}
function payMode() { return L.billTotal(S.bill) > 0 ? S.pay.mode : 'solo'; }
function shares() {
  if (missing()) return null;
  const P = S.pay, m = payMode();
  const others = m === 'medias' ? [P.friend] : m === 'pachas'
    ? S.names.map((_, i) => i).filter(i => i !== P.payer && !P.away.includes(i) && !(S.bill.cake && i === P.birthday)) : [];
  return L.split(L.billTotal(S.bill), P.payer, others);
}

/* ---------- Accions ---------- */
const go = s => { S.screen = s; };
const actions = {
  go: v => { error = ''; go(v); },
  count: v => { S.count = +v; },
  step: v => { const n = S.count + +v; if (L.validCount(n)) S.count = n; },
  start: () => {
    const names = Array.from({ length: S.count }, (_, i) => (S.names[i] || '').trim() || `Jugador ${i + 1}`);
    const dup = names.find((n, i) => names.findIndex(m => m.toLowerCase() === n.toLowerCase()) !== i);
    if (dup) { error = `Hi ha dues persones que es diuen ${dup}. Canvia un dels noms.`; return; }
    error = '';
    Object.assign(S, { names, rounds: [], bill: L.emptyBill(), pay: newPay(), tab: 'carne', screen: 'table' });
  },
  tab: v => { S.tab = v; },
  add: v => { S.bill.items.push({ type: S.tab, price: +v, mult: 1 }); },
  mult: v => { const it = S.bill.items[v]; it.mult = it.mult >= 4 ? 1 : it.mult * 2; },
  wine: () => { S.bill.wine++; },
  tip: () => { S.bill.tip++; },
  cake: () => { S.bill.cake = !S.bill.cake; S.pay.birthday = null; },
  del: v => {
    const B = S.bill;
    if (v === 'wine' || v === 'tip') B[v]--;
    else if (v === 'cake') actions.cake();
    else B.items.splice(+v, 1);
    if (!L.tipValue(B)) B.tip = 0;
  },
  payer: v => { S.pay.payer = +v; if (S.pay.friend === +v) S.pay.friend = null; },
  birthday: v => {
    S.pay.birthday = +v;
    if (S.pay.payer === +v) S.pay.payer = null;
    if (S.pay.friend === +v) S.pay.friend = null;
  },
  mode: v => { S.pay.mode = v; },
  friend: v => { S.pay.friend = +v; },
  away: v => { const a = S.pay.away; a.includes(+v) ? a.splice(a.indexOf(+v), 1) : a.push(+v); },
  confirm: () => {
    const sh = shares();
    if (!sh) return;
    S.rounds.push({ bill: S.bill, pay: S.pay, total: L.billTotal(S.bill), payer: S.pay.payer, mode: payMode(), shares: sh });
    Object.assign(S, { bill: L.emptyBill(), pay: newPay(), tab: 'carne' });
    justPaid = true;
    const b = money();
    go(L.isOver(b) ? 'end' : 'table');
    live.textContent = S.names.map((n, i) => `${n}: ${eur(b[i])}`).join(', ');
  },
  undo: () => { const r = S.rounds.pop(); S.bill = r.bill; S.pay = r.pay; go('bill'); },
  reset: () => {
    if (S.screen === 'end') actions.resetYes();
    else ask.showModal();
  },
  resetYes: () => { ask.close(); S = { ...fresh(), count: S.count, names: S.names }; },
  resetNo: () => { ask.close(); },
  rematch: () => { S.rounds = []; S.art = shuffle(); go('table'); },
};

function render() {
  const same = app.dataset.screen === S.screen;
  const y = scrollY, lines = app.querySelector('.lines');
  const pos = lines ? lines.scrollTop : 0, n = lines ? lines.children.length : 0;
  const a = document.activeElement;
  const focus = same && a && a.dataset.do ? `[data-do="${a.dataset.do}"]${a.dataset.v ? `[data-v="${a.dataset.v}"]` : ''}` : null;
  app.innerHTML = screens[S.screen]();
  app.dataset.screen = S.screen;
  if (same) {
    scrollTo(0, y);
    if (focus) app.querySelector(focus)?.focus({ preventScroll: true });
    const now = app.querySelector('.lines');
    if (now) now.scrollTop = now.children.length > n ? now.scrollHeight : pos;
  } else {
    scrollTo(0, 0);
    const h = app.querySelector('h1');
    if (h && a !== document.body) { h.tabIndex = -1; h.style.outline = 'none'; h.style.boxShadow = 'none'; h.focus({ preventScroll: true }); }
  }
  save();
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-do]');
  if (!t || t.disabled) return;
  justPaid = false;
  actions[t.dataset.do](t.dataset.v);
  render();
});
app.addEventListener('input', e => {
  if (e.target.id === 'many') {
    const n = e.target.valueAsNumber, ok = L.validCount(n);
    if (ok) { S.count = n; save(); }
    app.querySelector('#each').textContent = ok ? eur(L.savings(n)) : '…';
    app.querySelector('.foot .btn').disabled = !ok;
  }
  if (e.target.dataset.name) { S.names[e.target.dataset.name] = e.target.value; save(); }
});
app.addEventListener('change', e => {
  if (e.target.id !== 'many') return;
  // Sense render(): canviaria els botons just quan algú els està tocant.
  e.target.value = S.count = Math.min(L.MAX, Math.max(L.MIN, Math.round(e.target.valueAsNumber) || S.count));
  app.querySelector('#each').textContent = eur(L.savings(S.count));
  app.querySelector('.foot .btn').disabled = false;
  save();
});
app.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !e.target.dataset.name) return;
  const next = app.querySelector(`[data-name="${+e.target.dataset.name + 1}"]`);
  next ? next.focus() : e.target.blur();
});
S = load();
render();
