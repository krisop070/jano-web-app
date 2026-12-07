// "Deshacer": una flecha pintada a pincel que gira hacia atrás, con dos hojas de olivo. Acento petróleo.
const PET = "62,118,134", PET_H = "36,82,98";
// Sin arcos de fondo: es un ícono pequeño y el sujeto se amplía para que se lea a 3rem.
g.save(); g.translate(492, 555); g.scale(1.5, 1.5); g.translate(-450, -450);
// dos hojas nacen de la cola de la flecha
hoja(630, 548, 2.35, 95, 26, SALVIA, .55); hoja(630, 548, 1.75, 80, 22, ARENA, .55);
// flecha: línea central en arco (de la derecha, por arriba, hacia la izquierda) con grosor que crece como una pincelada
const centro = elip(450, 440, 190, 190, .5, -3.35, 70);
const n = centro.length, fin = Math.floor(n * .86);
const normal = (i) => { const [x0, y0] = centro[Math.max(0, i - 1)], [x1, y1] = centro[Math.min(n - 1, i + 1)]; const d = Math.hypot(x1 - x0, y1 - y0) || 1; return [-(y1 - y0) / d, (x1 - x0) / d]; };
const ancho = (i) => 34 + 40 * (i / fin) + Math.sin(i * .9) * 2.5;
const izq = [], der = [];
for (let i = 0; i <= fin; i++) { const [x, y] = centro[i], [nx, ny] = normal(i), w = ancho(i) / 2; izq.push([x + nx * w, y + ny * w]); der.push([x - nx * w, y - ny * w]); }
const cuerpo = camino([...izq, ...der.reverse()]);
aguada(cuerpo, PET, .9, [240, 230, 420, 440], [[0, "255,255,255", .3], [.5, PET, 0], [1, PET_H, .45]]);
// punta de la flecha, en la dirección en que termina el arco
const [px, py] = centro[fin], [qx, qy] = centro[n - 1], dx = qx - px, dy = qy - py, dl = Math.hypot(dx, dy), ux = dx / dl, uy = dy / dl, vx = -uy, vy = ux;
const base = [px, py], largo = 150, mitad = 86;
const punta = camino([[px + vx * mitad, py + vy * mitad], [px + ux * largo, py + uy * largo], [px - vx * mitad, py - vy * mitad]]);
aguada(punta, PET, .92, [px - 120, py - 120, 300, 300], [[0, "255,255,255", .22], [.5, PET, 0], [1, PET_H, .5]]);
// lápiz: contorno doble y brillo
linea([...izq, [px + vx * mitad, py + vy * mitad], [px + ux * largo, py + uy * largo], [px - vx * mitad, py - vy * mitad], ...der], PET_H, .6, 1.8, .9); // der ya quedó en orden inverso al armar el cuerpo
linea(izq.map(([x, y]) => [x + 2, y + 2]), PET_H, .25, 1.2, 1.2);
linea(centro.slice(2, fin - 6).map(([x, y], i) => [x + 5, y - 4]), "255,255,255", .5, 7, .6);
g.restore();
// salpicado
for (let i = 0; i < 80; i++) { g.fillStyle = rgba(r() < .6 ? PET : ARENA, .15 + r() * .22); g.beginPath(); g.arc(130 + r() * 640, 130 + r() * 700, .8 + r() * 1.8, 0, 7); g.fill(); }
