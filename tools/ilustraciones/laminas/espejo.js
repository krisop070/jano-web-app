// "Conocerte mejor": espejo de mano con una ramita. Acento petróleo.
const PETROL = "62,118,134", PETROL_H = "40,86,100";
const a1 = new Path2D(); a1.moveTo(170, 900); a1.bezierCurveTo(170, 650, 330, 560, 460, 560); a1.bezierCurveTo(620, 560, 740, 690, 740, 900); aguada(a1, "176,194,198", .06, [170, 560, 570, 340]);
const a2 = new Path2D(); a2.arc(570, 330, 225, 0, 7); aguada(a2, "176,194,198", .06, [345, 105, 450, 450]);
function hoja(x, y, ang, L, An, color = SALVIA, alfa = .55) {
  g.save(); g.translate(x, y); g.rotate(ang);
  const izq = bez([0, 0], [-An * 1.25, -L * .28], [-An * .7, -L * .72], [0, -L]), der = bez([0, -L], [An * .75, -L * .7], [An * 1.2, -L * .25], [0, 0]);
  const p = camino([...izq, ...der]);
  aguada(p, color, alfa, [-An, -L, An * 2, L], [[0, HONDO, color === ARENA ? 0 : .22], [.5, "255,255,255", .12], [1, color, .05]]);
  linea(izq, HONDO, .4, 1.1); linea(der, HONDO, .4, 1.1);
  linea(bez([0, 4], [3, -L * .3], [-3, -L * .6], [0, -L * .94]), "246,247,242", .9, 2.2, .4);
  for (let k = 1; k < 7; k++) for (const l of [-1, 1]) linea(bez([0, -L * k / 8], [l * An * .3, -L * k / 8 - L * .04], [l * An * .55, -L * k / 8 - L * .08], [l * An * .72, -L * k / 8 - L * .14], 12), "244,246,240", .6, 1, .4);
  g.restore();
}
const tallo = bez([250, 800], [210, 650], [230, 450], [290, 300]); linea(tallo, HONDO, .55, 4, .6);
hoja(232, 640, -1.0, 160, 40); hoja(228, 540, .55, 140, 35, ARENA, .5); hoja(235, 470, -.75, 145, 36); hoja(260, 370, .4, 125, 30); hoja(290, 305, -.15, 110, 27);
g.save(); g.translate(485, 420); g.rotate(.22);
const mango = camino([...bez([-28, 195], [-18, 280], [-48, 330], [-34, 375]), ...elip(0, 375, 34, 30, Math.PI, 0), ...bez([34, 375], [48, 330], [18, 280], [28, 195])]);
aguada(mango, PETROL, .65, [-48, 195, 96, 215], [[0, PETROL_H, .35], [.35, "255,255,255", .4], [1, PETROL_H, .45]]);
linea(bez([-28, 195], [-18, 280], [-48, 330], [-34, 375]), PETROL_H, .6, 1.4); linea(bez([28, 195], [18, 280], [48, 330], [34, 375]), PETROL_H, .6, 1.4); linea(elip(0, 375, 34, 30, 0, Math.PI), PETROL_H, .6, 1.4);
const marco = camino(elip(0, 0, 182, 208)); aguada(marco, PETROL, .6, [-182, -208, 364, 416], [[0, PETROL_H, .3], [.3, "255,255,255", .35], [1, PETROL_H, .4]]);
const vidrio = camino(elip(0, 0, 148, 174)); g.save(); g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; g.fill(vidrio); g.restore();
aguada(vidrio, "206,224,226", .75, [-148, -174, 296, 348], [[0, "255,255,255", .6], [.5, "206,224,226", .15], [1, PETROL, .25]]);
for (const [rx, ry, a] of [[182, 208, .65], [170, 196, .3], [148, 174, .55]]) linea(elip(0, 0, rx, ry), PETROL_H, a, 1.4, .8);
for (let i = 0; i < 28; i++) { const t = i / 28 * Math.PI * 2; const p = new Path2D(); p.arc(Math.cos(t) * 165, Math.sin(t) * 191, 5, 0, 7); aguada(p, ARENA, .8, [Math.cos(t) * 165 - 5, Math.sin(t) * 191 - 5, 10, 10]); }
linea(elip(0, 0, 112, 136, Math.PI * 1.05, Math.PI * 1.42), "255,255,255", .95, 11, .6); linea(elip(0, 0, 92, 114, Math.PI * 1.1, Math.PI * 1.3), "255,255,255", .8, 5, .6);
g.restore();
for (let i = 0; i < 80; i++) { g.fillStyle = rgba(r() < .6 ? PETROL : ARENA, .15 + r() * .22); g.beginPath(); g.arc(140 + r() * 620, 120 + r() * 640, .8 + r() * 1.8, 0, 7); g.fill(); }
