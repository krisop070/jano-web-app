// Suite clásico-botánica de Jano (Claude Design › "I · Suite completa, ordenada").
// 18 láminas con el papel igualado al de las tarjetas: se integran con mix-blend-mode: multiply, sin recortes.
// Pipal y Bambú se limpiaron (se quitó el texto de la lámina original).
import type { ImageMetadata } from "astro";
import dialogo from "../assets/suite/dialogo.jpg";
import lector from "../assets/suite/lector.jpg";
import busto from "../assets/suite/busto.jpg";
import libro from "../assets/suite/libro.jpg";
import pergamino from "../assets/suite/pergamino.jpg";
import columna from "../assets/suite/columna.jpg";
import muralla from "../assets/suite/muralla.jpg";
import egipto from "../assets/suite/egipto.jpg";
import taj from "../assets/suite/taj.jpg";
import chino from "../assets/suite/chino.jpg";
import templo from "../assets/suite/templo.jpg";
import pagoda from "../assets/suite/pagoda.jpg";
import loto from "../assets/suite/loto.jpg";
import olivo from "../assets/suite/olivo.jpg";
import bambu from "../assets/suite/bambu.jpg";
import pipal from "../assets/suite/pipal.jpg";
import hoja from "../assets/suite/hoja.jpg";
import sobre from "../assets/suite/sobre.jpg";

export const suite = {
  // 01 · Personajes
  dialogo, lector,
  // 02 · Escenas con disco, arco y hojas
  busto, libro, pergamino, columna,
  // 03 · Culturas y paisajes
  muralla, egipto, taj, chino, templo, pagoda,
  // 04 · Botánica
  loto, olivo, bambu, pipal, hoja,
  // 05 · Iconos
  sobre,
} satisfies Record<string, ImageMetadata>;

export type Pieza = keyof typeof suite;

// Recortes con fondo transparente (solo la planta), para decorar sobre cualquier fondo.
import recHoja from "../assets/recortes/hoja.webp";
import recOlivo from "../assets/recortes/olivo.webp";
import recPipal from "../assets/recortes/pipal.webp";
import recBambu from "../assets/recortes/bambu.webp";

export const recortes = { hoja: recHoja, olivo: recOlivo, pipal: recPipal, bambu: recBambu } satisfies Record<string, ImageMetadata>;
export type Recorte = keyof typeof recortes;

// Láminas botánicas con el fondo de arcos de papel, ya sin el papel blanco: transparencia real y bordes difuminados.
// Se funden con cualquier fondo claro sin multiply (no dependen del contexto de apilado).
import fHoja from "../assets/fondos/hoja.webp";
import fOlivo from "../assets/fondos/olivo.webp";
import fBambu from "../assets/fondos/bambu.webp";
import fPipal from "../assets/fondos/pipal.webp";
import fLoto from "../assets/fondos/loto.webp";

export const fondos = { hoja: fHoja, olivo: fOlivo, bambu: fBambu, pipal: fPipal, loto: fLoto } satisfies Record<string, ImageMetadata>;
export type Fondo = keyof typeof fondos;
