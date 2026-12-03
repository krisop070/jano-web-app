// "Sabiduría de muchas culturas": lámpara de aceite sobre un libro abierto. Acento ámbar.
const AMBAR = "198,152,78", AMBAR_H = "146,108,50";
const a1 = new Path2D(); a1.moveTo(140, 900); a1.bezierCurveTo(140, 640, 330, 545, 460, 545); a1.bezierCurveTo(640, 545, 780, 690, 780, 900); aguada(a1, "226,213,190", .06, [140, 545, 640, 355]);
const a2 = new Path2D(); a2.arc(470, 320, 230, 0, 7); aguada(a2, "226,213,190", .06, [240, 90, 460, 460]);
{ const gr = g.createRadialGradient(585, 300, 10, 585, 300, 230); gr.addColorStop(0, "rgba(240,206,130,.55)"); gr.addColorStop(1, "rgba(240,206,130,0)"); g.fillStyle = gr; g.fillRect(355, 70, 460, 460); }
// libro abierto
const tapa = camino([[105, 640], [450, 700], [795, 640], [815, 725], [450, 800], [85, 725]]); aguada(tapa, AMBAR, .55, [85, 640, 730, 160], [[0, AMBAR_H, .4], [.5, "255,255,255", .15], [1, AMBAR_H, .4]]);
linea([[105, 640], [85, 725], [450, 800], [815, 725], [795, 640]], AMBAR_H, .6, 1.5);
for (const lado of [-1, 1]) {
  const arriba = bez([450, 660], [450 + lado * 90, 590], [450 + lado * 230, 590], [450 + lado * 335, 620]);
  const abajo = bez([450 + lado * 335, 712], [450 + lado * 230, 690], [450 + lado * 90, 700], [450, 766]);
  const pag = camino([...arriba, ...abajo]); aguada(pag, "238,228,208", .95, [lado < 0 ? 115 : 450, 590, 335, 180], lado < 0 ? [[0, "255,255,255", .3], [1, ARENA, .5]] : [[0, ARENA, .55], [1, "255,255,255", .3]]);
  linea(arriba, AMBAR_H, .55, 1.4); linea(abajo, AMBAR_H, .55, 1.4);
  for (let k = 1; k < 4; k++) linea(arriba.slice(5, 36).map(([x, y]) => [x, y + k * 25]), AMBAR_H, .28, 1.6, .8);
}
linea([[450, 660], [450, 766]], AMBAR_H, .55, 1.6);
// lámpara
const pie = camino(elip(425, 600, 80, 20)); aguada(pie, AMBAR, .7, [345, 580, 160, 40], [[0, AMBAR_H, .4], [.4, "255,255,255", .3], [1, AMBAR_H, .4]]); linea(elip(425, 600, 80, 20), AMBAR_H, .55, 1.4);
const cuerpo = camino([...bez([255, 500], [270, 590], [380, 615], [470, 585]), ...bez([470, 585], [530, 560], [575, 510], [640, 465]), ...bez([640, 465], [560, 450], [540, 480], [480, 478]), ...bez([480, 478], [420, 440], [300, 450], [255, 500])]);
aguada(cuerpo, AMBAR, .72, [255, 440, 390, 175], [[0, AMBAR_H, .4], [.3, "255,244,214", .55], [.6, AMBAR, .05], [1, AMBAR_H, .4]]);
g.save(); g.clip(cuerpo); for (let i = 0; i < 260; i++) { const px = 260 + r() * 370, py = 520 + r() * 90; linea([[px, py], [px - 8, py + 8 + r() * 16]], AMBAR_H, .07 + r() * .12, .8, 1.5); } g.restore();
linea(bez([255, 500], [270, 590], [380, 615], [470, 585]), AMBAR_H, .6, 1.5); linea(bez([470, 585], [530, 560], [575, 510], [640, 465]), AMBAR_H, .6, 1.5); linea(bez([255, 500], [300, 450], [420, 440], [480, 478]), AMBAR_H, .6, 1.5); linea(bez([480, 478], [540, 480], [560, 450], [640, 465]), AMBAR_H, .6, 1.5);
linea(bez([272, 525], [340, 555], [440, 548], [500, 522]), AMBAR_H, .35, 1.3);
for (const [d, c, al, w] of [[0, AMBAR, .7, 20], [9, AMBAR_H, .5, 1.3], [-10, AMBAR_H, .5, 1.3]]) linea(bez([268, 495], [160 - d, 440 - d], [165 - d, 585 + d], [285, 555 + d * .5], 60), c, al, w, .8);
// llama
for (const [h, an, color, al] of [[190, 52, "224,150,66", .7], [125, 32, "242,200,100", .85], [70, 18, "255,240,200", .95]]) {
  const f = camino([...bez([632, 462], [632 - an * 1.3, 462 - h * .25], [632 - an * .3, 462 - h * .6], [622, 462 - h]), ...bez([622, 462 - h], [632 + an * .5, 462 - h * .6], [632 + an * 1.3, 462 - h * .25], [632, 462])]);
  aguada(f, color, al, [632 - an, 462 - h, an * 2, h]);
}
linea(bez([632, 462], [570, 415], [615, 345], [622, 272]), AMBAR_H, .35, 1.2);
for (let i = 0; i < 13; i++) { const a = Math.PI * (1.05 + .9 * i / 12); linea([[622 + Math.cos(a) * 130, 360 + Math.sin(a) * 130], [622 + Math.cos(a) * (i % 2 ? 160 : 190), 360 + Math.sin(a) * (i % 2 ? 160 : 190)]], AMBAR, .45, 3, .8); }
for (let i = 0; i < 80; i++) { g.fillStyle = rgba(r() < .6 ? AMBAR : ARENA, .15 + r() * .25); g.beginPath(); g.arc(130 + r() * 660, 110 + r() * 500, .8 + r() * 1.8, 0, 7); g.fill(); }
