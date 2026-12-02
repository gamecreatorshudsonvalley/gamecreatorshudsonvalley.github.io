/*
 * Scratch figure kit for the hero art explorations in this folder.
 * Flat bust figures with navy outlines, in the GGJ 2027 page palette.
 */
const INK = "#171938", P = "#5b35d5", Y = "#ffcc00", C = "#f26d35", K = "#e8409a", R = "#156b91", G = "#2fae6a";
const BROWN = "#8a5a3c", GREY = "#9aa0b4", SOFT = "#e8e2d2", CREAM = "#fff4cc";

const HAIR = {
  cap:   c => ({ behind: "", front: `<path d="M-20 1 C-23 -27 23 -27 20 1 C13 -10 -7 -12 -20 1 Z" fill="${c}"/>` }),
  side:  c => ({ behind: "", front: `<path d="M-20 3 C-25 -27 23 -29 21 -2 C12 -8 2 -16 -6 -10 C-11 -6 -16 -1 -20 3 Z" fill="${c}"/>` }),
  buzz:  c => ({ behind: "", front: `<path d="M-19 -4 C-16 -23 16 -23 19 -4 C10 -12 -10 -12 -19 -4 Z" fill="${c}"/>` }),
  pony:  c => ({ behind: `<ellipse cx="23" cy="6" rx="8" ry="15" fill="${c}"/>`, front: `<path d="M-20 1 C-23 -27 23 -27 20 1 C13 -10 -7 -12 -20 1 Z" fill="${c}"/>` }),
  bun:   c => ({ behind: `<circle cy="-23" r="10" fill="${c}"/>`, front: `<path d="M-20 1 C-23 -27 23 -27 20 1 C13 -10 -7 -12 -20 1 Z" fill="${c}"/>` }),
  long:  c => ({ behind: `<path d="M-23 2 C-27 -28 27 -28 23 2 L25 30 H-25 Z" fill="${c}"/>`, front: `<path d="M-20 0 C-22 -26 22 -26 20 0 C8 -14 -8 -14 -20 0 Z" fill="${c}"/>` }),
  curly: c => ({ behind: "", front: [[-17, -6], [-10, -16], [1, -20], [12, -16], [18, -6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`).join("") })
};

function face(look) {
  return `<g stroke="none" fill="${INK}"><circle cx="${-6 + look}" cy="3" r="2.2"/><circle cx="${6 + look}" cy="3" r="2.2"/></g>` +
    `<path d="M${-5 + look} 10 q5 4 10 0" fill="none" stroke-width="2" stroke-linecap="round"/>`;
}
function glasses(look) {
  return `<g fill="none" stroke-width="2"><circle cx="${-7 + look}" cy="3" r="6"/><circle cx="${7 + look}" cy="3" r="6"/></g>`;
}
// Outlined arm from shoulder (x1,y1) to hand (x2,y2), in the figure's local space.
function arm(x1, y1, x2, y2, color, cls = "", style = "") {
  return `<g class="${cls}" style="transform-origin:${x1}px ${y1}px;${style}">` +
    `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="20" stroke-linecap="round" fill="none"/>` +
    `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${color}" stroke-width="14" stroke-linecap="round" fill="none"/>` +
    `<circle cx="${x2}" cy="${y2}" r="8" fill="#fff"/></g>`;
}
// Bust figure: head centered at (x,y), torso runs down ~112 units (scaled by s).
function person(o) {
  const look = o.look || 0, h = HAIR[o.style || "cap"](o.hair);
  let g = `<g transform="translate(${o.x} ${o.y}) scale(${o.s || 1})" stroke="${INK}" stroke-width="3" stroke-linejoin="round"${o.cls ? ` class="${o.cls}"` : ""}>`;
  g += (o.armsBehind || []).map(a => arm(...a)).join("");
  g += `<path d="M-38 112 C-38 54 -24 28 0 26 C24 28 38 54 38 112 Z" fill="${o.shirt}"/>`;
  if (o.back) g += `<circle r="21" fill="${o.hair}"/>`;
  else g += h.behind + `<circle r="20" fill="#fff"/>` + h.front + face(look) + (o.glasses ? glasses(look) : "");
  g += o.extra || "";
  g += (o.arms || []).map(a => arm(...a)).join("");
  return g + "</g>";
}
// Icons centered at 0,0, about 22 units across.
const ICON = {
  code:  c => `<path d="M-5 -7 L-11 0 L-5 7 M5 -7 L11 0 L5 7" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  art:   c => `<path d="M0 -10 C10 -10 12 -2 9 2 C7 5 3 3 2 6 C1 10 -2 11 -5 10 C-10 8 -11 2 -10 -2 C-8 -8 -4 -10 0 -10 Z" fill="${c}" stroke="${INK}" stroke-width="2"/><circle cx="-4" cy="-4" r="2" fill="#fff" stroke="none"/><circle cx="3" cy="-5" r="2" fill="#fff" stroke="none"/>`,
  music: c => `<path d="M-1 6 V-9 L9 -11 V4" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="-5" cy="6" r="4.5" fill="${c}" stroke="${INK}" stroke-width="2"/><circle cx="5" cy="4" r="4.5" fill="${c}" stroke="${INK}" stroke-width="2"/>`,
  write: c => `<path d="M-9 9 L-7 2 L5 -10 L10 -5 L-2 7 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M-9 9 L-7 2 L-2 7 Z" fill="#fff" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
  bulb:  () => `<circle cy="-3" r="7.5" fill="${Y}" stroke="${INK}" stroke-width="2"/><rect x="-4" y="4.5" width="8" height="5" rx="1.5" fill="${SOFT}" stroke="${INK}" stroke-width="2"/>`,
  star:  (c = Y) => `<path d="M0 -10 L3 -3 L10 -3 L4.5 1.5 L6.5 9 L0 4.5 L-6.5 9 L-4.5 1.5 L-10 -3 L-3 -3 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
  heart: (c = K) => `<path d="M0 8 C-12 0 -10 -9 -4 -9 C-2 -9 -1 -8 0 -6 C1 -8 2 -9 4 -9 C10 -9 12 0 0 8 Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
};
const bubble = (x, y, r, inner, cls = "", style = "") =>
  `<g class="pop ${cls}" style="${style}"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="3"/><g transform="translate(${x} ${y})">${inner}</g></g>`;
const svg = (body, vb = "0 0 320 240") => `<svg viewBox="${vb}" aria-hidden="true" focusable="false">${body}</svg>`;

/* G5 Team table (chosen for Global Game Jam). Needs the .g5 CSS. */
function g5Scene() {
  const team = [
    { x: 48,  skill: "code",  shirt: P, hair: INK,   style: "cap",   look: 3 },
    { x: 124, skill: "art",   shirt: C, hair: K,     style: "long",  look: 2 },
    { x: 200, skill: "music", shirt: Y, hair: BROWN, style: "curly", look: -2 },
    { x: 276, skill: "write", shirt: K, hair: GREY,  style: "buzz",  look: -3, glasses: true }
  ];
  const headphones = `<path d="M-24 6 C-27 -36 27 -36 24 6" fill="none" stroke="${C}" stroke-width="5"/><rect x="-29" y="-4" width="10" height="17" rx="4" fill="${C}"/><rect x="19" y="-4" width="10" height="17" rx="4" fill="${C}"/>`;
  const link = (t, i) => {
    const d = t.x < 100 ? `M${t.x} 91 Q${t.x} 58 100 58` : t.x > 220 ? `M${t.x} 91 Q${t.x} 58 220 58` : `M${t.x} 91 V86`;
    return `<path class="link" style="--d:${i * .7}s" d="${d}" fill="none" stroke="${t.shirt === Y ? "#e0a800" : t.shirt}" stroke-width="3" stroke-linecap="round"/>`;
  };
  return svg(`<g class="g5">
  <rect x="100" y="10" width="120" height="76" rx="10" fill="#fff" stroke="${INK}" stroke-width="3"/>
  <path d="M100 20 a10 10 0 0 1 10 -10 H210 a10 10 0 0 1 10 10 V24 H100 Z" fill="${INK}"/>
  <g stroke="${INK}" stroke-width="2.5" stroke-linejoin="round">
    <rect class="pop on" style="--d:0s" x="110" y="68" width="62" height="9" rx="3" fill="${P}"/>
    <g class="pop on" style="--d:.7s"><rect x="128" y="46" width="13" height="20" rx="4" fill="${C}"/><circle cx="134.5" cy="40" r="6" fill="${C}"/></g>
    <g class="pop on" style="--d:1.4s"><g transform="translate(194 46) scale(.9)">${ICON.music(Y)}</g></g>
    <g class="pop on" style="--d:2.1s"><rect x="176" y="62" width="34" height="16" rx="5" fill="${K}"/><text x="193" y="75" text-anchor="middle" font-size="12" fill="#fff" stroke="none">!</text></g>
  </g>
  ${team.map(link).join("")}
  ${person({ ...team[0], y: 150, s: .6 })}
  ${person({ ...team[1], y: 150, s: .6, arms: [[22, 44, 40, 74, C]] })}
  ${person({ ...team[2], y: 150, s: .6, extra: headphones })}
  ${person({ ...team[3], y: 150, s: .6, arms: [[-22, 44, -38, 74, K]] })}
  ${team.map((t, i) => bubble(t.x, 106, 15, ICON[t.skill](t.shirt), "on", `--d:${i * .7}s`)).join("")}
  <rect x="26" y="170" width="44" height="28" rx="4" fill="${SOFT}" stroke="${INK}" stroke-width="3"/>
  <path d="M42 184 l-4 0 M54 184 l4 0" stroke="${P}" stroke-width="3" stroke-linecap="round"/>
  <path d="M148 194 l8 -16" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
  <rect x="178" y="188" width="46" height="10" rx="2" fill="#fff" stroke="${INK}" stroke-width="2.5"/>
  <path d="M187 188 v6 M196 188 v6 M205 188 v6 M214 188 v6" stroke="${INK}" stroke-width="2"/>
  <rect x="-10" y="196" width="340" height="60" fill="${CREAM}" stroke="${INK}" stroke-width="3"/>
  <rect x="118" y="196" width="48" height="6" rx="2" fill="${INK}"/>
  <rect x="250" y="196" width="34" height="8" rx="2" fill="#fff" stroke="${INK}" stroke-width="2.5"/>
</g>`);
}
