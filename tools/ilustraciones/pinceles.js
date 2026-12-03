// Pinceles de las láminas "aguada y lápiz" de Jano (ver docs/ilustracion.md).
// Se ejecuta en el navegador, antes del archivo de cada lámina (laminas/*.js), dentro de la misma función.
// Lienzo 900×900 transparente, azar con semilla fija: la misma lámina sale siempre igual.
const W = 900, c = document.createElement("canvas"); c.width = c.height = W; const g = c.getContext("2d");
let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; const j = (a) => (r() - .5) * a;
const rgba = (c, a) => `rgba(${c},${a})`;
const SALVIA = "128,146,134", HONDO = "88,105,96", LUZ = "176,188,178", ARENA = "208,190,168", GRIS = "170,170,164";
// aguada: relleno irregular en capas + grano, recortado a la forma
function aguada(path, color, alpha, box, sombra) {
  g.save(); g.fillStyle = rgba(color, alpha); g.fill(path); g.clip(path);
  const [x, y, w, h] = box;
  for (let i = 0; i < 70; i++) { const cx = x + r() * w, cy = y + r() * h, R = 12 + r() * w * .18;
    const gr = g.createRadialGradient(cx, cy, 0, cx, cy, R); const claro = r() < .45;
    gr.addColorStop(0, rgba(claro ? "250,250,246" : color, claro ? .22 : .13)); gr.addColorStop(1, rgba(color, 0)); g.fillStyle = gr; g.fillRect(cx - R, cy - R, 2 * R, 2 * R); }
  if (sombra) { const gr = g.createLinearGradient(x, 0, x + w, 0); sombra.forEach(([p, c, a]) => gr.addColorStop(p, rgba(c, a))); g.fillStyle = gr; g.fillRect(x, y, w, h); }
  g.restore();
}
function linea(pts, color, alpha, ancho, jit = 1.2) { g.beginPath(); g.moveTo(pts[0][0] + j(jit), pts[0][1] + j(jit)); for (const p of pts.slice(1)) g.lineTo(p[0] + j(jit), p[1] + j(jit)); g.strokeStyle = rgba(color, alpha); g.lineWidth = ancho; g.lineCap = "round"; g.stroke(); }
const bez = (a, b, c_, d, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c_[0]+t*t*t*d[0], u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c_[1]+t*t*t*d[1]]; });
const elip = (cx, cy, rx, ry, a0 = 0, a1 = Math.PI * 2, n = 90) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
const camino = (pts) => { const p = new Path2D(); p.moveTo(...pts[0]); pts.slice(1).forEach((q) => p.lineTo(...q)); p.closePath(); return p; };
// hoja con nervadura fina
function hoja(x, y, ang, L, An, color = SALVIA, alfa = .55) {
  g.save(); g.translate(x, y); g.rotate(ang);
  const izq = bez([0, 0], [-An * 1.25, -L * .28], [-An * .7, -L * .72], [0, -L]), der = bez([0, -L], [An * .75, -L * .7], [An * 1.2, -L * .25], [0, 0]);
  const p = camino([...izq, ...der]);
  aguada(p, color, alfa, [-An, -L, An * 2, L], [[0, HONDO, color === ARENA ? 0 : .22], [.5, "255,255,255", .12], [1, color, .05]]);
  g.save(); g.clip(p);
  for (let i = 0; i < 90; i++) { const t = r(), lado = r() < .5 ? -1 : 1, y0 = -L * t; linea([[0, y0], [lado * An * .5, y0 - L * .05], [lado * An, y0 - L * .13]], color === ARENA ? "170,150,128" : HONDO, .08 + r() * .08, .7, 2); }
  g.restore();
  linea([...izq], color === ARENA ? "172,152,130" : HONDO, .45, 1.1); linea([...der], color === ARENA ? "172,152,130" : HONDO, .45, 1.1);
  linea(bez([0, 4], [3, -L * .3], [-3, -L * .6], [0, -L * .94]), "246,247,242", .9, 2.2, .4);
  for (let k = 1; k < 7; k++) for (const l of [-1, 1]) linea(bez([0, -L * k / 8], [l * An * .3, -L * k / 8 - L * .04], [l * An * .55, -L * k / 8 - L * .08], [l * An * .72, -L * k / 8 - L * .14], 12), "244,246,240", .6, 1, .4);
  g.restore();
}
