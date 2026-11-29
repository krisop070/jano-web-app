// Escenas pictóricas generadas en código: montañas en neblina, cielo con nubes, bandada de hojas,
// jardín con bokeh, loto y luna. Estilo acuarela (turbulencia + desplazamiento + desenfoque).
// Se calculan al compilar: el navegador recibe SVG estático.
// Todos los colores salen de tokens del sistema (var(--color-…)), nunca de valores sueltos.

export type Escena = "montanas" | "cielo" | "hojas" | "jardin" | "loto" | "luna";
export type Formato = "vertical" | "horizontal" | "cuadrado";

const TAMANOS: Record<Formato, [number, number]> = {
  vertical: [800, 1000],
  horizontal: [1600, 900],
  cuadrado: [1000, 1000],
};

type Parada = [offset: number, token: string, opacidad: number];

interface Contexto {
  W: number;
  H: number;
  azar: () => number;
  id: string;
}

interface Capas {
  defs: string;
  cuerpo: string;
}

const n = (v: number) => Math.round(v * 10) / 10;
const color = (token: string) => `var(--color-${token})`;

function aleatorio(semilla: number) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const paradas = (lista: Parada[]) =>
  lista.map(([o, t, op]) => `<stop offset="${o}" style="stop-color:${color(t)};stop-opacity:${op}"/>`).join("");

const lineal = (id: string, [x1, y1, x2, y2]: number[], lista: Parada[]) =>
  `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${paradas(lista)}</linearGradient>`;

const radial = (id: string, cx: number, cy: number, r: number, lista: Parada[]) =>
  `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${paradas(lista)}</radialGradient>`;

const relleno = (token: string, opacidad = 1) => `style="fill:${color(token)}" opacity="${opacidad}"`;

function filtros(id: string, semilla: number) {
  return (
    `<filter id="${id}-acuarela" x="-5%" y="-5%" width="110%" height="110%">` +
    `<feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="3" seed="${semilla}" result="r"/>` +
    `<feDisplacementMap in="SourceGraphic" in2="r" scale="22" xChannelSelector="R" yChannelSelector="G"/>` +
    `<feGaussianBlur stdDeviation="0.8"/></filter>` +
    `<filter id="${id}-bruma" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="28"/></filter>` +
    `<filter id="${id}-suave" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>` +
    `<filter id="${id}-nitido" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.7"/></filter>` +
    `<filter id="${id}-desenfoque" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="8"/></filter>` +
    `<filter id="${id}-papel"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${semilla}" stitchTiles="stitch"/>` +
    `<feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.15  0 0 0 0 0.17  0 0 0 0.55 0"/></filter>`
  );
}

// Hoja suave (sin contorno) que nace en (0,0) y apunta hacia +x.
const hojaSuave = (largo: number, curva = 0) => {
  const l = largo, w = largo * 0.2, c = curva * w;
  return `M0 0C${n(l * 0.25)} ${n(-w + c)} ${n(l * 0.7)} ${n(-w * 0.9 + c)} ${n(l)} ${n(c * 1.4)}C${n(l * 0.7)} ${n(w * 0.9 + c)} ${n(l * 0.25)} ${n(w + c)} 0 0Z`;
};

// ── Montañas en neblina (capas con perspectiva atmosférica) ──────────────────
function montanas({ W, H, azar, id }: Contexto): Capas {
  let defs = lineal(`${id}-cielo`, [0, 0, 0, 1], [[0, "petrol-100", 1], [0.55, "neutral-0", 1], [1, "green-100", 1]]);
  let cuerpo = `<rect width="${W}" height="${H}" fill="url(#${id}-cielo)"/>`;
  const m = Math.min(W, H);
  cuerpo += `<circle cx="${n(W * 0.7)}" cy="${n(H * 0.22)}" r="${n(m * 0.13)}" ${relleno("sand-100", 0.9)} filter="url(#${id}-bruma)"/>`;
  cuerpo += `<circle cx="${n(W * 0.7)}" cy="${n(H * 0.22)}" r="${n(m * 0.055)}" ${relleno("neutral-0", 0.95)}/>`;

  const capas = [
    { token: "petrol-200", op: 0.55, base: 0.5, alto: 0.3, picos: 4, ancho: [0.05, 0.1] },
    { token: "green-200", op: 0.65, base: 0.6, alto: 0.26, picos: 4, ancho: [0.06, 0.12] },
    { token: "petrol-300", op: 0.55, base: 0.7, alto: 0.24, picos: 3, ancho: [0.07, 0.14] },
    { token: "green-300", op: 0.8, base: 0.8, alto: 0.22, picos: 3, ancho: [0.08, 0.16] },
    { token: "green-500", op: 0.85, base: 0.94, alto: 0.2, picos: 2, ancho: [0.1, 0.18] },
  ];
  capas.forEach((k, i) => {
    defs += lineal(`${id}-c${i}`, [0, 0, 0, 1], [[0, k.token, k.op], [0.5, k.token, k.op * 0.6], [1, k.token, 0]]);
    const baseY = H * k.base;
    const picos = Array.from({ length: k.picos }, () => ({
      c: W * (-0.1 + azar() * 1.2),
      h: H * k.alto * (0.5 + azar() * 0.6),
      w: W * (k.ancho[0] + azar() * (k.ancho[1] - k.ancho[0])),
    }));
    const f1 = azar() * 6.28, f2 = azar() * 6.28;
    let d = "";
    for (let x = -20; x <= W + 20; x += W / 140) {
      let y = baseY;
      for (const p of picos) y -= p.h * Math.exp(-(((x - p.c) / p.w) ** 2));
      y -= H * 0.012 * Math.sin((x / W) * 14 + f1) + H * 0.006 * Math.sin((x / W) * 37 + f2);
      d += `${d ? "L" : "M"}${n(x)} ${n(y)}`;
    }
    const fondo = Math.min(H + 20, baseY + H * 0.24);
    d += `L${W + 20} ${n(fondo)}L-20 ${n(fondo)}Z`;
    cuerpo += `<path d="${d}" fill="url(#${id}-c${i})" filter="url(#${id}-acuarela)"/>`;
    cuerpo += `<ellipse cx="${n(W / 2)}" cy="${n(baseY + H * 0.03)}" rx="${n(W * 0.75)}" ry="${n(H * 0.05)}" ${relleno("neutral-0", 0.7)} filter="url(#${id}-bruma)"/>`;
  });

  // Aves lejanas
  for (let i = 0; i < 7; i++) {
    const x = W * (0.16 + azar() * 0.3), y = H * (0.26 + azar() * 0.1), s = m * (0.008 + azar() * 0.008);
    cuerpo += `<path d="M${n(x - s)} ${n(y)}Q${n(x - s / 2)} ${n(y - s * 0.6)} ${n(x)} ${n(y)}Q${n(x + s / 2)} ${n(y - s * 0.6)} ${n(x + s)} ${n(y)}" style="fill:none;stroke:${color("petrol-700")}" stroke-width="1.4" stroke-linecap="round" opacity="0.5"/>`;
  }
  return { defs, cuerpo };
}

// ── Cielo con nubes ─────────────────────────────────────────────────────────
function cielo({ W, H, azar, id }: Contexto): Capas {
  const defs = lineal(`${id}-fondo`, [0, 0, 0, 1], [[0, "petrol-300", 1], [0.6, "petrol-200", 1], [1, "petrol-100", 1]]);
  let cuerpo = `<rect width="${W}" height="${H}" fill="url(#${id}-fondo)"/>`;
  const m = Math.min(W, H);
  // Estelas finas
  for (let i = 0; i < 6; i++) {
    const y = H * (0.08 + azar() * 0.85), x = W * (azar() * 0.6);
    cuerpo += `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(W * (0.18 + azar() * 0.2))}" ry="${n(H * 0.01)}" ${relleno("neutral-0", 0.55)} filter="url(#${id}-nitido)"/>`;
  }
  const forma: [number, number, number][] = [[0, 0, 1], [0.9, -0.4, 0.85], [1.7, 0, 0.9], [-0.8, 0.15, 0.7], [2.4, 0.25, 0.65], [0.4, 0.45, 0.8], [1.3, 0.5, 0.75], [-0.2, -0.5, 0.6]];
  const nube = (cx: number, cy: number, esc: number) => {
    const R = m * 0.075 * esc;
    const circulos = forma.map(([dx, dy, r]) => `<circle cx="${n(cx + dx * R)}" cy="${n(cy + dy * R)}" r="${n(r * R)}"/>`).join("");
    return (
      `<g transform="translate(0 ${n(R * 0.25)})" ${relleno("petrol-200", 0.8)} filter="url(#${id}-suave)">${circulos}</g>` +
      `<g ${relleno("neutral-0", 0.96)} filter="url(#${id}-nitido)">${circulos}</g>`
    );
  };
  cuerpo += nube(W * 0.12, H * 0.12, 0.9);
  cuerpo += nube(W * 0.78, H * 0.32, 1.6);
  cuerpo += nube(W * 0.68, H * 0.6, 1.9);
  cuerpo += nube(W * 0.85, H * 0.86, 1.5);
  cuerpo += nube(W * 0.18, H * 0.88, 1.1);
  return { defs, cuerpo };
}

// ── Bandada de hojas (como los peces de las referencias) ────────────────────
function hojas({ W, H, azar, id }: Contexto): Capas {
  let defs = lineal(`${id}-fondo`, [0, 0, 0, 1], [[0, "sand-100", 1], [1, "neutral-0", 1]]);
  defs += lineal(`${id}-h1`, [0, 0, 1, 0], [[0, "petrol-300", 0.95], [1, "petrol-100", 0.9]]);
  defs += lineal(`${id}-h2`, [0, 0, 1, 0], [[0, "green-300", 0.95], [1, "green-100", 0.9]]);
  let cuerpo = `<rect width="${W}" height="${H}" fill="url(#${id}-fondo)"/>`;
  const m = Math.min(W, H);
  const p0 = [W * 1.05, H * 0.12], p1 = [W * 0.55, H * 0.25], p2 = [W * 0.6, H * 0.75], p3 = [W * -0.05, H * 0.95];
  const pt = (t: number) => {
    const u = 1 - t;
    return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]);
  };
  for (let i = 0; i < 34; i++) {
    const t = i / 33;
    const [x, y] = pt(t);
    const [xa, ya] = pt(Math.min(1, t + 0.01));
    const dir = (Math.atan2(ya - y, xa - x) * 180) / Math.PI;
    const disp = m * 0.14 * Math.sin(Math.PI * t) + m * 0.03;
    const px = x + (azar() - 0.5) * 2 * disp, py = y + (azar() - 0.5) * 2 * disp;
    const largo = m * (0.13 + azar() * 0.11);
    const lejana = azar() < 0.3;
    const g = azar() < 0.6 ? "h1" : "h2";
    cuerpo +=
      `<g transform="translate(${n(px)} ${n(py)}) rotate(${n(dir + 180 + (azar() - 0.5) * 50)})" opacity="${n(lejana ? 0.45 : 0.6 + azar() * 0.3)}" filter="url(#${id}-${lejana ? "desenfoque" : "nitido"})">` +
      `<path d="${hojaSuave(largo, (azar() - 0.5) * 0.8)}" fill="url(#${id}-${g})"/>` +
      `<path d="M${n(largo * 0.08)} 0L${n(largo * 0.85)} 0" style="fill:none;stroke:${color("neutral-0")}" stroke-width="1.2" opacity="0.45"/></g>`;
  }
  return { defs, cuerpo };
}

// ── Jardín con bokeh y una hoja de luz ──────────────────────────────────────
function jardin({ W, H, azar, id }: Contexto): Capas {
  const defs = lineal(`${id}-fondo`, [0, 0, 1, 1], [[0, "green-300", 1], [0.5, "green-200", 1], [1, "green-100", 1]]);
  let cuerpo = `<rect width="${W}" height="${H}" fill="url(#${id}-fondo)"/>`;
  const m = Math.min(W, H);
  cuerpo += `<path d="M${n(W * 0.75)} 0L${W} 0L${n(W * 0.55)} ${H}L${n(W * 0.3)} ${H}Z" ${relleno("neutral-0", 0.28)} filter="url(#${id}-bruma)"/>`;
  for (let i = 0; i < 18; i++) {
    const lejos = azar() < 0.5;
    cuerpo += `<circle cx="${n(W * azar())}" cy="${n(H * azar())}" r="${n(m * (0.02 + azar() * 0.04))}" ${relleno("neutral-0", n(0.25 + azar() * 0.3))} filter="url(#${id}-${lejos ? "desenfoque" : "suave"})"/>`;
  }
  const contorno = "M0 -8C-22 6-78-18-74-84C-70-140-24-150-10-192Q-5-210 0-228Q5-210 10-192C24-150 70-140 74-84C78-18 22 6 0-8Z";
  const esc = m / 380;
  cuerpo += `<g transform="translate(${n(W * 0.52)} ${n(H * 0.62)}) rotate(28) scale(${n(esc * 100) / 100})" filter="url(#${id}-suave)"><path d="${contorno}" ${relleno("neutral-0", 0.6)}/><path d="M0 -8L0 70" style="fill:none;stroke:${color("neutral-0")}" stroke-width="3" opacity="0.6"/></g>`;
  return { defs, cuerpo };
}

// ── Loto suave (como el orquídea de las referencias) ────────────────────────
function loto({ W, H, id }: Contexto): Capas {
  let defs = radial(`${id}-fondo`, 0.5, 0.55, 0.7, [[0, "sand-100", 1], [1, "neutral-0", 1]]);
  defs += lineal(`${id}-petalo`, [0, 1, 0, 0], [[0, "terracota-300", 0.9], [0.55, "terracota-100", 0.9], [1, "neutral-0", 0.95]]);
  defs += radial(`${id}-centro`, 0.5, 0.5, 0.5, [[0, "sand-300", 0.9], [1, "sand-100", 0]]);
  let cuerpo = `<rect width="${W}" height="${H}" fill="url(#${id}-fondo)"/>`;
  const S = Math.min(W, H) / 330;
  const cx = W / 2, cy = H * 0.64;
  cuerpo += `<ellipse cx="${n(cx)}" cy="${n(cy - 60 * S)}" rx="${n(150 * S)}" ry="${n(110 * S)}" ${relleno("terracota-100", 0.9)} filter="url(#${id}-bruma)"/>`;
  const petalo = (alto: number, ancho: number) =>
    `<path d="M0 0C${-ancho} ${n(-alto * 0.3)} ${n(-ancho * 0.7)} ${n(-alto * 0.82)} 0 ${-alto}C${n(ancho * 0.7)} ${n(-alto * 0.82)} ${ancho} ${n(-alto * 0.3)} 0 0Z" fill="url(#${id}-petalo)" style="stroke:${color("neutral-0")}" stroke-width="1.5" stroke-opacity="0.9"/>` +
    `<path d="M0 -6L0 ${n(-alto * 0.75)}" style="fill:none;stroke:${color("terracota-300")}" stroke-width="1" opacity="0.35"/>`;
  const filas: [number[], number, number][] = [[[-74, -46, 46, 74], 112, 30], [[-52, -20, 20, 52], 120, 36], [[-28, 28], 108, 40], [[0], 116, 38]];
  for (const [angulos, alto, ancho] of filas) {
    for (const a of angulos) cuerpo += `<g transform="translate(${n(cx)} ${n(cy)}) rotate(${a}) scale(${n(S * 100) / 100})" filter="url(#${id}-nitido)">${petalo(alto, ancho)}</g>`;
  }
  cuerpo += `<ellipse cx="${n(cx)}" cy="${n(cy - 14 * S)}" rx="${n(24 * S)}" ry="${n(14 * S)}" fill="url(#${id}-centro)"/>`;
  for (let i = 0; i < 3; i++) {
    const y = cy + (18 + i * 14) * S, a = (120 - i * 32) * S;
    cuerpo += `<path d="M${n(cx - a)} ${n(y)}Q${n(cx - a / 3)} ${n(y - 6 * S)} ${n(cx)} ${n(y)}T${n(cx + a)} ${n(y)}" style="fill:none;stroke:${color("petrol-200")}" stroke-width="2" opacity="0.7" filter="url(#${id}-nitido)"/>`;
  }
  return { defs, cuerpo };
}

// ── Luna creciente ──────────────────────────────────────────────────────────
function luna({ W, H, id }: Contexto): Capas {
  const m = Math.min(W, H);
  const cx = W / 2, cy = H * 0.5, r = m * 0.22;
  let defs = lineal(`${id}-fondo`, [0, 0, 0, 1], [[0, "petrol-100", 1], [1, "petrol-100", 0.7]]);
  defs += `<mask id="${id}-creciente"><rect width="${W}" height="${H}" fill="white"/><circle cx="${n(cx + r * 0.45)}" cy="${n(cy - r * 0.3)}" r="${n(r * 0.88)}" fill="black"/></mask>`;
  defs += radial(`${id}-sombra`, 0.35, 0.6, 0.6, [[0, "neutral-0", 1], [1, "petrol-100", 0.9]]);
  let cuerpo = `<rect width="${W}" height="${H}" ${relleno("neutral-0")}/><rect width="${W}" height="${H}" fill="url(#${id}-fondo)"/>`;
  cuerpo += `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r * 1.5)}" ${relleno("neutral-0", 0.55)} filter="url(#${id}-bruma)"/>`;
  cuerpo += `<g mask="url(#${id}-creciente)"><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" ${relleno("neutral-0", 0.6)} filter="url(#${id}-suave)"/><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r * 0.97)}" fill="url(#${id}-sombra)"/></g>`;
  return { defs, cuerpo };
}

const generadores: Record<Escena, (c: Contexto) => Capas> = { montanas, cielo, hojas, jardin, loto, luna };

export function escena(nombre: Escena, formato: Formato = "vertical", semilla = 1) {
  const [W, H] = TAMANOS[formato];
  const id = `p-${nombre}-${formato[0]}-${semilla}`;
  const { defs, cuerpo } = generadores[nombre]({ W, H, azar: aleatorio(semilla), id });
  const papel = `<rect width="${W}" height="${H}" filter="url(#${id}-papel)" opacity="0.35" style="mix-blend-mode:multiply"/>`;
  return {
    viewBox: `0 0 ${W} ${H}`,
    contenido: `<defs>${filtros(id, semilla)}${defs}</defs>${cuerpo}${papel}`,
  };
}
