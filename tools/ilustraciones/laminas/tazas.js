// "Convivir con otros": dos tazas que se encuentran. Acento terracota.
const TERRA = "184,112,90", TERRA_H = "138,80,64";
const a1 = new Path2D(); a1.moveTo(140, 900); a1.bezierCurveTo(140, 640, 330, 545, 460, 545); a1.bezierCurveTo(640, 545, 780, 690, 780, 900); aguada(a1, "222,200,192", .06, [140, 545, 640, 355]);
const a2 = new Path2D(); a2.arc(450, 340, 230, 0, 7); aguada(a2, "222,200,192", .06, [220, 110, 460, 460]);
function taza(x, y, escala, color, oscuro, lado) {
  g.save(); g.translate(x, y); g.scale(escala, escala);
  const plato = camino(elip(0, 232, 205, 44)); aguada(plato, color, .38, [-205, 188, 410, 88], [[0, color, .35], [.4, "255,255,255", .4], [1, oscuro, .3]]);
  linea(elip(0, 232, 205, 44), oscuro, .5, 1.4); linea(elip(0, 228, 182, 36), oscuro, .22, 1.2);
  for (const [d, c, al, w] of [[0, color, .65, 26], [-7, "255,255,255", .55, 6], [12, oscuro, .5, 1.3], [-13, oscuro, .5, 1.3]]) linea(bez([lado * 128, 45 - d * .6], [lado * (228 + d), 12 - d], [lado * (228 + d), 145 + d], [lado * 104, 168 + d * .6], 60), c, al, w, .8);
  const iz = bez([-145, 0], [-138, 130], [-88, 224], [0, 224]), de = bez([0, 224], [88, 224], [138, 130], [145, 0]);
  const cuerpo = camino([...iz, ...de, ...elip(0, 0, 145, 36, 0, Math.PI)]);
  aguada(cuerpo, color, .62, [-145, 0, 290, 224], [[0, oscuro, .35], [.25, "255,248,242", .6], [.55, color, .05], [1, oscuro, .45]]);
  g.save(); g.clip(cuerpo); for (let i = 0; i < 300; i++) { const px = r() < .65 ? 45 + r() * 100 : -145 + r() * 55, py = 20 + r() * 190; linea([[px, py], [px - px * .05, py + 12 + r() * 22]], oscuro, .07 + r() * .1, .8, 1.5); } g.restore();
  linea(iz, oscuro, .55, 1.4); linea(de, oscuro, .55, 1.4);
  const boca = camino(elip(0, 0, 145, 36)); aguada(boca, "244,232,224", .95, [-145, -36, 290, 72], [[0, color, .3], [.5, "255,255,255", .3], [1, color, .3]]);
  const cafe = camino(elip(0, 5, 126, 27)); aguada(cafe, "140,108,90", .75, [-126, -22, 252, 54], [[0, "100,72,58", .4], [.45, ARENA, .35], [1, "100,72,58", .35]]);
  for (const [rx, ry, yy, al] of [[145, 36, 0, .65], [126, 27, 5, .45]]) linea(elip(0, yy, rx, ry), oscuro, al, 1.2, .8);
  g.restore();
}
taza(305, 470, .92, TERRA, TERRA_H, -1);
taza(595, 520, .86, "178,152,128", "128,104,84", 1);
// el vapor de las dos se junta
for (const p of [bez([310, 415], [250, 330], [420, 300], [440, 170], 70), bez([590, 470], [660, 370], [470, 300], [455, 170], 70), bez([355, 415], [330, 350], [400, 320], [390, 250], 60)])
  for (const [w, al] of [[16, .06], [7, .1], [1.5, .34]]) linea(p, TERRA, al, w, .8);
for (let i = 0; i < 80; i++) { g.fillStyle = rgba(r() < .6 ? TERRA : ARENA, .15 + r() * .22); g.beginPath(); g.arc(130 + r() * 640, 140 + r() * 640, .8 + r() * 1.8, 0, 7); g.fill(); }
