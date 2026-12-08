# Ilustración "Aguada y lápiz"

Láminas pequeñas que acompañan una frase y representan una idea. Mismo acabado que las láminas botánicas del sitio.
Son decorativas: no llevan información ni texto (`alt=""`).

En Figma: UI kit › Styles & Foundations › **Ilustración aguada** (nodo `132:697`), componentes `Aguada/*`.

## Láminas actuales

| Lámina | Idea | Dónde se usa | Componente |
|---|---|---|---|
| `taza` | Café antes de clase | Polaroid "Cuando llegás" | `ui/Taza.astro` |
| `aire` | Bajar el ritmo | Polaroid "Una pausa en tu semana" (flota apenas) | `ui/Aire.astro` |
| `idea` | Una idea que crece (bombilla con brote) | Polaroid "Tu clase" | `ui/Idea.astro` |
| `gente` | Conversación y lazos | Polaroid "Gente con quien conectar" | `ui/Gente.astro` |
| `espejo` | Conocerse (petróleo) | Qué se estudia (sello de 5rem), tema 1 | `sections/Clase.astro` |
| `tazas` | Convivir (terracota) | Qué se estudia (sello de 5rem), tema 2 | `sections/Clase.astro` |
| `lampara` | Sabiduría de muchas culturas (ámbar) | Qué se estudia (sello de 5rem), tema 3 | `sections/Clase.astro` |
| `brujula` | Vivir con sentido (verde) | Qué se estudia (sello de 5rem), tema 4 | `sections/Clase.astro` |
| `sello-exito` | Datos enviados (sello de cera verde con un check, sobre una carta) | Pantalla de éxito de la inscripción (modal y formulario) | `ui/SelloExito.astro` |
| `deshacer` | Flecha pintada a pincel que gira hacia atrás, con dos hojas (petróleo). Sin arcos de fondo y ampliada para leerse a 3rem | Toast "Formulario limpio · Deshacer" | `template[data-toast-icono]` en `ui/ModalInscripcion.astro` |
| `mesa` | Mesa de estudio (estilo suite) | Sin usar | — |
| `puerta` | Puerta entreabierta (estilo suite) | Sin usar | — |

Archivos: `apps/web/src/assets/fondos/<nombre>.webp` (900×900, fondo transparente).

## El estilo

- **Soporte:** lienzo cuadrado transparente; el sujeto al centro, con aire alrededor.
- **Fondo:** dos arcos muy pálidos (medio arco abajo y círculo arriba a un lado), gris al 6–7 %.
- **Color:** salvia como principal; arena solo como acento. Nada saturado ni negro.
- **Materia:** aguada irregular en capas, con claros y oscuros. Nunca relleno plano.
- **Línea:** lápiz fino (1–1,5 px a 900 px), con temblor leve y a veces doble.
- **Volumen:** luz arriba a la izquierda; sombra a la derecha con rayado suave. Grano y salpicado discretos.
- **Botánica:** casi siempre una hoja o ramita con nervadura clara, que la une a la suite.
- **Evitar:** aspecto de icono o caricatura (los primeros intentos en SVG plano se descartaron por eso), caras, colores vivos, sombras duras, texto.

## Pigmentos

Son de la ilustración, no de la interfaz: no son tokens.

| Nombre en el código | rgb | Uso |
|---|---|---|
| `SALVIA` | 128 146 134 | Aguada principal |
| `HONDO` | 88 105 96 | Trazo y sombra |
| `LUZ` | 176 188 178 | Luces y superficies |
| `ARENA` | 208 190 168 | Acento cálido |
| `GRIS` | 170 170 164 | Arcos del fondo |

## Variante con acento

Cuando una serie necesita distinguir temas (como "Qué se estudia"), cada lámina usa un color de acento
(petróleo `62 118 134`, terracota `184 112 90`, ámbar `198 152 78`, verde `92 140 108`) en el sujeto, junto a arena y salvia.
Los **arcos del fondo** van en un tinte muy claro del acento (casi gris, alfa 0,06): con el color saturado se ven pesados.

## Variante "suite clásico-botánica"

Como las láminas de `assets/suite` (p. ej. `columna`): filete dorado en arco, panel claro detrás, disco terracota
descentrado, objeto con volumen (piedra, madera) y ramas de hoja petróleo con nervio claro. Colores plenos y grano fino.
Los colores salen **siempre de los tokens**: en las láminas están en `T["familia-tono"]` (p. ej. `T["petrol-700"]`),
que `pintar.mjs` lee de `tokens.css`. Ejemplo: `tools/ilustraciones/laminas/mesa.js`.

## Cómo se pinta

Con código (canvas 2D en Chrome sin ventana), sin servicios externos. Azar con semilla fija: misma lámina, mismo resultado.

```
tools/ilustraciones/
  pinceles.js        lienzo, pigmentos y herramientas
  laminas/<n>.js     una lámina por archivo
  pintar.mjs         genera los .webp
```

```sh
node tools/ilustraciones/pintar.mjs            # todas
node tools/ilustraciones/pintar.mjs taza       # una
node tools/ilustraciones/pintar.mjs taza --salida /tmp   # sin pisar la del sitio
```

Herramientas de `pinceles.js`:

- `aguada(forma, color, alfa, [x,y,ancho,alto], degradado?)`: relleno de acuarela recortado a un `Path2D`.
- `linea(puntos, color, alfa, ancho, temblor)`: trazo de lápiz.
- `bez(p0,p1,p2,p3,n)`, `elip(cx,cy,rx,ry,a0,a1,n)`: puntos de curvas y elipses.
- `camino(puntos)`: forma cerrada.
- `hoja(x, y, ángulo, largo, ancho, color, alfa)`: hoja con fibras, nervio y venas.
- `r()`, `j(a)`: azar fijo y temblor.

Orden de pintado: arcos → formas con aguada y degradado luz/sombra → rayado (alfa 0,05–0,14) → contornos
(alfa 0,4–0,6) → hojas → detalles (vapor, rayos o espirales en capas: ancha y tenue, luego fina) → salpicado.

## Sumar una lámina

1. Elegir un objeto simple que represente la idea y se reconozca a 112 px.
2. Crear `tools/ilustraciones/laminas/<nombre>.js` (partir de la más parecida).
3. Pintar, mirar el `.webp` y ajustar. Compararla con las demás.
4. Crear `ui/<Nombre>.astro` (copiar `ui/Taza.astro`): ancho 7rem móvil / 11rem escritorio, opacidad 0,9.
   En las polaroids, sumar el valor a `deco` en `content/curso.ts` y a la condición en `sections/Curso.astro`.
5. Verificarla en la sección, en móvil.
6. Subirla a Figma como `Aguada/<Nombre>` (**en PNG**: el webp no se dibuja en el lienzo) y sumarla a la tabla.
