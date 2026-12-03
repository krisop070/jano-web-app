// arcos muy pálidos, como en las láminas
const a1 = new Path2D(); a1.moveTo(150, 900); a1.bezierCurveTo(150, 640, 330, 540, 470, 540); a1.bezierCurveTo(640, 540, 780, 690, 780, 900); aguada(a1, GRIS, .07, [150, 540, 630, 360]);
const a2 = new Path2D(); a2.arc(650, 450, 215, 0, 7); aguada(a2, GRIS, .06, [435, 235, 430, 430]);
// rama de café detrás de la taza
const tallo = bez([600, 800], [660, 650], [660, 450], [715, 250]); linea(tallo, HONDO, .55, 4, .6); linea(tallo, LUZ, .7, 1.5, .6);
hoja(662, 560, 1.05, 200, 52); hoja(652, 520, -.55, 190, 46); hoja(668, 430, .75, 185, 46); hoja(668, 400, -.3, 170, 40, ARENA, .4); hoja(695, 320, .35, 150, 34); hoja(712, 262, -.12, 120, 26); hoja(632, 660, 1.45, 170, 42);
for (const [x, y] of [[640, 535], [668, 548], [655, 505], [684, 462], [660, 455]]) { const p = new Path2D(); p.ellipse(x, y, 13, 16, .3, 0, 7); aguada(p, ARENA, .75, [x - 13, y - 16, 26, 32], [[0, "150,120,100", .3], [1, ARENA, 0]]); linea(elip(x, y, 13, 16), "150,128,108", .4, 1); }
// plato
const plato = camino(elip(380, 770, 290, 62)); aguada(plato, LUZ, .55, [90, 708, 580, 124], [[0, SALVIA, .35], [.4, "255,255,255", .35], [1, SALVIA, .4]]);
for (const [rx, ry, dy, a] of [[290, 62, 0, .5], [262, 52, -4, .22], [160, 28, -2, .35]]) linea(elip(380, 770 + dy, rx, ry), HONDO, a, 1.2);
linea(elip(380, 778, 288, 62, .15, Math.PI - .15), HONDO, .35, 2.5);
const som = camino(elip(390, 765, 150, 26)); aguada(som, HONDO, .16, [240, 739, 300, 52]);
// asa
for (const [d, col, a, w] of [[0, SALVIA, .55, 34], [-9, "255,255,255", .55, 8], [16, HONDO, .5, 1.3], [-17, HONDO, .5, 1.3]]) linea(bez([555, 520 - d * .6], [690 + d, 480 - d], [690 + d, 660 + d], [520, 690 + d * .6], 60), col, a, w, .8);
// cuerpo
const lado = bez([180, 465], [190, 640], [260, 765], [385, 765]), otro = bez([385, 765], [510, 765], [572, 640], [585, 465]);
const cuerpo = camino([...lado, ...otro, ...elip(382.5, 465, 202.5, 50, 0, Math.PI)]);
aguada(cuerpo, LUZ, .75, [180, 465, 405, 300], [[0, SALVIA, .6], [.22, "250,250,246", .65], [.5, LUZ, .1], [.8, SALVIA, .45], [1, HONDO, .45]]);
g.save(); g.clip(cuerpo);
for (let i = 0; i < 520; i++) { const u = r(), x = u < .65 ? 180 + 405 * (.62 + r() * .4) : 180 + r() * 80, y = 480 + r() * 270; linea([[x, y], [x - 4 - (x - 382) * .04, y + 14 + r() * 24]], HONDO, .07 + r() * .1, .8, 1.5); }
for (let i = 0; i < 1500; i++) { g.fillStyle = rgba(r() < .5 ? HONDO : "255,255,255", .12); g.fillRect(180 + r() * 405, 465 + r() * 300, 1.5, 1.5); }
g.restore();
linea(lado, HONDO, .55, 1.4); linea(otro, HONDO, .55, 1.4); linea(bez([205, 600], [260, 660], [500, 665], [562, 600]), HONDO, .18, 1);
// boca y café
const boca = camino(elip(382.5, 465, 202.5, 50)); aguada(boca, "236,238,232", .95, [180, 415, 405, 100], [[0, SALVIA, .3], [.5, "255,255,255", .3], [1, SALVIA, .3]]);
const cafe = camino(elip(382.5, 472, 176, 37)); aguada(cafe, "148,128,110", .7, [206, 435, 353, 74], [[0, "110,92,78", .4], [.45, ARENA, .35], [1, "110,92,78", .35]]);
for (let k = 0; k < 3; k++) linea(elip(370, 474, 110 - k * 32, 22 - k * 6, .3, 4.2), "232,220,204", .4, 1.6);
for (const [rx, ry, y, a] of [[202.5, 50, 465, .65], [192, 45, 467, .3], [176, 37, 472, .45]]) linea(elip(382.5, y, rx, ry), HONDO, a, 1.2, .8);
// vapor, como humo de acuarela
for (const [x, h, f] of [[310, 270, 1], [385, 340, -1], [455, 250, 1]]) { const p = bez([x, 420], [x - 70 * f, 420 - h * .35], [x + 70 * f, 420 - h * .65], [x - 10 * f, 420 - h], 70);
  for (const [w, a] of [[16, .05], [7, .09], [1.4, .3]]) linea(p, SALVIA, a, w, .8); }
