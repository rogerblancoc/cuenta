/* Il·lustracions pròpies, en la línia de les cartes: tinta negra i vaixella pintada. */
const Art = (() => {
  const K = '#15120f';
  const svg = (inner, vb = '0 0 120 92') =>
    `<svg viewBox="${vb}" aria-hidden="true" focusable="false"><g stroke="${K}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" fill="none">${inner}</g></svg>`;
  const plate = c => `<ellipse cx="60" cy="58" rx="56" ry="30" fill="#fffdf6"/>
    <ellipse cx="60" cy="57" rx="48" ry="24" stroke="${c}" stroke-width="5" stroke-dasharray="1 9"/>
    <ellipse cx="60" cy="57" rx="48" ry="24" stroke="${c}" stroke-width="1.6" stroke-dasharray="5 5"/>
    <ellipse cx="60" cy="56" rx="37" ry="17" stroke-width="1.2"/>`;
  const shine = (x, y) => `<path d="M${x} ${y}q5-5 11-4" stroke="#fff" stroke-width="2.4"/>`;
  const croq = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-20" y="-11" width="40" height="22" rx="11" fill="#e07a1f"/><path d="M-10 3h1M-2 6h1M7 4h1M12-1h1M-14-2h1" stroke="#8f4310"/>${shine(-9, -4)}</g>`;
  const fish = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-30 0Q-8-12 20-1l11-7-2 8 2 8-11-7Q-8 10-30 0z" fill="#e8743b"/><path d="M-19-5q4 5 0 9M-8 0h20" stroke-width="1.4"/><circle cx="-23" cy="-1" r="1.2" fill="${K}"/></g>`;
  const olive = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="12" ry="9" fill="#7c9a2b"/><circle cx="8" r="3" fill="#d8402b" stroke-width="1.4"/>${shine(-7, -2)}</g>`;
  const pepper = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-22 0q2-11 16-9 20 2 30 11-14 8-30 7-15-1-16-9z" fill="#4f8f34"/><path d="M-22-1q-6-1-8-6"/><path d="M-10-3q10-1 20 4" stroke="#b9dc8a"/></g>`;

  const g = (x, y, r, inner) => `<g transform="translate(${x} ${y}) rotate(${r})">${inner}</g>`;
  const each = (pts, f) => pts.map(p => f(...p)).join('');
  const W = '#fffdf6', RED = '#d8402b', GREEN = '#4f8f34', STICK = '#d9a45b';
  const leaf = (x, y, r) => g(x, y, r, `<path d="M0 0q5-9 13-5-3 8-13 5z" fill="#6ba83c" stroke-width="1.5"/>`);
  const lemon = (x, y, r) => g(x, y, r, `<path d="M-13 0a13 13 0 0 0 26 0z" fill="#f7d63f"/><path d="M-8 1.500a8 8 0 0 0 16 0M0 1v7" stroke="#fff6b8" stroke-width="1.500"/>`);
  const pick = (x, y, h, r = 0) => g(x, y, r, `<path d="M0 0v-${h}" stroke-width="4.500"/><path d="M0 0v-${h}" stroke="${STICK}" stroke-width="1.800"/>`);

  /* Carn: vaixella blava */
  const B = '#4a68b8', G = '#5c9440', O = '#e08a2c';
  const xorico = plate(B) + `<path d="M22 58q38-18 76 0v10q-38 16-76 0z" fill="#e9b768"/><path d="M22 58q38 14 76 0" stroke-width="1.500"/>`
    + g(60, 44, -6, `<path d="M-34 4q-3-13 9-14 25-6 50 0 12 1 9 14-3 9-12 7-22-5-44 0-9 2-12-7z" fill="#c8351f"/><path d="M-18-3l4 5M-6-5l3 5M8-5l3 5M20-3l3 4" stroke="#f6b9a0"/>` + shine(-26, -3)) + pick(60, 39, 30, 6);
  const croquetes = plate(B) + croq(43, 53, -14) + croq(76, 55, 12) + croq(59, 40, 4);
  const ball = (x, y) => g(x, y, 0, `<circle r="13.500" fill="#8a4420"/><path d="M-13-2q3-11 13-11.500t13 10q-3 5-7 1t-7 2-7-1-5 .500z" fill="${RED}" stroke-width="1.500"/>` + shine(-7, -6));
  const mandonguilles = plate(B) + `<ellipse cx="60" cy="59" rx="36" ry="15" fill="#e2603a" stroke-width="1.500"/>` + each([[38, 54], [82, 54], [60, 60], [50, 37], [71, 37]], ball) + leaf(60, 25, -20);
  const cube = c => (x, y, r) => g(x, y, r, `<rect x="-8" y="-8" width="16" height="16" rx="4" fill="${c}"/><path d="M-4-3l7 6" stroke="#4a2010" stroke-width="1.800"/>`);
  const skewer = (x, y, r) => g(x, y, r, `<path d="M-50 0H50" stroke-width="4.500"/><path d="M-50 0H50" stroke="${STICK}" stroke-width="1.800"/>` + each([[-29, 0, 4], [-10, 0, -5], [9, 0, 3], [28, 0, -4]], cube('#b0602c')));
  const pinxo = plate(B) + skewer(60, 66, -7) + skewer(60, 49, -7) + skewer(60, 32, -7);
  const slice = (x, y) => g(x, y, 0, `<path d="M-15 0v6a15 10 0 0 0 30 0v-6" fill="#1f1210"/><ellipse rx="15" ry="10" fill="#4a2622"/><path d="M-7-3h2M2-5h2M7 1h2M-3 3h2M4 5h1M-9 2h1" stroke="${W}" stroke-width="2.600"/>`);
  const botifarra = plate(B) + each([[46, 37], [74, 37], [34, 54], [62, 53], [89, 53], [50, 68], [77, 67]], slice);
  const potato = (x, y) => g(x, y, 0, `<ellipse rx="11" ry="9" fill="#f0b445"/>` + shine(-6, -2));
  const cua = plate(B) + `<ellipse cx="60" cy="60" rx="38" ry="15" fill="#a9441f" stroke-width="1.500"/>` + potato(27, 51) + potato(93, 51)
    + `<path d="M34 55q-4-17 9-20 7-12 21-8 15-3 18 9 10 7 3 20-8 11-26 10-20 1-25-11z" fill="#7a3216"/><path d="M42 50q3-9 12-9M74 57q7-4 6-12" stroke="#c46a35"/><ellipse cx="61" cy="39" rx="13" ry="8.500" fill="#f2dfc0"/><ellipse cx="61" cy="39" rx="5.500" ry="3.500" fill="#b8613a" stroke-width="1.500"/>` + potato(37, 68) + potato(84, 68) + leaf(62, 62, 10);
  const pernil = `<ellipse cx="60" cy="56" rx="56" ry="31" fill="${W}"/>` + Array.from({ length: 12 }, (_, i) => {
      const t = i * Math.PI / 6; return g(60 + 35 * Math.cos(t), 56 + 18 * Math.sin(t), 0, `<ellipse rx="15" ry="9" fill="#cf3a2c"/><path d="M-8-1q8-5 16 0" stroke="#fbd9cb" stroke-width="2.400"/>`); }).join('')
    + each([[48, 52], [72, 52], [60, 62]], (x, y) => g(x, y, 0, `<ellipse rx="15" ry="9" fill="#b82c25"/><path d="M-8 0q8-5 16 0" stroke="#fbd9cb" stroke-width="2.400"/>`));
  const tripe = (x, y, r) => g(x, y, r, `<path d="M-12-3q4-7 12-5t12 4q2 7-5 9t-13 1q-8-2-6-9z" fill="#f4dcae"/><path d="M-6-2h.1M0-4h.1M6-2h.1M-4 3h.1M3 3h.1" stroke="#b98a4e" stroke-width="3"/>`);
  const chickpea = (x, y) => `<circle cx="${x}" cy="${y}" r="4.500" fill="#e9b34c" stroke-width="1.500"/>`;
  const callos = plate(B) + `<path d="M20 44h80q-3 27-24 30H44Q23 71 20 44z" fill="#8e4322"/><ellipse cx="60" cy="44" rx="40" ry="15" fill="#d9541f"/>` + tripe(41, 41, -8) + tripe(77, 40, 10) + tripe(58, 49, 4)
    + g(59, 36, 0, `<ellipse rx="9" ry="6" fill="#a82a1c"/><path d="M-4-1h1M2-2h1M0 2h1" stroke="#f6b9a0"/>`) + each([[31, 47], [79, 50], [91, 44], [43, 51]], chickpea) + `<path d="M10 47h10M100 47h10" stroke-width="6"/><path d="M31 58q3 8 9 10" stroke="#d98a5e"/><path d="M48 21q-5-5 0-9M66 21q-5-5 0-9" stroke-width="1.800"/>`;

  /* Peix: vaixella verda */
  const mussel = (x, y, r) => g(x, y, r, `<path d="M-19 2Q-15-15 3-15q17 1 17 14-6 13-22 11-13-2-17-8z" fill="#232a44"/><path d="M-13 1Q-9-10 3-10q12 1 12 9-5 8-16 7-9-1-12-5z" fill="#c9cfe6" stroke-width="1.500"/><path d="M-8 0q3-7 11-6 8 1 8 5-4 5-11 4-6 0-8-3z" fill="#f08a34" stroke-width="1.500"/><path d="M-3-1q4-2 8 0" stroke="#a5501a" stroke-width="1.500"/>`);
  const musclos = plate(G) + mussel(45, 37, -14) + mussel(77, 37, 12) + mussel(33, 57, 6) + mussel(88, 57, -10) + mussel(60, 62, 0) + lemon(60, 41, 8);
  const sardines = plate(G) + fish(58, 60, 8) + fish(62, 49, -4) + fish(57, 39, -14) + `<path d="M92 47a13 13 0 0 1-22 14z" fill="#f7d63f"/>`;
  const ring = (x, y, r) => g(x, y, r, `<path d="M-16 0a16 11 0 1 0 32 0a16 11 0 1 0-32 0zM-7 0a7 4 0 1 1 14 0a7 4 0 1 1-14 0z" fill="#eeb04a" fill-rule="evenodd"/><path d="M-12-3h1M-4-8h1M9-5h1M11 3h1M-9 5h1M3 8h1" stroke="#a5661a"/>`);
  const calamars = plate(G) + each([[36, 53, -8], [84, 55, 12], [60, 64, 0], [48, 38, 14], [74, 39, -12]], ring) + lemon(98, 66, -30);
  const squid = (x, y, r) => g(x, y, r, `<path d="M8-4q9-7 15-4M8 0h18M8 4q9 7 15 4" stroke-width="5"/><path d="M8-4q9-7 15-4M8 0h18M8 4q9 7 15 4" stroke="#e58a3a" stroke-width="2"/><path d="M-26 0q12-16 32-9 6 9 0 18-20 7-32-9z" fill="#eda14a"/><path d="M-14-3h1M-6 3h1M-3-4h1" stroke="#a55a1a"/>`);
  const xipirons = plate(G) + squid(47, 38, -12) + squid(82, 44, 16) + squid(43, 57, 6) + squid(73, 65, -8) + leaf(56, 50, -10);
  const anxova = plate(G) + `<path d="M24 56q36-14 72 0v9q-36 15-72 0z" fill="#e9b768"/><path d="M24 56q36 13 72 0" stroke-width="1.500"/><path d="M29 52q31-11 62 0-31 10-62 0z" fill="${RED}" stroke-width="1.500"/><path d="M25 45q14-14 30-4t38-3l4 7q-20 13-39 4-14-8-28 3z" fill="#8d6a63"/><path d="M33 43q12-6 22 1t33-1" stroke="#dcc3b5"/>` + pick(60, 42, 34) + g(60, 25, 0, olive(0, 0, 0));
  const tent = (x, y, r) => g(x, y, r, `<circle r="12" fill="#b23f5c"/><circle r="7" fill="#f6dcd8" stroke-width="1.500"/><path d="M-9.500-5h.1M-5-9.500h.1M5-9.500h.1M9.500-5h.1M-10 5h.1M10 5h.1" stroke="#f6dcd8" stroke-width="3"/>`);
  const pop = plate(G) + each([[33, 58], [60, 67], [87, 58], [47, 47], [74, 47]], (x, y) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="9" fill="#f6dc8c"/>`) + each([[35, 51, 0], [61, 60, 20], [86, 51, -10], [48, 38, 10], [73, 37, 0]], tent) + `<path d="M28 63h1M50 70h1M72 69h1M90 65h1M61 48h1M58 44h1" stroke="${RED}" stroke-width="3"/>`;
  const shrimp = (x, y, r) => g(x, y, r, `<path d="M-11 7q-6-17 9-19 15 1 13 15l-6-2q0-7-7-7-5 2-1 10z" fill="#f59b7c"/><path d="M-8-5l5 4M1-12v7M9-5l-6 3" stroke-width="1.500"/><path d="M11 3l5 5-8 1-3-8z" fill="${RED}"/>`);
  const gambes = plate(G) + `<path d="M22 48h76q-3 24-22 26H44Q25 72 22 48z" fill="#8e4322"/><ellipse cx="60" cy="48" rx="38" ry="12" fill="#d9822b"/>` + shrimp(39, 45, -10) + shrimp(82, 45, 14) + shrimp(60, 49, 0) + shrimp(60, 33, 20) + `<path d="M12 50h10M98 50h10" stroke-width="6"/>` + leaf(48, 32, -30) + `<path d="M33 60q3 7 9 9" stroke="#d98a5e"/>`;
  const goose = (x, y, r) => g(x, y, r, `<path d="M-6 24q-3-14-4-20h20q-1 6-4 20z" fill="#5a4a52"/><path d="M-6 9h12M-5 14h10M-4 19h8" stroke="#a08c94" stroke-width="1.500"/><path d="M-11 5Q-10-8-3-15q2 5 3 5t3-6q8 9 8 21-11 6-22 0z" fill="#f1e6da"/><path d="M0-9V6M-5-7l-1 12M5-8l1 13" stroke-width="1.500"/>`);
  const percebes = plate(G) + goose(34, 38, -28) + goose(86, 38, 28) + goose(49, 32, -10) + goose(71, 32, 10) + goose(42, 52, -18) + goose(79, 52, 18) + goose(60, 48, 0);

  /* Verdura: vaixella taronja */
  const olives = plate(O) + olive(38, 55, 10) + olive(61, 61, -12) + olive(83, 54, 24) + olive(49, 42, -20) + olive(72, 42, 8);
  const gaspatxo = plate(O) + `<path d="M24 32h72q-2 32-24 36H48Q26 64 24 32z" fill="${W}"/><ellipse cx="60" cy="32" rx="36" ry="11" fill="#e8582c"/><path d="M33 47q27 12 54 0" stroke="${O}" stroke-width="3" stroke-dasharray="1 7"/><g stroke-width="1.500"><path d="M48 29l7-3 5 4-7 3z" fill="#8cc152"/><path d="M62 33l7-3 5 4-7 3z" fill="#f7d63f"/><path d="M63 25l6-2 4 3-6 3z" fill="${W}"/></g>` + leaf(57, 24, -30);
  const brava = (x, y, r) => g(x, y, r, `<rect x="-11" y="-9" width="22" height="18" rx="4" fill="#f0b445"/><path d="M-11-3v-2q0-4 4-4H7q4 0 4 4v4q-3 5-6 0t-6 2-6-2-4 0z" fill="${RED}" stroke-width="1.500"/>`);
  const braves = plate(O) + each([[33, 55, -10], [87, 55, 12], [60, 65, 3], [46, 44, 14], [74, 44, -8], [60, 33, 4]], brava) + pick(46, 40, 26, -12) + pick(75, 40, 28, 12);
  const truita = plate(O) + `<path d="M18 46l62-19q18 8 21 25v15L18 60z" fill="#f3cf62"/><path d="M18 46l62-19q18 8 21 25z" fill="#e6a02f"/><path d="M34 45q12-7 22-7M60 34q9-3 14-2M70 45q9 0 16 2" stroke="#a8621a" stroke-width="3"/><g fill="#fbeeb2" stroke-width="1.400"><path d="M30 53l12 1v4l-12-1zM52 55l14 1v5l-14-1zM76 57l14 1v4l-14-1z"/></g>` + pick(62, 38, 30, 4);
  const pebrots = plate(O) + pepper(52, 62, 4) + pepper(68, 51, -10) + pepper(52, 42, 12);
  const russa = plate(O) + `<path d="M22 60q-3-13 10-15 2-13 15-13 13-13 27-1 13 0 14 13 13 4 10 16-38 17-76 0z" fill="#fbf3dc"/><path d="M37 47q6-5 12-1M66 40q8-3 12 3M53 60q8-4 14 0" stroke="#cdbf9b"/><g stroke-width="1.400"><rect x="40" y="52" width="7" height="6" fill="#ee8a2f"/><rect x="69" y="50" width="7" height="6" fill="#ee8a2f"/><rect x="55" y="38" width="7" height="6" fill="#ee8a2f"/><circle cx="33" cy="57" r="3" fill="#6ba83c"/><circle cx="60" cy="53" r="3" fill="#6ba83c"/><circle cx="82" cy="60" r="3" fill="#6ba83c"/><circle cx="48" cy="42" r="3" fill="#6ba83c"/></g><path d="M50 30q-6-10-4-20 8 5 10 17zM68 29q0-11 7-18 5 9 0 20z" fill="#e2a64c"/>`;
  const fry = (x, y, r) => g(x, y, r, `<rect x="-24" y="-5.500" width="48" height="11" rx="2.500" fill="#f0bb55"/><path d="M-24 3.500h48" stroke="#6b2f6e" stroke-width="3"/><rect x="-24" y="-5.500" width="48" height="11" rx="2.500"/>`);
  const alberginies = plate(O) + each([[45, 65, 6], [77, 64, -8], [60, 55, 0], [42, 49, -14], [78, 47, 14], [60, 39, -5]], fry) + `<path d="M34 41q8-8 15 0t14-2 14 1 10 3v8q-3 4-5 0t-6-4-8 5-7-3-9 2v10q-3 4-5 0V49q-7 3-13-8z" fill="#d9821b" stroke-width="1.600"/><path d="M42 41q5-2 9 2" stroke="#fbd98a"/>`;
  const formatges = plate(O) + `<path d="M22 50 58 28l8 22v12L22 62z" fill="#f3c64e"/><path d="M22 50h44"/><path d="M62 54l30-19 9 17v12l-39 3z" fill="#fbe7a8"/><path d="M62 54l39-2"/><g fill="#d79d28" stroke-width="1.400"><circle cx="35" cy="56" r="2.600"/><circle cx="50" cy="55" r="3.200"/><circle cx="78" cy="59" r="2.400"/></g>`;

  /* Cartes especials */
  const cremat = `<path d="M22 58Q8 40 22 24q2 9 8 10-2-18 14-28 0 12 8 16 2-14 14-20 0 14 10 20 4-5 4-12 16 12 10 28 6-2 7-9 15 18-1 32z" fill="#f08a24"/><path d="M34 56q-6-12 4-22 2 7 7 8 0-14 12-20 1 11 8 15 5-3 6-8 10 10 4 27z" fill="#f7d63f" stroke-width="1.500"/><ellipse cx="60" cy="68" rx="52" ry="19" fill="${W}"/><path d="M24 66q-2-14 13-14 5-13 20-9 14-7 21 6 17-2 17 14-6 11-35 11-30 0-36-8z" fill="#2a2320"/><path d="M36 60q4-5 9-3M57 51q6-4 11 0M74 60q5-4 10 0M50 68q7-4 13 0" stroke="#7d706a"/><path d="M42 67q5-4 9-1M70 68q4-3 8-1" stroke="${GREEN}" stroke-width="3"/>`;
  const wc = `<g stroke="${W}" stroke-width="2.600"><circle cx="34" cy="17" r="8.500" fill="#f7a72c"/><path d="M34 28q9 0 11 8l9 28H43v22M34 28q-9 0-11 8l-9 28h11v22M25 64h18M34 68v18"/><path d="M60 8v76" stroke-width="2" stroke-dasharray="1 7"/><circle cx="86" cy="17" r="8.500" fill="#7f93df"/><path d="M77 86V34M95 86V34M86 58v28M77 34q0-6 9-6t9 6M77 34q-9 1-9 9v17M95 34q9 1 9 9v17"/></g>`;
  const vi = svg(`<path d="M41 6h12v20q9 5 9 15v45H32V41q0-10 9-15z" fill="#2c1a33"/><path d="M32 47h30v24H32z" fill="#e9cfe0"/><g fill="#7d3f98" stroke-width="1.4"><circle cx="42" cy="55" r="3.6"/><circle cx="49" cy="55" r="3.6"/><circle cx="45.500" cy="61" r="3.600"/></g><path d="M71 40h24q3 23-12 24-15-1-12-24z" fill="#fffdf6"/><path d="M71 48h24.400q0 15-12.400 16-12-1-12-16z" fill="#6b1f3a"/><path d="M83 64v20M73 86h20"/>`);
  const pastis = svg(`<path d="M50 74h20l5 14H45z" fill="#fffdf6"/><ellipse cx="60" cy="70" rx="46" ry="9" fill="#fffdf6"/><path d="M27 46h66v18q-33 12-66 0z" fill="#8a4a26"/><path d="M27 42q33-10 66 0v9q-5 7-11 0-5 8-11 1-5 8-11 0-6 8-11 0-6 7-11-1-6 7-11 0z" fill="#fffdf6"/><path d="M42 26h36v14q-18 7-36 0z" fill="#8a4a26"/><path d="M42 23q18-6 36 0v8q-4 5-9 0-4 6-9 0-5 6-9 0-5 5-9 0z" fill="#fffdf6"/><path d="M58 9h4v12h-4z" fill="#f7d63f"/><path d="M60 1q5 5 0 8-5-3 0-8z" fill="#ee6b2d"/><g fill="#d8402b" stroke-width="1.500"><circle cx="37" cy="41" r="3.500"/><circle cx="60" cy="39" r="3.500"/><circle cx="83" cy="41" r="3.500"/></g>`);
  const cafe = svg(`<ellipse cx="56" cy="74" rx="50" ry="14" fill="#fffdf6"/><ellipse cx="56" cy="73" rx="42" ry="10" stroke="#d99a2e" stroke-width="4" stroke-dasharray="1 8"/><path d="M86 40q22-6 20 9-2 14-26 13" stroke-width="6"/><path d="M86 40q22-6 20 9-2 14-26 13" stroke="#fffdf6" stroke-width="2.400"/><path d="M22 36h68q0 36-34 38-34-2-34-38z" fill="#fffdf6"/><ellipse cx="56" cy="36" rx="34" ry="9" fill="#fffdf6"/><ellipse cx="56" cy="37" rx="28" ry="6" fill="#4a2614"/><path d="M32 54q8 10 16 2t16 2 16-5" stroke="#d99a2e" stroke-width="3"/><path d="M45 22q-5-6 0-10t0-9M62 22q-5-6 0-10t0-9" stroke-width="1.800"/>`);

  // Totes les cartes conegudes del joc, cadascuna amb el color de la seva carta.
  const dishes = [
    ...Object.entries({ xorico, croquetes, mandonguilles, pinxo, botifarra, callos, cua, pernil }).map(([name, d]) => ({ name, color: 'naranja', art: svg(d) })),
    ...Object.entries({ musclos, sardines, calamars, xipirons, anxova, pop, gambes, percebes }).map(([name, d]) => ({ name, color: 'azul', art: svg(d) })),
    ...Object.entries({ olives, gaspatxo, braves, truita, pebrots, russa, alberginies, formatges }).map(([name, d]) => ({ name, color: 'verde', art: svg(d) })),
    { name: 'vi', color: 'turquesa', art: vi }, { name: 'pastis', color: 'rosa', art: pastis }, { name: 'cafe', color: 'blanca', art: cafe },
    { name: 'cremat', color: 'quemado', art: svg(cremat) }, { name: 'wc', color: 'negra', art: svg(wc) },
  ];

  const bill = svg(`<path d="M20 8q34-8 68 0l-2 52q-1 22 14 22-14 6-26 2-14-5-34-1-19 3-24-7-3-7 6-10z" fill="#fffdf6"/><path d="M34 20h38M34 30h28M34 40h38M34 50h22M78 20h1M78 30h1M78 40h1" /><path d="M40 83q-13 1-14-8 0-6 7-6h52" stroke-width="1.600"/>`);
  const star = on => `<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l2.900 6.200 6.800.8-5 4.700 1.300 6.700L12 17.600l-6 3.300 1.300-6.700-5-4.700 6.800-.8z" fill="${on ? '#f6d255' : 'none'}" stroke="${K}" stroke-width="2" stroke-linejoin="round"/></svg>`;
  return { dishes, bill, star };
})();
