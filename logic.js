/* Regles del joc, sense res d'interfície. */
const Logic = (() => {
  const MIN = 3, MAX = 20;
  // Taula oficial de 3 a 8 (900€ a 1400€): 100€ més per jugador. Per a més gent seguim el mateix ritme.
  const savings = n => 600 + 100 * n;
  const validCount = n => Number.isInteger(n) && n >= MIN && n <= MAX;
  const WINE = [0, 30, 60, 120, 180, 240]; // total del grup segons quantes cartes té (màx. 5)
  const CAKE = 40;
  const PRICES = [10, 20, 30, 40, 50, 60, 70, 100]; // cap tapa val 80€ ni 90€
  const BURNT = [0, -10, -20, -30, -40, -50, -60, -70];
  const TAPAS = ['carne', 'pescado', 'verdura'];

  const emptyBill = () => ({ items: [], wine: 0, tip: 0, cake: false });
  const isEmpty = b => !b.items.length && !b.wine && !b.tip && !b.cake;
  const wineTotal = n => Math.floor(n / 5) * WINE[5] + WINE[n % 5];

  // Cada propina suma el preu de la tapa més barata (amb el Premium inclòs).
  // Vi, pastís i plats cremats no compten com a tapa.
  const tipValue = b => {
    const t = b.items.filter(i => TAPAS.includes(i.type)).map(i => i.price * i.mult);
    return t.length ? Math.min(...t) : 0;
  };

  const rawTotal = b =>
    b.items.reduce((s, i) => s + i.price * i.mult, 0) +
    wineTotal(b.wine) + (b.cake ? CAKE : 0) + b.tip * tipValue(b);
  const billTotal = b => Math.max(0, rawTotal(b)); // si surt negatiu, no es paga res

  // Reparteix en euros sencers; els que sobren els posa qui paga el compte.
  const split = (total, payer, others = []) => {
    const n = others.length + 1, each = Math.floor(total / n);
    const shares = { [payer]: total - each * others.length };
    others.forEach(o => { shares[o] = each; });
    return shares;
  };

  const budgets = (count, rounds) =>
    Array.from({ length: count }, (_, i) =>
      savings(count) - rounds.reduce((s, r) => s + (r.shares[i] || 0), 0));

  const isOver = b => b.some(x => x <= 0);
  // De més a menys estalvis; els empats es queden en l'ordre de la taula.
  const ranking = b => b.map((x, i) => i).sort((x, y) => b[y] - b[x]);
  const winners = b => b.map((x, i) => i).filter(i => b[i] === Math.max(...b));

  return { PRICES, BURNT, MIN, MAX, savings, validCount, CAKE, TAPAS, emptyBill, isEmpty, wineTotal, tipValue, rawTotal, billTotal, split, budgets, isOver, ranking, winners };
})();
if (typeof module !== 'undefined') module.exports = Logic;
