// Motivos botánicos de Jano, generados en código.
// Cada civilización se evoca con una planta (ver docs/referencias.md).
// Se ejecuta al compilar: el navegador recibe SVG estático, sin JavaScript.
// Todo usa currentColor: el color lo decide quien lo usa, con un token.

export type Motivo = "olivo" | "laurel" | "bambu" | "loto" | "pipal" | "separador" | "hojarasca";

export const MOTIVOS: Motivo[] = ["olivo", "laurel", "bambu", "loto", "pipal", "separador", "hojarasca"];

type Punto = [number, number];
type Curva = [Punto, Punto, Punto, Punto];

interface Resultado {
  viewBox: string;
  contenido: string;
}

// Estilos de trazo comunes. vector-effect mantiene el grosor de línea fino
// aunque el SVG se escale mucho.
const LINEA = 'fill="none" stroke="currentColor" stroke-linecap="round" vector-effect="non-scaling-stroke"';
const RELLENO = (opacidad: number) =>
  `fill="currentColor" fill-opacity="${opacidad}" stroke="currentColor" stroke-width="1" stroke-linejoin="round" vector-effect="non-scaling-stroke"`;

// Aleatorio con semilla (mulberry32): la misma semilla siempre da la misma forma.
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

const n = (v: number) => Math.round(v * 10) / 10;

function punto(c: Curva, t: number): Punto {
  const u = 1 - t;
  const a = u * u * u, b = 3 * u * u * t, d = 3 * u * t * t, e = t * t * t;
  return [
    a * c[0][0] + b * c[1][0] + d * c[2][0] + e * c[3][0],
    a * c[0][1] + b * c[1][1] + d * c[2][1] + e * c[3][1],
  ];
}

// Ángulo (en grados) de la dirección de la curva en t.
function angulo(c: Curva, t: number): number {
  const u = 1 - t;
  const dx = 3 * u * u * (c[1][0] - c[0][0]) + 6 * u * t * (c[2][0] - c[1][0]) + 3 * t * t * (c[3][0] - c[2][0]);
  const dy = 3 * u * u * (c[1][1] - c[0][1]) + 6 * u * t * (c[2][1] - c[1][1]) + 3 * t * t * (c[3][1] - c[2][1]);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}

const trazoCurva = (c: Curva) =>
  `M${n(c[0][0])} ${n(c[0][1])}C${c.slice(1).map(([x, y]) => `${n(x)} ${n(y)}`).join(" ")}`;

// Hoja que nace en (0,0) y apunta hacia +x. "curva" la arquea (bambú caído).
function hoja(largo: number, ancho: number, curva = 0, opacidad = 0.14): string {
  const l = largo, w = ancho, c = curva * ancho;
  const contorno =
    `M0 0C${n(l * 0.22)} ${n(-w + c * 0.4)} ${n(l * 0.68)} ${n(-w * 0.85 + c)} ${n(l)} ${n(c * 1.3)}` +
    `C${n(l * 0.68)} ${n(w * 0.85 + c)} ${n(l * 0.22)} ${n(w + c * 0.4)} 0 0Z`;
  const nervio = `M${n(l * 0.04)} 0Q${n(l * 0.5)} ${n(c * 0.7)} ${n(l * 0.9)} ${n(c * 1.15)}`;
  return `<path d="${contorno}" ${RELLENO(opacidad)}/><path d="${nervio}" ${LINEA} stroke-width="0.75" stroke-opacity="0.7"/>`;
}

const colocar = (x: number, y: number, rot: number, escala: number, interior: string) =>
  `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${n(escala * 100) / 100})">${interior}</g>`;

// Hojas a lo largo de un tallo. pares=true: opuestas (olivo); false: alternas (laurel).
function hojasEnTallo(
  tallo: Curva,
  opciones: { cantidad: number; desde: number; hasta: number; largo: number; ancho: number; apertura: number; pares: boolean; azar: () => number },
): string {
  const { cantidad, desde, hasta, largo, ancho, apertura, pares, azar } = opciones;
  let salida = "";
  for (let i = 0; i < cantidad; i++) {
    const t = desde + ((hasta - desde) * i) / Math.max(1, cantidad - 1);
    const [x, y] = punto(tallo, t);
    const dir = angulo(tallo, t);
    const escala = 1 - 0.45 * t + (azar() - 0.5) * 0.12;
    const lados = pares ? [-1, 1] : [i % 2 === 0 ? -1 : 1];
    for (const lado of lados) {
      const abre = apertura + (azar() - 0.5) * 14;
      salida += colocar(x, y, dir + lado * abre, escala, hoja(largo, ancho, lado * (azar() - 0.5) * 0.4));
    }
  }
  // Hoja terminal en la punta.
  const [xf, yf] = punto(tallo, 1);
  salida += colocar(xf, yf, angulo(tallo, 1), 0.5, hoja(largo, ancho));
  return salida;
}

// Rama que sale del tallo principal en el punto t.
function brote(principal: Curva, t: number, resto: [Punto, Punto, Punto]): Curva {
  return [punto(principal, t), ...resto];
}

function olivo(semilla: number): Resultado {
  const azar = aleatorio(semilla);
  const tallo: Curva = [[70, 590], [150, 430], [70, 250], [300, 40]];
  const lateral = brote(tallo, 0.42, [[190, 330], [270, 320], [350, 250]]);
  const hojas = { largo: 72, ancho: 8.5, apertura: 42, pares: true, azar };
  // Aceitunas: pocas y pequeñas, cerca del tallo.
  const aceitunas = [0.3, 0.56, 0.62]
    .map((t) => {
      const [x, y] = punto(tallo, t);
      return `<ellipse cx="${n(x + 9)}" cy="${n(y + 6)}" rx="5.5" ry="7.5" transform="rotate(-25 ${n(x + 9)} ${n(y + 6)})" ${RELLENO(0.32)}/>`;
    })
    .join("");
  return {
    viewBox: "0 0 400 600",
    contenido:
      `<path d="${trazoCurva(tallo)}" ${LINEA} stroke-width="1.4"/>` +
      `<path d="${trazoCurva(lateral)}" ${LINEA} stroke-width="1.1"/>` +
      hojasEnTallo(tallo, { ...hojas, cantidad: 9, desde: 0.12, hasta: 0.93 }) +
      hojasEnTallo(lateral, { ...hojas, cantidad: 4, desde: 0.2, hasta: 0.85, largo: 58 }) +
      aceitunas,
  };
}

function laurel(semilla: number): Resultado {
  const azar = aleatorio(semilla);
  const tallo: Curva = [[60, 590], [90, 420], [200, 260], [330, 60]];
  const lateral = brote(tallo, 0.5, [[110, 300], [80, 220], [70, 130]]);
  const hojas = { largo: 66, ancho: 16, apertura: 48, pares: false, azar };
  return {
    viewBox: "0 0 400 600",
    contenido:
      `<path d="${trazoCurva(tallo)}" ${LINEA} stroke-width="1.4"/>` +
      `<path d="${trazoCurva(lateral)}" ${LINEA} stroke-width="1.1"/>` +
      hojasEnTallo(tallo, { ...hojas, cantidad: 12, desde: 0.1, hasta: 0.94 }) +
      hojasEnTallo(lateral, { ...hojas, cantidad: 5, desde: 0.18, hasta: 0.9, largo: 52, ancho: 13 }),
  };
}

function bambu(semilla: number): Resultado {
  const azar = aleatorio(semilla);
  const tallo: Curva = [[190, 600], [196, 420], [206, 220], [222, 10]];
  let salida = `<path d="${trazoCurva(tallo)}" ${LINEA} stroke-width="2.2"/>`;
  // Nudos del bambú.
  for (const t of [0.18, 0.38, 0.58, 0.78]) {
    const [x, y] = punto(tallo, t);
    salida += `<path d="M${n(x - 6)} ${n(y)}L${n(x + 6)} ${n(y - 1)}" ${LINEA} stroke-width="1.4"/>`;
  }
  // Ramitas con racimos de hojas largas y caídas, alternando lados.
  [0.38, 0.58, 0.78, 0.94].forEach((t, i) => {
    const [x, y] = punto(tallo, t);
    const lado = i % 2 === 0 ? 1 : -1;
    const rad = ((angulo(tallo, t) + lado * 55) * Math.PI) / 180;
    const fin: Punto = [x + Math.cos(rad) * 34, y + Math.sin(rad) * 34];
    salida += `<path d="M${n(x)} ${n(y)}Q${n((x + fin[0]) / 2)} ${n(y - 4)} ${n(fin[0])} ${n(fin[1])}" ${LINEA} stroke-width="1"/>`;
    const cantidad = 2 + Math.floor(azar() * 2);
    for (let k = 0; k < cantidad; k++) {
      const caida = lado > 0 ? 18 + k * 26 + azar() * 10 : 162 - k * 26 - azar() * 10;
      salida += colocar(fin[0], fin[1], caida, 0.85 + azar() * 0.25, hoja(96 + azar() * 34, 7 + azar() * 2.5, lado * (0.6 + azar() * 0.6)));
    }
  });
  return { viewBox: "0 0 400 600", contenido: salida };
}

function loto(): Resultado {
  // Pétalo que nace en (0,0) y apunta hacia arriba.
  const petalo = (alto: number, ancho: number, opacidad: number) =>
    `<path d="M0 0C${-ancho} ${n(-alto * 0.3)} ${n(-ancho * 0.7)} ${n(-alto * 0.82)} 0 ${-alto}C${n(ancho * 0.7)} ${n(-alto * 0.82)} ${ancho} ${n(-alto * 0.3)} 0 0Z" ${RELLENO(opacidad)}/>` +
    `<path d="M0 -8L0 ${n(-alto * 0.78)}" ${LINEA} stroke-width="0.75" stroke-opacity="0.6"/>`;
  const filas: [number[], number, number, number][] = [
    [[-72, -44, 44, 72], 112, 26, 0.08],
    [[-50, -18, 18, 50], 118, 32, 0.12],
    [[-26, 26], 104, 36, 0.16],
    [[0], 112, 34, 0.2],
  ];
  let salida = "";
  for (const [angulos, alto, ancho, opacidad] of filas) {
    for (const a of angulos) salida += `<g transform="translate(160 170) rotate(${a})">${petalo(alto, ancho, opacidad)}</g>`;
  }
  // Agua: tres trazos ondulados.
  const ondas = [[70, 250, 186], [100, 220, 198], [130, 190, 210]]
    .map(([x1, x2, y]) => `<path d="M${x1} ${y}Q${(x1 + x2) / 2 - 20} ${y - 5} ${(x1 + x2) / 2} ${y}T${x2} ${y}" ${LINEA} stroke-width="1" stroke-opacity="0.7"/>`)
    .join("");
  return { viewBox: "0 0 320 230", contenido: salida + ondas };
}

function pipal(): Resultado {
  // Hoja de higuera sagrada: forma de corazón con punta larga.
  const contorno =
    "M0 -8C-22 6-78-18-74-84C-70-140-24-150-10-192Q-5-210 0-228" +
    "Q5-210 10-192C24-150 70-140 74-84C78-18 22 6 0-8Z";
  // Medio ancho aproximado de la hoja a cada altura, para que los nervios no se salgan.
  const medioAncho = (y: number) => {
    const tabla: Punto[] = [[0, 30], [-30, 62], [-84, 74], [-140, 52], [-170, 26], [-200, 8]];
    for (let i = 1; i < tabla.length; i++) {
      const [y0, w0] = tabla[i - 1], [y1, w1] = tabla[i];
      if (y >= y1) return w0 + ((w1 - w0) * (y - y0)) / (y1 - y0);
    }
    return 4;
  };
  let nervios = `<path d="M0 -8Q-3 -110 0 -218" ${LINEA} stroke-width="1"/>`;
  for (let i = 0; i < 6; i++) {
    const y0 = -20 - i * 24;
    const yf = y0 - 32;
    const xf = medioAncho(yf) * 0.82;
    for (const lado of [-1, 1]) {
      nervios += `<path d="M0 ${y0}Q${n(lado * xf * 0.45)} ${n(y0 - 8)} ${n(lado * xf)} ${n(yf)}" ${LINEA} stroke-width="0.75" stroke-opacity="0.6"/>`;
    }
  }
  return {
    viewBox: "0 0 200 290",
    contenido:
      `<g transform="translate(100 250)"><path d="M0 -8L0 34" ${LINEA} stroke-width="1.4"/>` +
      `<path d="${contorno}" ${RELLENO(0.12)}/>${nervios}</g>`,
  };
}

function separador(semilla: number): Resultado {
  const azar = aleatorio(semilla);
  const tallo: Curva = [[12, 24], [180, 8], [420, 40], [588, 22]];
  let salida = `<path d="${trazoCurva(tallo)}" ${LINEA} stroke-width="1"/>`;
  const cantidad = 16;
  for (let i = 0; i < cantidad; i++) {
    const t = 0.06 + (0.88 * i) / (cantidad - 1);
    const [x, y] = punto(tallo, t);
    const lado = i % 2 === 0 ? -1 : 1;
    // Más grandes al centro, pequeñas en los extremos.
    const escala = 0.55 + 0.45 * Math.sin(Math.PI * t) + (azar() - 0.5) * 0.1;
    salida += colocar(x, y, angulo(tallo, t) + lado * 38, escala, hoja(22, 4, 0, 0.2));
  }
  return { viewBox: "0 0 600 48", contenido: salida };
}

// Hojas sueltas que viajan en bandada a lo largo de una curva (como los peces de las referencias).
function hojarasca(semilla: number): Resultado {
  const azar = aleatorio(semilla);
  const camino: Curva = [[20, 360], [180, 380], [360, 60], [580, 40]];
  let salida = "";
  const cantidad = 26;
  for (let i = 0; i < cantidad; i++) {
    const t = i / (cantidad - 1);
    const [x, y] = punto(camino, t);
    const dir = angulo(camino, t);
    // Desvío perpendicular: más disperso en el centro de la bandada.
    const dispersion = 70 * Math.sin(Math.PI * t) + 12;
    const rad = ((dir + 90) * Math.PI) / 180;
    const d = (azar() - 0.5) * 2 * dispersion;
    const px = x + Math.cos(rad) * d + (azar() - 0.5) * 20;
    const py = y + Math.sin(rad) * d;
    const ancha = azar() > 0.55;
    const escala = 0.45 + azar() * 0.7;
    const opacidad = n(0.1 + azar() * 0.22);
    salida += colocar(px, py, dir + (azar() - 0.5) * 110, escala, hoja(ancha ? 46 : 54, ancha ? 12 : 7, (azar() - 0.5) * 0.8, opacidad));
  }
  return { viewBox: "0 0 600 400", contenido: salida };
}

export function motivo(nombre: Motivo, semilla = 1): Resultado {
  switch (nombre) {
    case "olivo": return olivo(semilla);
    case "laurel": return laurel(semilla);
    case "bambu": return bambu(semilla);
    case "loto": return loto();
    case "pipal": return pipal();
    case "separador": return separador(semilla);
    case "hojarasca": return hojarasca(semilla);
  }
}

// SVG completo como texto (útil para exportar o revisar fuera del sitio).
export function svg(nombre: Motivo, semilla = 1): string {
  const { viewBox, contenido } = motivo(nombre, semilla);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" aria-hidden="true">${contenido}</svg>`;
}
