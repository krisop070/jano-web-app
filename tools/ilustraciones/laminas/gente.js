// arcos muy pálidos
const a1 = new Path2D(); a1.moveTo(160, 900); a1.bezierCurveTo(160, 640, 330, 540, 460, 540); a1.bezierCurveTo(630, 540, 760, 690, 760, 900); aguada(a1, GRIS, .07, [160, 540, 600, 360]);
const a2 = new Path2D(); a2.arc(560, 340, 230, 0, 7); aguada(a2, GRIS, .06, [330, 110, 460, 460]);
// dos ramas que se cruzan abajo
for (const lado of [-1, 1]) {
  const t = bez([450 + lado * -150, 800], [450 + lado * 40, 790], [450 + lado * 260, 700], [450 + lado * 335, 450], 60);
  linea(t, HONDO, .55, 3.5, .5); linea(t, LUZ, .7, 1.4, .5);
  for (const [k, giro, L, c] of [[22, 1.25, 112, SALVIA], [33, -.15, 105, SALVIA], [42, 1.05, 110, lado > 0 ? ARENA : SALVIA], [50, -.35, 96, SALVIA], [59, .12, 88, SALVIA]]) {
    const [x, y] = t[k]; hoja(x, y, lado * giro, L, L * .27, c, c === ARENA ? .5 : .55);
  }
}
// globo de conversación: aguada, doble trazo de lápiz
function globo(cx, cy, rx, ry, cola, color, alfa) {
  const [dir] = cola; const a0 = dir < 0 ? Math.PI * .78 : Math.PI * .22;
  const ini = a0 + (dir < 0 ? .13 : .13), fin = a0 - .13 + Math.PI * 2;
  const arco = elip(cx, cy, rx, ry, ini, fin, 110);
  const punta = [cx + dir * rx * .98, cy + ry * 1.36];
  const p = camino([...arco, punta]);
  aguada(p, color, alfa, [cx - rx, cy - ry, rx * 2, ry * 2.4], [[0, color, .3], [.35, "255,255,255", .5], [1, color, .3]]);
  g.save(); g.clip(p);
  for (let i = 0; i < 220; i++) { const x = cx + rx * (r() * 1.9 - .95), y = cy + ry * (r() * .9); linea([[x, y], [x - 3, y + 12 + r() * 20]], color === ARENA ? "160,136,112" : HONDO, .05 + r() * .08, .8, 1.5); }
  g.restore();
  const t = color === ARENA ? "158,134,110" : HONDO;
  linea([...arco, punta, arco[0]], t, .55, 1.5, .9); linea(elip(cx, cy, rx - 10, ry - 9, ini + .2, ini + 4.2, 80), t, .22, 1, 1);
}
globo(375, 330, 175, 135, [-1], LUZ, .7);
globo(535, 450, 160, 122, [1], ARENA, .55);
// puntos de la charla
for (const x of [305, 370, 435]) { const p = new Path2D(); p.arc(x, 305, 14, 0, 7); aguada(p, HONDO, .55, [x - 14, 291, 28, 28]); }
for (const y of [440, 480]) linea(bez([455, y], [495, y - 10], [570, y + 10], [615, y - 4]), "150,128,108", .5, 3, .8);
for (let i = 0; i < 70; i++) { g.fillStyle = rgba(r() < .6 ? SALVIA : ARENA, .18 + r() * .22); g.beginPath(); g.arc(120 + r() * 660, 130 + r() * 640, .8 + r() * 1.8, 0, 7); g.fill(); }
