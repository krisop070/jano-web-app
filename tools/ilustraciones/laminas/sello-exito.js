// "Datos enviados": un sello de cera verde, con un check en relieve, sobre una carta. Acento verde.
const VERDE = "92,140,108", VERDE_H = "58,100,74", TERRA = "184,112,90";
const a1 = new Path2D(); a1.moveTo(150, 900); a1.bezierCurveTo(150, 640, 330, 545, 460, 545); a1.bezierCurveTo(640, 545, 770, 690, 770, 900); aguada(a1, "188,204,194", .06, [150, 545, 620, 355]);
const a2 = new Path2D(); a2.arc(560, 300, 230, 0, 7); aguada(a2, "188,204,194", .06, [330, 70, 460, 460]);
// ramitas de olivo a los lados
for (const lado of [-1, 1]) {
  const t = bez([450 + lado * -30, 800], [450 + lado * 150, 790], [450 + lado * 300, 690], [450 + lado * 330, 470], 60); linea(t, VERDE_H, .5, 3.2, .5);
  for (const [k, giro, L, c] of [[16, 1.2, 120, VERDE], [27, -.1, 110, VERDE], [38, 1.0, 112, c0(lado)], [48, -.25, 98, VERDE], [57, .15, 88, VERDE]]) { const [x, y] = t[k]; hoja(x, y, lado * giro, L, L * .27, c, .5); }
}
function c0(lado) { return lado > 0 ? ARENA : VERDE; }
// carta: hoja de papel apenas girada, con renglones suaves
g.save(); g.translate(450, 610); g.rotate(-.05);
const papel = camino([[-250, -210], [250, -210], [250, 190], [-250, 190]]);
aguada(papel, "246,240,226", .97, [-250, -210, 500, 400], [[0, "140,120,90", .12], [.5, "255,255,255", .25], [1, "140,120,90", .22]]);
for (const y of [30, 80, 130]) linea([[-170, y], [-60, y + 2], [60, y - 1], [170, y + 1]], "150,132,104", .3, 1.2, 1);
linea([[-250, -210], [250, -210], [250, 190], [-250, 190], [-250, -210]], "122,98,70", .5, 1.4, 1);
g.restore();
// cintas del sello
for (const [dx, ang, c] of [[-70, .22, TERRA], [70, -.22, ARENA]]) {
  g.save(); g.translate(450 + dx, 520); g.rotate(ang);
  const cinta = camino([[-34, 0], [34, 0], [40, 210], [0, 180], [-40, 210]]);
  aguada(cinta, c, .85, [-40, 0, 80, 210], [[0, "255,255,255", .2], [.5, c, 0], [1, "80,50,40", .3]]);
  linea([[-34, 0], [-40, 210], [0, 180], [40, 210], [34, 0]], "110,80,60", .5, 1.2, .8);
  g.restore();
}
// sello de cera: borde irregular
const borde = Array.from({ length: 160 }, (_, i) => { const a = i / 160 * Math.PI * 2; const rr = 160 + 9 * Math.sin(5 * a + 1) + 6 * Math.sin(9 * a + 2) + j(3); return [450 + Math.cos(a) * rr, 440 + Math.sin(a) * rr]; });
const cera = camino(borde);
aguada(cera, VERDE, .92, [290, 280, 320, 320], [[0, "255,255,255", .28], [.45, VERDE, 0], [1, VERDE_H, .5]]);
linea([...borde, borde[0]], VERDE_H, .65, 1.8, .8);
// relieve: aro hundido y brillo
linea(elip(450, 440, 122, 122), VERDE_H, .5, 2.2, .8); linea(elip(450, 440, 118, 118), "230,244,234", .45, 1.6, .8);
linea(elip(450, 440, 138, 138, Math.PI * 1.05, Math.PI * 1.45), "255,255,255", .55, 9, .6);
// check en relieve (se lee como "listo" aunque se vea pequeño): sombra, cuerpo claro y brillo
const visto = [...bez([374, 446], [392, 462], [414, 486], [432, 506], 14), ...bez([432, 506], [462, 462], [500, 408], [530, 372], 22).slice(1)];
linea(visto.map(([x, y]) => [x + 4, y + 6]), VERDE_H, .55, 34, .4);
linea(visto, "238,248,241", .97, 30, .5);
linea(visto.map(([x, y]) => [x - 3, y - 4]), "255,255,255", .9, 7, .4);
linea(visto, VERDE_H, .25, 1.4, .6);
// salpicado
for (let i = 0; i < 80; i++) { g.fillStyle = rgba(r() < .6 ? VERDE : ARENA, .15 + r() * .22); g.beginPath(); g.arc(130 + r() * 640, 130 + r() * 700, .8 + r() * 1.8, 0, 7); g.fill(); }
