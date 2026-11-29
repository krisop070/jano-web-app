// ── Meandro griego en un círculo perfecto (así gira sin deformarse ni cortarse) ──
// Cada módulo: un gancho en espiral que nace del riel interior; y = 0 es el borde exterior, y = 1 el interior.
export function meandro(modulos: number, rExt: number, rInt: number, c = 250): string {
  const gancho: [number, number][] = [[0.12, 1], [0.12, 0.2], [0.82, 0.2], [0.82, 0.8], [0.36, 0.8], [0.36, 0.44], [0.6, 0.44], [0.6, 0.6]];
  const punto = (u: number, y: number) => {
    const a = (u / modulos) * Math.PI * 2 - Math.PI / 2, r = rExt - y * (rExt - rInt);
    return `${(c + Math.cos(a) * r).toFixed(2)} ${(c + Math.sin(a) * r).toFixed(2)}`;
  };
  let d = "";
  for (let k = 0; k < modulos; k++) {
    gancho.forEach(([x, y], j) => {
      if (j === 0) { d += `M${punto(k + x, y)}`; return; }
      const [px, py] = gancho[j - 1];
      // Los tramos horizontales siguen la curva: se subdividen.
      const pasos = Math.max(1, Math.round(Math.abs(x - px) * 12));
      for (let t = 1; t <= pasos; t++) d += `L${punto(k + px + (x - px) * (t / pasos), py + (y - py) * (t / pasos))}`;
    });
  }
  const circulo = (r: number) => `M${c - r} ${c}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  return d + circulo(rExt) + circulo(rInt);
}
