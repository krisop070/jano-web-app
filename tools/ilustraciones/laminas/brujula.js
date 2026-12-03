// "Vivir con sentido": brújula entre hojas. Acento verde.
const VERDE = "92,140,108", VERDE_H = "58,100,74";
const a1 = new Path2D(); a1.moveTo(150, 900); a1.bezierCurveTo(150, 640, 330, 545, 460, 545); a1.bezierCurveTo(640, 545, 770, 690, 770, 900); aguada(a1, "188,204,194", .06, [150, 545, 620, 355]);
const a2 = new Path2D(); a2.arc(540, 330, 230, 0, 7); aguada(a2, "188,204,194", .06, [310, 100, 460, 460]);
function hoja(x, y, ang, L, An, color = VERDE, alfa = .5) {
  g.save(); g.translate(x, y); g.rotate(ang);
  const izq = bez([0, 0], [-An * 1.25, -L * .28], [-An * .7, -L * .72], [0, -L]), der = bez([0, -L], [An * .75, -L * .7], [An * 1.2, -L * .25], [0, 0]);
  const p = camino([...izq, ...der]);
  aguada(p, color, alfa, [-An, -L, An * 2, L], [[0, VERDE_H, color === ARENA ? 0 : .22], [.5, "255,255,255", .15], [1, color, .05]]);
  linea(izq, VERDE_H, .4, 1.1); linea(der, VERDE_H, .4, 1.1);
  linea(bez([0, 4], [3, -L * .3], [-3, -L * .6], [0, -L * .94]), "246,247,242", .9, 2.2, .4);
  for (let k = 1; k < 7; k++) for (const l of [-1, 1]) linea(bez([0, -L * k / 8], [l * An * .3, -L * k / 8 - L * .04], [l * An * .55, -L * k / 8 - L * .08], [l * An * .72, -L * k / 8 - L * .14], 12), "244,246,240", .6, 1, .4);
  g.restore();
}
for (const lado of [-1, 1]) {
  const t = bez([450 + lado * -40, 790], [450 + lado * 140, 780], [450 + lado * 300, 650], [450 + lado * 315, 390], 60); linea(t, VERDE_H, .55, 3.5, .5);
  for (const [k, giro, L, c] of [[20, 1.2, 125, VERDE], [31, -.05, 115, VERDE], [41, 1.0, 120, lado > 0 ? ARENA : VERDE], [50, -.25, 105, VERDE], [59, .15, 95, VERDE]]) { const [x, y] = t[k]; hoja(x, y, lado * giro, L, L * .27, c, c === ARENA ? .55 : .5); }
}
// anilla y caja
linea(elip(450, 185, 34, 36), "176,142,100", .8, 13, .5); linea(elip(450, 185, 40, 42), "128,100,70", .5, 1.3); linea(elip(450, 185, 27, 29), "128,100,70", .5, 1.3);
const caja = camino(elip(450, 430, 212, 212)); aguada(caja, ARENA, .9, [238, 218, 424, 424], [[0, "140,110,76", .45], [.3, "255,246,228", .5], [1, "140,110,76", .5]]);
const esfera = camino(elip(450, 430, 178, 178)); aguada(esfera, "244,244,236", .97, [272, 252, 356, 356], [[0, "255,255,255", .4], [.5, "244,244,236", .1], [1, VERDE, .2]]);
for (const [rr, al] of [[212, .65], [198, .28], [178, .55], [128, .22]]) linea(elip(450, 430, rr, rr), "122,98,70", al, 1.4, .8);
for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2, r0 = i % 8 === 0 ? 142 : i % 4 === 0 ? 152 : 160; linea([[450 + Math.cos(a) * r0, 430 + Math.sin(a) * r0], [450 + Math.cos(a) * 172, 430 + Math.sin(a) * 172]], VERDE_H, .55, i % 8 === 0 ? 3 : 1.2, .5); }
function punta(ang, largo, ancho, color, alfa) { g.save(); g.translate(450, 430); g.rotate(ang); const p = camino([[0, -largo], [ancho, 0], [-ancho, 0]]); aguada(p, color, alfa, [-ancho, -largo, ancho * 2, largo], [[0, "255,255,255", .3], [.5, color, 0], [.55, VERDE_H, .35], [1, VERDE_H, .2]]); linea([[-ancho, 0], [0, -largo], [ancho, 0]], VERDE_H, .55, 1.2, .6); linea([[0, -largo], [0, 0]], VERDE_H, .35, 1, .4); g.restore(); }
for (let k = 0; k < 4; k++) punta(k * Math.PI / 2 + Math.PI / 4, 82, 18, ARENA, .8);
punta(.55, 140, 28, VERDE, .8); punta(.55 + Math.PI, 140, 28, "184,112,90", .65); punta(.55 + Math.PI / 2, 80, 20, LUZ, .75); punta(.55 - Math.PI / 2, 80, 20, LUZ, .75);
const eje = camino(elip(450, 430, 15, 15)); aguada(eje, "160,128,90", .95, [435, 415, 30, 30]); linea(elip(450, 430, 15, 15), "110,86,60", .7, 1.3);
linea(elip(450, 430, 150, 150, Math.PI * 1.08, Math.PI * 1.4), "255,255,255", .9, 10, .6);
for (let i = 0; i < 80; i++) { g.fillStyle = rgba(r() < .6 ? VERDE : ARENA, .15 + r() * .22); g.beginPath(); g.arc(130 + r() * 640, 130 + r() * 640, .8 + r() * 1.8, 0, 7); g.fill(); }
