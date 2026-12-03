// Mesa de estudio (libro abierto, taza humeante y pergaminos) en el estilo "clásico-botánico" de la suite.
// Todos los colores salen de los tokens del sistema de diseño (T["familia-tono"]).
const ORO = T["amber-400"], PAPEL = T["neutral-0"], TINTA = T["sand-700"];
const MADERA = T["sand-500"], MADERA_C = T["sand-300"], MADERA_O = T["sand-800"];
const llena = (puntos, color, degradado) => {
  const p = camino(puntos); g.save(); g.fillStyle = rgba(color, 1); g.fill(p); g.clip(p);
  const xs = puntos.map((q) => q[0]), ys = puntos.map((q) => q[1]), x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y;
  if (degradado) { const gr = g.createLinearGradient(x, 0, x + w, 0); degradado.forEach(([t, c, a]) => gr.addColorStop(t, rgba(c, a))); g.fillStyle = gr; g.fillRect(x, y, w, h); }
  const grano = Math.min(2400, Math.round(w * h / 90));
  for (let i = 0; i < grano; i++) { g.fillStyle = rgba(r() < .5 ? TINTA : PAPEL, .06 + r() * .1); g.fillRect(x + r() * w, y + r() * h, 1 + r() * 1.6, 1 + r() * 1.6); }
  g.restore();
};
const borde = (puntos, color = TINTA, alfa = .75, ancho = 1.5) => linea([...puntos, puntos[0]], color, alfa, ancho, .25);
// panel claro en arco, filete dorado y disco terracota
llena([[180, 800], ...elip(450, 360, 270, 270, Math.PI, Math.PI * 2), [720, 800]], T["sand-50"]);
linea([[128, 800], ...elip(450, 350, 322, 322, Math.PI, Math.PI * 2), [772, 800]], ORO, .95, 3.2, .1);
{ const disco = camino(elip(550, 385, 185, 185)); g.save(); g.fillStyle = rgba(T["terracota-500"], 1); g.fill(disco); g.clip(disco);
  for (let i = 0; i < 90; i++) { const x = 365 + r() * 370, y = 200 + r() * 370, R = 14 + r() * 60; const gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, rgba(r() < .5 ? T["terracota-400"] : T["terracota-600"], .25)); gr.addColorStop(1, rgba(T["terracota-500"], 0)); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); }
  for (let i = 0; i < 2200; i++) { g.fillStyle = rgba(r() < .5 ? T["terracota-700"] : T["terracota-200"], .2); g.fillRect(365 + r() * 370, 200 + r() * 370, 1.5, 1.5); } g.restore(); }
// sombra en el suelo
{ g.save(); g.translate(450, 818); g.scale(1, .13); const gr = g.createRadialGradient(0, 0, 10, 0, 0, 300); gr.addColorStop(0, rgba(TINTA, .38)); gr.addColorStop(1, rgba(TINTA, 0)); g.fillStyle = gr; g.fillRect(-300, -300, 600, 600); g.restore(); }
// ramas de hoja (detrás de la mesa)
function hoja(x, y, ang, L, An) {
  g.save(); g.translate(x, y); g.rotate(ang);
  const iz = bez([0, 0], [-An * 1.25, -L * .25], [-An * .75, -L * .72], [0, -L]), de = bez([0, -L], [An * .75, -L * .7], [An * 1.2, -L * .22], [0, 0]);
  llena([...iz, ...de], T["green-700"], [[0, T["green-900"] ?? T["green-800"], .55], [.5, T["green-300"] ?? PAPEL, .25], [1, T["green-800"], .3]]);
  linea([...iz, ...de], T["green-800"], .85, 1.2, .2); linea(bez([0, 2], [3, -L * .3], [-3, -L * .6], [0, -L * .94]), T["green-100"], .85, 1.8, .2);
  for (let k = 1; k < 6; k++) for (const l of [-1, 1]) linea(bez([0, -L * k / 7], [l * An * .3, -L * k / 7 - L * .04], [l * An * .55, -L * k / 7 - L * .09], [l * An * .7, -L * k / 7 - L * .15], 10), T["green-200"], .45, 1, .2);
  g.restore();
}
const tallo = bez([225, 600], [195, 500], [240, 400], [212, 285]); linea(tallo, T["green-800"], .95, 4, .3);
for (const [x, y, giro, L] of [[216, 540, -.95, 105], [215, 505, .95, 98], [220, 450, -.75, 112], [225, 405, .75, 104], [227, 360, -.55, 98], [219, 320, .55, 88], [212, 288, -.05, 92]]) hoja(x, y, giro, L, L * .23);
// patas y travesaño
for (const x of [210, 660]) { llena([[x, 640], [x + 34, 640], [x + 28, 815], [x + 6, 815]], MADERA, [[0, MADERA_O, .5], [.35, MADERA_C, .7], [1, MADERA_O, .6]]); borde([[x, 640], [x + 34, 640], [x + 28, 815], [x + 6, 815]]); }
llena([[240, 745], [662, 745], [662, 765], [240, 765]], MADERA, [[0, MADERA_O, .35], [.5, MADERA_C, .45], [1, MADERA_O, .35]]); borde([[240, 745], [662, 745], [662, 765], [240, 765]], TINTA, .6, 1.2);
// tablero y faldón
llena([[175, 590], [725, 590], [778, 640], [122, 640]], MADERA_C, [[0, MADERA, .35], [.45, PAPEL, .35], [1, MADERA, .45]]); borde([[175, 590], [725, 590], [778, 640], [122, 640]]);
llena([[122, 640], [778, 640], [778, 668], [122, 668]], MADERA, [[0, MADERA_O, .45], [.4, MADERA_C, .5], [1, MADERA_O, .55]]); borde([[122, 640], [778, 640], [778, 668], [122, 668]]);
for (let i = 0; i < 60; i++) { const x = 190 + r() * 500, y = 596 + r() * 40; linea([[x, y], [x + 30 + r() * 60, y + (r() - .5) * 3]], MADERA_O, .18, 1.1, .6); }
llena([[190, 668], [710, 668], [700, 700], [200, 700]], MADERA, [[0, MADERA_O, .55], [.5, MADERA_C, .35], [1, MADERA_O, .6]]); borde([[190, 668], [710, 668], [700, 700], [200, 700]], TINTA, .65, 1.3);
const tirador = elip(450, 684, 8, 8); llena(tirador, ORO); borde(tirador, T["amber-700"], .9, 1.2);
// libro abierto
const tapa = [[262, 570], [430, 590], [598, 570], [624, 622], [430, 640], [236, 622]]; llena(tapa, T["petrol-700"], [[0, T["petrol-800"], .5], [.5, T["petrol-500"], .35], [1, T["petrol-800"], .55]]); borde(tapa, T["petrol-900"], .8);
for (const lado of [-1, 1]) {
  const arriba = bez([430, 548], [430 + lado * 45, 505], [430 + lado * 115, 510], [430 + lado * 170, 535]);
  const abajo = bez([430 + lado * 170, 608], [430 + lado * 115, 590], [430 + lado * 45, 592], [430, 624]);
  llena([...arriba, ...abajo], PAPEL, lado < 0 ? [[0, PAPEL, 0], [1, T["sand-200"], .85]] : [[0, T["sand-200"], .9], [1, PAPEL, 0]]);
  borde([...arriba, ...abajo], TINTA, .65, 1.3);
  for (let k = 1; k < 4; k++) linea(arriba.slice(6, 36).map(([x, y]) => [x, y + k * 18]), T["sand-500"], .55, 1.6, .5);
}
linea([[430, 548], [430, 624]], TINTA, .6, 1.5, .2);
linea(bez([436, 560], [452, 600], [446, 630], [462, 668]), T["terracota-600"], .95, 6, .2);
// pergaminos atados
function rollo(x, y, largo, alto, ang) {
  g.save(); g.translate(x, y); g.rotate(ang);
  const cuerpo = [[0, -alto / 2], [largo, -alto / 2], ...elip(largo, 0, alto * .32, alto / 2, -Math.PI / 2, Math.PI / 2), [0, alto / 2]];
  llena(cuerpo, T["sand-100"], [[0, T["sand-300"], .55], [.35, PAPEL, .6], [1, T["sand-300"], .6]]); borde(cuerpo, TINTA, .7, 1.3);
  for (const [rx, ry] of [[alto * .32, alto / 2], [alto * .2, alto * .3], [alto * .09, alto * .14]]) { const e = elip(largo, 0, rx, ry); linea(e, TINTA, .65, 1.2, .2); }
  llena([[largo * .42, -alto / 2 - 1], [largo * .5, -alto / 2 - 1], [largo * .5, alto / 2 + 1], [largo * .42, alto / 2 + 1]], T["terracota-600"], [[0, T["terracota-700"], .5], [.5, T["terracota-300"], .4], [1, T["terracota-700"], .5]]);
  g.restore();
}
rollo(612, 590, 100, 34, -.06); rollo(592, 618, 128, 36, .02); rollo(622, 560, 74, 28, -.14);
// taza humeante
const plato = elip(224, 612, 66, 15); llena(plato, T["petrol-200"], [[0, T["petrol-400"], .4], [.45, PAPEL, .5], [1, T["petrol-400"], .45]]); borde(plato, T["petrol-800"], .7, 1.3);
for (const [d, c, al, w] of [[0, T["petrol-600"], 1, 11], [5, T["petrol-800"], .6, 1.2], [-6, T["petrol-800"], .6, 1.2]]) linea(bez([258, 560 - d * .5], [304 + d, 546 - d], [304 + d, 596 + d], [250, 596 + d * .5], 40), c, al, w, .2);
const taza = [...bez([180, 548], [182, 596], [200, 612], [224, 612]), ...bez([224, 612], [248, 612], [266, 596], [268, 548]), ...elip(224, 548, 44, 12, 0, Math.PI)];
llena(taza, T["petrol-600"], [[0, T["petrol-800"], .6], [.28, T["petrol-200"], .6], [.6, T["petrol-600"], 0], [1, T["petrol-900"], .55]]); borde(taza, T["petrol-900"], .75, 1.3);
llena(elip(224, 548, 44, 12), T["petrol-100"]); llena(elip(224, 550, 37, 9), T["amber-800"] ?? T["sand-800"], [[0, T["sand-900"], .5], [.5, T["sand-500"], .35], [1, T["sand-900"], .5]]); borde(elip(224, 548, 44, 12), T["petrol-900"], .8, 1.3);
for (const [x, h] of [[210, 78], [232, 108]]) { const v = bez([x, 530], [x - 26, 530 - h * .35], [x + 24, 530 - h * .65], [x - 4, 530 - h]); linea(v, T["sand-500"], .28, 6, .3); linea(v, T["sand-600"], .55, 1.4, .3); }
// ramita al pie, a la derecha
const t2 = bez([722, 815], [715, 770], [748, 740], [735, 700]); linea(t2, T["green-800"], .95, 3, .3);
for (const [x, y, giro, L] of [[722, 785, -.95, 70], [727, 765, .9, 74], [737, 730, -.6, 66], [738, 715, .65, 64], [735, 702, 0, 60]]) hoja(x, y, giro, L, L * .25);
