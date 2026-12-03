// arcos muy pálidos
const a1 = new Path2D(); a1.moveTo(170, 900); a1.bezierCurveTo(170, 650, 340, 560, 470, 560); a1.bezierCurveTo(630, 560, 760, 690, 760, 900); aguada(a1, GRIS, .07, [170, 560, 590, 340]);
const a2 = new Path2D(); a2.arc(620, 360, 220, 0, 7); aguada(a2, GRIS, .06, [400, 140, 440, 440]);
// corriente de aire: cinta de aguada que adelgaza en las puntas, con hilos de lápiz y una espiral al final
function corriente(tramos, ancho, color = SALVIA) {
  const pts = tramos.flatMap((t) => bez(...t, 70));
  const n = pts.length, izq = [], der = [];
  pts.forEach((p, i) => {
    const q = pts[Math.min(n - 1, i + 1)], o = pts[Math.max(0, i - 1)];
    const dx = q[0] - o[0], dy = q[1] - o[1], m = Math.hypot(dx, dy) || 1;
    const t = i / (n - 1), w = ancho * Math.pow(Math.sin(Math.PI * Math.min(.97, t * .85 + .06)), .8) * (1 - t * .55);
    izq.push([p[0] - dy / m * w / 2, p[1] + dx / m * w / 2]); der.push([p[0] + dy / m * w / 2, p[1] - dx / m * w / 2]);
  });
  const forma = camino([...izq, ...der.reverse()]);
  aguada(forma, color, .42, [0, 0, 900, 900]);
  g.save(); g.clip(forma);
  for (let i = 0; i < 260; i++) { const k = Math.floor(r() * (n - 14)), off = j(ancho * .8); linea(pts.slice(k, k + 12).map((p) => [p[0], p[1] + off]), r() < .55 ? HONDO : "250,250,246", .1 + r() * .14, .9, .8); }
  g.restore();
  linea(izq, HONDO, .42, 1.1, .8); linea(der, HONDO, .3, .9, .8);
  linea(pts.map((p) => [p[0], p[1] + ancho * .55]), SALVIA, .35, 1.2, .6);
  linea(pts.slice(0, Math.floor(n * .7)).map((p) => [p[0] + 18, p[1] - ancho * .75]), SALVIA, .25, 1, .6);
}
corriente([[[50,370],[210,270],[360,450],[540,380]], [[540,380],[690,320],[735,150],[620,140]], [[620,140],[535,135],[525,250],[610,255]], [[610,255],[665,255],[672,195],[630,195]]], 46);
corriente([[[95,545],[300,450],[470,640],[660,540]], [[660,540],[790,470],[865,540],[805,610]], [[805,610],[745,665],[680,600],[735,565]], [[735,565],[765,550],[785,580],[762,592]]], 52, LUZ);
corriente([[[150,705],[285,640],[400,770],[530,705]], [[530,705],[620,660],[665,705],[635,750]], [[635,750],[600,790],[548,750],[585,722]]], 36);
hoja(215, 285, 1.15, 130, 33); hoja(455, 560, 1.85, 112, 28, ARENA, .45); hoja(755, 360, .7, 140, 36); hoja(330, 820, 1.35, 118, 30); hoja(395, 235, 2.2, 80, 20);
for (let i = 0; i < 90; i++) { g.fillStyle = rgba(r() < .7 ? SALVIA : ARENA, .15 + r() * .2); g.beginPath(); g.arc(90 + r() * 720, 160 + r() * 650, .8 + r() * 1.8, 0, 7); g.fill(); }
