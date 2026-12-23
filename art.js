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

  const dishes = [
    ['naranja', svg(plate('#4a68b8') + croq(43, 53, -14) + croq(76, 55, 12) + croq(59, 40, 4))],
    ['azul', svg(plate('#5c9440') + fish(58, 60, 8) + fish(62, 49, -4) + fish(57, 39, -14) + `<path d="M92 47a13 13 0 0 1-22 14z" fill="#f7d63f"/>`)],
    ['verde', svg(plate('#e08a2c') + olive(38, 55, 10) + olive(61, 61, -12) + olive(83, 54, 24) + olive(49, 42, -20) + olive(72, 42, 8))],
    ['turquesa', svg(`<path d="M41 6h12v20q9 5 9 15v45H32V41q0-10 9-15z" fill="#2c1a33"/><path d="M32 47h30v24H32z" fill="#e9cfe0"/><g fill="#7d3f98" stroke-width="1.4"><circle cx="42" cy="55" r="3.6"/><circle cx="49" cy="55" r="3.6"/><circle cx="45.500" cy="61" r="3.600"/></g><path d="M71 40h24q3 23-12 24-15-1-12-24z" fill="#fffdf6"/><path d="M71 48h24.400q0 15-12.400 16-12-1-12-16z" fill="#6b1f3a"/><path d="M83 64v20M73 86h20"/>`)],
    ['rosa', svg(`<path d="M50 74h20l5 14H45z" fill="#fffdf6"/><ellipse cx="60" cy="70" rx="46" ry="9" fill="#fffdf6"/><path d="M27 46h66v18q-33 12-66 0z" fill="#8a4a26"/><path d="M27 42q33-10 66 0v9q-5 7-11 0-5 8-11 1-5 8-11 0-6 8-11 0-6 7-11-1-6 7-11 0z" fill="#fffdf6"/><path d="M42 26h36v14q-18 7-36 0z" fill="#8a4a26"/><path d="M42 23q18-6 36 0v8q-4 5-9 0-4 6-9 0-5 6-9 0-5 5-9 0z" fill="#fffdf6"/><path d="M58 9h4v12h-4z" fill="#f7d63f"/><path d="M60 1q5 5 0 8-5-3 0-8z" fill="#ee6b2d"/><g fill="#d8402b" stroke-width="1.500"><circle cx="37" cy="41" r="3.500"/><circle cx="60" cy="39" r="3.500"/><circle cx="83" cy="41" r="3.500"/></g>`)],
    ['blanca', svg(`<ellipse cx="56" cy="74" rx="50" ry="14" fill="#fffdf6"/><ellipse cx="56" cy="73" rx="42" ry="10" stroke="#d99a2e" stroke-width="4" stroke-dasharray="1 8"/><path d="M86 40q22-6 20 9-2 14-26 13" stroke-width="6"/><path d="M86 40q22-6 20 9-2 14-26 13" stroke="#fffdf6" stroke-width="2.400"/><path d="M22 36h68q0 36-34 38-34-2-34-38z" fill="#fffdf6"/><ellipse cx="56" cy="36" rx="34" ry="9" fill="#fffdf6"/><ellipse cx="56" cy="37" rx="28" ry="6" fill="#4a2614"/><path d="M32 54q8 10 16 2t16 2 16-5" stroke="#d99a2e" stroke-width="3"/><path d="M45 22q-5-6 0-10t0-9M62 22q-5-6 0-10t0-9" stroke-width="1.800"/>`)],
    ['roja', svg(plate('#4a68b8') + pepper(52, 62, 4) + pepper(68, 51, -10) + pepper(52, 42, 12))],
    ['amarilla', svg(plate('#5c9440') + `<path d="M22 50 58 28l8 22v12L22 62z" fill="#f3c64e"/><path d="M22 50h44"/><path d="M62 54l30-19 9 17v12l-39 3z" fill="#fbe7a8"/><path d="M62 54l39-2"/><g fill="#d79d28" stroke-width="1.400"><circle cx="35" cy="56" r="2.600"/><circle cx="50" cy="55" r="3.200"/><circle cx="78" cy="59" r="2.400"/></g>`)],
  ].map(([color, art]) => ({ color, art }));

  const bill = svg(`<path d="M20 8q34-8 68 0l-2 52q-1 22 14 22-14 6-26 2-14-5-34-1-19 3-24-7-3-7 6-10z" fill="#fffdf6"/><path d="M34 20h38M34 30h28M34 40h38M34 50h22M78 20h1M78 30h1M78 40h1" /><path d="M40 83q-13 1-14-8 0-6 7-6h52" stroke-width="1.600"/>`);
  const star = on => `<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l2.900 6.200 6.800.8-5 4.700 1.300 6.700L12 17.600l-6 3.300 1.300-6.700-5-4.700 6.800-.8z" fill="${on ? '#f6d255' : 'none'}" stroke="${K}" stroke-width="2" stroke-linejoin="round"/></svg>`;
  return { dishes, bill, star };
})();
