// arcos muy pálidos
const a1 = new Path2D(); a1.moveTo(180, 900); a1.bezierCurveTo(180, 650, 330, 560, 450, 560); a1.bezierCurveTo(610, 560, 730, 690, 730, 900); aguada(a1, GRIS, .07, [180, 560, 550, 340]);
const a2 = new Path2D(); a2.arc(540, 330, 230, 0, 7); aguada(a2, GRIS, .06, [310, 100, 460, 460]);
// halo cálido y rayos finos
{ const gr = g.createRadialGradient(450, 370, 20, 450, 370, 300); gr.addColorStop(0, "rgba(232,210,170,.45)"); gr.addColorStop(1, "rgba(232,210,170,0)"); g.fillStyle = gr; g.fillRect(150, 70, 600, 600); }
for (let i = 0; i < 13; i++) { const a = Math.PI * (.86 + 1.28 * i / 12), r0 = 268, r1 = i % 2 ? 312 : 350;
  linea([[450 + Math.cos(a) * r0, 370 + Math.sin(a) * r0], [450 + Math.cos(a) * r1, 370 + Math.sin(a) * r1]], i % 2 ? SALVIA : "190,166,130", .55, 4, .8);
  linea([[450 + Math.cos(a) * r0, 370 + Math.sin(a) * r0], [450 + Math.cos(a) * r1, 370 + Math.sin(a) * r1]], HONDO, .25, 1, 3); }
// vidrio de la bombilla
const izq = bez([385, 640], [385, 540], [240, 510], [240, 360]), arriba = elip(450, 360, 210, 210, Math.PI, Math.PI * 2), der = bez([660, 360], [660, 510], [515, 540], [515, 640]);
const vidrio = camino([...izq, ...arriba, ...der]);
aguada(vidrio, LUZ, .3, [240, 150, 420, 490], [[0, SALVIA, .38], [.25, "255,255,255", .55], [.55, "250,246,232", .15], [1, SALVIA, .42]]);
g.save(); g.clip(vidrio);
for (let i = 0; i < 300; i++) { const x = r() < .65 ? 560 + r() * 100 : 245 + r() * 60, y = 220 + r() * 330; linea([[x, y], [x - (x - 450) * .06, y + 16 + r() * 26]], HONDO, .05 + r() * .08, .8, 1.5); }
g.restore();
for (const p of [izq, arriba, der]) { linea(p, HONDO, .5, 1.4, .8); linea(p.map(([x, y]) => [x + (450 - x) * .035, y + (360 - y) * .035]), SALVIA, .25, 1, .8); }
linea(elip(450, 360, 178, 178, Math.PI * 1.07, Math.PI * 1.38), "255,255,255", .95, 9, .6);
// brote dentro: la idea que crece
const tallo = bez([450, 640], [440, 540], [468, 450], [448, 300]); linea(tallo, HONDO, .6, 4, .5); linea(tallo, LUZ, .8, 1.5, .5);
hoja(450, 490, -.95, 135, 36); hoja(455, 440, .9, 140, 38); hoja(452, 370, -.55, 110, 29, ARENA, .5); hoja(449, 305, .08, 118, 31);
// casquillo
const casq = camino([[378, 638], [522, 638], [512, 735], [485, 752], [415, 752], [388, 735]]);
aguada(casq, SALVIA, .55, [378, 638, 144, 114], [[0, HONDO, .35], [.35, "255,255,255", .4], [1, HONDO, .45]]);
for (const y of [660, 686, 712]) { linea(bez([378, y], [420, y + 14], [480, y + 14], [522, y - 4]), HONDO, .55, 3, .6); linea(bez([382, y + 7], [420, y + 20], [480, y + 20], [518, y + 3]), "250,250,246", .8, 2, .6); }
linea([[378, 638], [388, 735], [415, 752], [485, 752], [512, 735], [522, 638], [378, 638]], HONDO, .45, 1.3, .8);
const punta = camino(elip(450, 760, 28, 14)); aguada(punta, HONDO, .55, [422, 746, 56, 28]);
for (let i = 0; i < 70; i++) { g.fillStyle = rgba(r() < .6 ? SALVIA : ARENA, .18 + r() * .22); g.beginPath(); g.arc(160 + r() * 580, 90 + r() * 560, .8 + r() * 1.8, 0, 7); g.fill(); }
