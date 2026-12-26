/* Our own simple drawings for the machines that have no emoji. */
(function (root) {
  const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f3640"/><circle cx="${x}" cy="${y}" r="${r / 2.4}" fill="#dfe6e9"/>`;
  const svg = body => `<svg viewBox="0 0 120 100" aria-hidden="true">${body}</svg>`;
  const drawings = {
    digger: svg(`<rect x="8" y="72" width="66" height="20" rx="10" fill="#2f3640"/>${wheel(20, 82, 7)}${wheel(41, 82, 7)}${wheel(62, 82, 7)}
      <rect x="12" y="46" width="52" height="28" rx="6" fill="#f9b208"/><rect x="18" y="22" width="30" height="28" rx="4" fill="#f9b208"/><rect x="23" y="27" width="20" height="18" fill="#9fe3ff"/>
      <path d="M56 52 L86 18 L104 56" fill="none" stroke="#f9b208" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M94 54 h22 l-6 22 q-16 2 -16 -10z" fill="#57606f"/>`),
    dumptruck: svg(`<path d="M6 30 H70 L62 68 H16z" fill="#f9b208"/><path d="M14 30 q10 -18 24 -6 q14 -16 28 6z" fill="#8d5a3b"/>
      <rect x="76" y="40" width="36" height="36" rx="6" fill="#e8542f"/><rect x="84" y="46" width="20" height="14" fill="#9fe3ff"/><rect x="10" y="68" width="102" height="10" fill="#57606f"/>
      ${wheel(30, 82, 13)}${wheel(58, 82, 13)}${wheel(96, 82, 13)}`),
    mixer: svg(`<g transform="rotate(-14 44 44)"><ellipse cx="44" cy="44" rx="36" ry="25" fill="#2e86de"/><path d="M30 22 q14 22 0 44 M54 20 q14 24 0 48" stroke="#fff" stroke-width="6" fill="none"/></g>
      <rect x="78" y="40" width="34" height="36" rx="6" fill="#e8542f"/><rect x="86" y="46" width="18" height="14" fill="#9fe3ff"/><rect x="10" y="68" width="102" height="10" fill="#57606f"/>
      ${wheel(30, 82, 13)}${wheel(58, 82, 13)}${wheel(96, 82, 13)}`)
  };
  const render = art => art.startsWith('svg:') ? drawings[art.slice(4)] : `<span class="emoji">${art}</span>`;
  if (typeof module !== 'undefined') module.exports = { drawings, render };
  else root.LE = Object.assign(root.LE || {}, { art: { drawings, render } });
})(typeof window !== 'undefined' ? window : globalThis);
