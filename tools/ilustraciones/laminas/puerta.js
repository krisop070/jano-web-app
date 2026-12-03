// Puerta entreabierta en el estilo "clásico-botánico" de la suite (como la columna): arco fino dorado,
// panel claro detrás, disco terracota, piedra con volumen, hoja petróleo y ramas de hoja oscura.
const PIEDRA = "232,222,204", SOMBRA = "164,146,118", TINTA = "134,116,90", ORO = "188,150,86";
const TERRA = "196,104,70", PETROL = "36,90,102", PETROL_H = "20,58,70", VERDE = "52,98,88", VERDE_H = "30,68,62";
const llena = (puntos, color, degradado) => {
  const p = camino(puntos); g.save(); g.fillStyle = rgba(color, 1); g.fill(p); g.clip(p);
  const xs = puntos.map((q) => q[0]), ys = puntos.map((q) => q[1]), x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y;
  if (degradado) { const gr = g.createLinearGradient(x, 0, x + w, 0); degradado.forEach(([t, c, a]) => gr.addColorStop(t, rgba(c, a))); g.fillStyle = gr; g.fillRect(x, y, w, h); }
  const grano = Math.min(2600, Math.round(w * h / 90));
  for (let i = 0; i < grano; i++) { g.fillStyle = rgba(r() < .5 ? TINTA : "255,255,255", .05 + r() * .09); g.fillRect(x + r() * w, y + r() * h, 1 + r() * 1.6, 1 + r() * 1.6); }
  g.restore();
};
const arco = (cx, rad, y0, yb) => [[cx - rad, yb], ...elip(cx, y0, rad, rad, Math.PI, Math.PI * 2), [cx + rad, yb]];
// panel claro en arco y filete dorado
llena(arco(450, 270, 360, 800), "247,243,235");
linea(arco(450, 322, 350, 800), ORO, .95, 3.2, .1);
// disco terracota, descentrado
{ const disco = camino(elip(335, 500, 190, 190)); g.save(); g.fillStyle = rgba(TERRA, 1); g.fill(disco); g.clip(disco);
  for (let i = 0; i < 90; i++) { const x = 145 + r() * 380, y = 310 + r() * 380, R = 14 + r() * 60; const gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, rgba(r() < .5 ? "226,142,104" : "164,80,52", .22)); gr.addColorStop(1, "rgba(196,104,70,0)"); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); }
  for (let i = 0; i < 2200; i++) { g.fillStyle = rgba(r() < .5 ? "130,60,40" : "240,170,130", .18); g.fillRect(145 + r() * 380, 310 + r() * 380, 1.5, 1.5); } g.restore(); }
// sombra en el suelo
{ const gr = g.createRadialGradient(470, 812, 10, 470, 812, 270); gr.addColorStop(0, rgba(TINTA, .35)); gr.addColorStop(1, rgba(TINTA, 0)); g.save(); g.translate(470, 812); g.scale(1, .16); g.translate(-470, -812); g.fillStyle = gr; g.fillRect(200, 540, 540, 540); g.restore(); }
// jambas y dovelas de piedra
llena(arco(460, 184, 360, 760), PIEDRA, [[0, SOMBRA, .25], [.18, "255,255,255", .55], [.75, PIEDRA, 0], [1, SOMBRA, .65]]);
for (const [rad, a] of [[184, .8], [170, .35], [144, .55], [132, .75]]) linea(arco(460, rad, 360, 760), TINTA, a, 1.4, .25);
for (let i = 1; i < 7; i++) { const t = Math.PI + Math.PI * i / 7; linea([[460 + Math.cos(t) * 144, 360 + Math.sin(t) * 144], [460 + Math.cos(t) * 170, 360 + Math.sin(t) * 170]], TINTA, .5, 1.3, .2); }
for (const y of [450, 545, 640]) for (const [x0, x1] of [[276, 316], [604, 644]]) linea([[x0, y], [x1, y]], TINTA, .4, 1.3, .3);
// impostas
for (const x of [262, 590]) { llena([[x, 352], [x + 68, 352], [x + 62, 374], [x + 6, 374]], PIEDRA, [[0, "255,255,255", .5], [1, SOMBRA, .5]]); linea([[x, 352], [x + 68, 352], [x + 62, 374], [x + 6, 374], [x, 352]], TINTA, .7, 1.3, .2); }
// clave del arco
llena([[440, 170], [480, 170], [474, 222], [446, 222]], PIEDRA, [[0, "255,255,255", .5], [1, SOMBRA, .55]]); linea([[440, 170], [480, 170], [474, 222], [446, 222], [440, 170]], TINTA, .75, 1.4, .2);
// vano con luz
llena(arco(460, 132, 360, 760), "248,214,140", [[0, "224,168,92", .55], [.55, "255,242,206", .9], [1, "255,250,232", .8]]);
// hoja de la puerta, entreabierta
const puerta = [[328, 760], [328, 360], ...bez([328, 360], [328, 292], [378, 240], [470, 232]), [470, 722]];
llena(puerta, PETROL, [[0, PETROL_H, .55], [.45, "120,170,178", .35], [.9, PETROL, 0], [1, PETROL_H, .7]]);
g.save(); g.clip(camino(puerta)); for (let i = 0; i < 380; i++) { const x = 328 + r() * 142, y = 235 + r() * 510; linea([[x, y], [x + 1, y + 18 + r() * 44]], r() < .6 ? PETROL_H : "110,160,168", .12 + r() * .16, .9, 1.2); } g.restore();
linea(puerta, PETROL_H, .9, 1.8, .25);
for (const x of [364, 400, 436]) linea([[x, 322 - (x - 364) * .75], [x, 752 - (x - 328) * .27]], PETROL_H, .55, 1.4, .3);
for (const [y0, y1] of [[372, 482], [528, 690]]) { const q = [[344, y0], [454, y0 - 14], [454, y1 - 30], [344, y1], [344, y0]]; linea(q, PETROL_H, .8, 2, .2); linea(q.map(([x, y]) => [x + 5, y + 5]), "130,178,186", .35, 1.2, .2); }
llena([[470, 232], [482, 240], [482, 716], [470, 722]], PETROL_H);
for (const [y, rr] of [[510, 13]]) { llena(elip(444, y, rr, rr), ORO, [[0, "255,236,180", .8], [1, "120,90,40", .7]]); linea(elip(444, y, rr, rr), "110,84,44", .9, 1.4, .1); linea(elip(444, y + 2, 21, 21, .5, 2.7), ORO, .9, 3, .2); }
// escalones
for (const [x0, x1, y0, y1] of [[258, 662, 760, 786], [224, 696, 786, 818]]) {
  llena([[x0 + 10, y0], [x1 - 10, y0], [x1, y1], [x0, y1]], PIEDRA, [[0, "255,255,255", .45], [.6, PIEDRA, 0], [1, SOMBRA, .6]]);
  linea([[x0 + 10, y0], [x1 - 10, y0], [x1, y1], [x0, y1], [x0 + 10, y0]], TINTA, .75, 1.4, .25); linea([[x0 + 6, y0 + 8], [x1 - 6, y0 + 8]], TINTA, .3, 1.2, .2);
}
// luz derramada sobre los escalones
{ const gr = g.createLinearGradient(0, 760, 0, 818); gr.addColorStop(0, "rgba(255,214,130,.55)"); gr.addColorStop(1, "rgba(255,214,130,0)"); g.fillStyle = gr; g.fill(camino([[470, 760], [588, 760], [640, 818], [500, 818]])); }
// ramas de hoja petróleo, con nervio claro
function hojaSuite(x, y, ang, L, An) {
  g.save(); g.translate(x, y); g.rotate(ang);
  const iz = bez([0, 0], [-An * 1.25, -L * .25], [-An * .75, -L * .72], [0, -L]), de = bez([0, -L], [An * .75, -L * .7], [An * 1.2, -L * .22], [0, 0]);
  llena([...iz, ...de], VERDE, [[0, VERDE_H, .6], [.5, "130,170,150", .3], [1, VERDE_H, .25]]);
  linea([...iz, ...de], VERDE_H, .8, 1.2, .2); linea(bez([0, 2], [3, -L * .3], [-3, -L * .6], [0, -L * .94]), "214,226,206", .85, 1.8, .2);
  for (let k = 1; k < 6; k++) for (const l of [-1, 1]) linea(bez([0, -L * k / 7], [l * An * .3, -L * k / 7 - L * .04], [l * An * .55, -L * k / 7 - L * .09], [l * An * .7, -L * k / 7 - L * .15], 10), "190,210,190", .45, 1, .2);
  g.restore();
}
const t = bez([668, 806], [650, 700], [700, 600], [668, 470]); linea(t, VERDE_H, .95, 4, .3);
for (const [x, y, giro, L] of [[664, 732, 1.0, 120], [662, 700, -.95, 100], [671, 650, .85, 122], [676, 600, -.7, 105], [680, 560, .65, 112], [674, 508, -.45, 92], [668, 470, .06, 96]]) hojaSuite(x, y, giro, L, L * .23);
const t2 = bez([262, 816], [250, 770], [232, 730], [238, 690]); linea(t2, VERDE_H, .9, 3, .3);
for (const [x, y, giro, L] of [[252, 782, -1.05, 72], [244, 752, .75, 66], [236, 722, -.7, 64], [238, 690, .05, 60]]) hojaSuite(x, y, giro, L, L * .25);
