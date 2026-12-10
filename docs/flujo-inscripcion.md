# Jano · Flujo de inscripción

Código: `apps/web/src/scripts/inscripcion.ts`, `components/ui/ModalInscripcion.astro` y `FormularioContacto.astro`.

> **Importante:** todavía no hay servicio de envío (`PUBLIC_FORM_ENDPOINT` vacío). El sitio funciona en **modo demostración**:
> muestra "Datos enviados" pero **Jano no recibe nada**. No publicar a personas reales hasta conectarlo.

## Recorrido
```mermaid
flowchart TD
  A[Quiero inscribirme] -->|móvil y tablet| B[Modal: nombre y WhatsApp]
  A -->|escritorio, 1024 px o más| C[Formulario en Horarios y precio]
  B --> V{¿Datos válidos?}
  C --> V
  V -->|no| E[Error bajo el campo] --> V
  V -->|sí| S[Enviando…]
  S -->|falla| F[Aviso de error: reintentar o WhatsApp] --> S
  S -->|llega| R[Resumen: Datos enviados]
  R --> K[Agendar inicio]
  R --> W[Coordinar mi pago por WhatsApp]
  R --> G[Corregir]
  G -->|Cancelar o sin cambios| R
  G -->|Guardar cambios| S
  R -->|Inscribir a otra persona| A
```

## Pasos
1. **Formulario (un solo paso):** nombre completo y WhatsApp. Sobre el botón: día, hora, mensualidad y matrícula. Botón: "Pedir mi cupo". Si la persona cierra el modal sin enviar, al reabrirlo encuentra lo que había escrito (mientras no recargue la página).
2. **Validación (automática):** el botón está deshabilitado hasta que los dos datos son válidos. Los errores aparecen solos, y se van con un deslizamiento suave (el botón también se enciende y apaga gradualmente). Aparecen al salir del campo, tras 1,5 s sin escribir o enseguida si el dato ya no tiene arreglo. Cada campo admite solo lo suyo (el nombre, letras; el teléfono, números) y el teléfono se separa solo: 8888 8888. Reglas: nombre de 3 letras o más, sin números; 8 dígitos de Nicaragua (empiezan en 2, 5, 7 u 8), con o sin +505. Si el número no es válido, el error ofrece escribir por WhatsApp a quien tiene un número de otro país.
3. **Resumen:** saludo con el nombre, qué sigue y las acciones.

## Estados del sitio
| Lugar | Sin enviar | Datos enviados |
|---|---|---|
| Botones "Quiero inscribirme" (menú, portada, secciones, footer) | "Quiero inscribirme" | "Ver mi inscripción": abre el resumen (también en escritorio) |
| Barra inferior (móvil) | Curso y datos · "Quiero inscribirme" | "✓ Datos enviados · Te escribimos por WhatsApp." · "Ver" |
| Formulario de escritorio | Campos | Resumen en el mismo lugar |
| "Cómo funciona" | Sin etiquetas | Pasos 1 y 2 "Hecho" y paso 3 "En curso" (mismas píldoras que el resumen); hechos: círculo verde con check e hilo verde; en curso: borde petróleo con reloj; pendiente: borde gris |
| WhatsApp de portada, tarjeta, secciones y formulario | Mensaje de consulta | "Hola, soy {nombre}. Acabo de dejar mis datos para el horario: {horario}. Quiero coordinar el pago." |
| WhatsApp del footer y panel de preguntas | Mensaje general | Sin cambio |
| Certificado de muestra | Nombre que se escriba | Se rellena con el nombre enviado |

Todos los botones, incluido el del encabezado, hacen lo mismo: en escritorio y sin datos enviados llevan al formulario de "Horarios y precio"; en móvil y tablet abren el modal. En páginas sin ese formulario (Sobre Jano) abren el modal.

## Pantalla de éxito (modal y formulario de escritorio)
Lámina "sello" (sello de cera verde con check, aguada y lápiz) + "¡Listo, {nombre}! Datos enviados" (el paso "Tu primera clase" incluye la hora, y el resumen del modal, el nombre completo) + seguimiento de 4 pasos + acciones.

| Paso | Estado | Con convocatoria abierta | Sin convocatoria (aviso) |
|---|---|---|---|
| 1 | Hecho | Datos enviados | Datos enviados |
| 2 | En curso | Te escribimos por WhatsApp (y explicamos cómo pagar) | Te avisamos cuando abra el próximo grupo |
| 3 | Pendiente | Pagás y confirmás tu cupo (muestra el total: matrícula + primer mes) | Pagás y confirmás tu cupo |
| 4 | Pendiente | Tu primera clase (día y fecha de la convocatoria) | Fecha por confirmar |

- **Solo es "Hecho" lo que el sitio sabe** (los datos enviados). Nunca se marca "confirmado" ni "pagado": a Jano todavía no le llega el formulario y el sitio no recibe respuesta de nadie. Si en la fase 2 el sistema administrativo registra confirmación y pagos, el seguimiento se alimenta de ahí.
- Estado por icono, etiqueta ("Hecho", "En curso") y `aria-current="step"`, no solo por color.
- Acciones: "Coordinar mi pago" (abre WhatsApp) es el botón principal (sin convocatoria dice "Escribir por WhatsApp"; en el modal de escritorio va a la derecha); "Agendar inicio" y "Corregir mis datos" van como texto; "Inscribir a otra persona" queda discreto, precedido de la nota "Tu inscripción sigue guardada. Para otra persona necesitás otro número de WhatsApp." (el botón solo limpia lo que recuerda el navegador; no borra nada de la hoja).
- Plazo de respuesta: **el mismo día** (confirmado). Se dice bajo el título del formulario, en la pantalla de éxito y en el paso "Te escribimos por WhatsApp".
- **El cupo se confirma al pagar** la matrícula y el primer mes. Ningún texto debe sugerir que queda confirmado antes.
- Cómo se paga: en la sede (efectivo o tarjeta) o por transferencia. **Los números de cuenta no se publican**: se envían por WhatsApp. No hay fecha límite de pago.
- Para darse de baja: "¿No vas a poder? Avisanos por WhatsApp" abre el mensaje ya escrito, con nombre y código. El sitio no cancela nada por sí solo.

En el modal, el contenido se desvanece sobre el pie para indicar que hay más abajo.

En móvil (hasta 479 px) la pantalla de éxito del modal sube unos 16 px (el sello trae aire transparente arriba) y los pasos llevan 12 px más de margen arriba y abajo, para que no se peguen al código ni al resumen.

## Código de inscripción
La pantalla de éxito muestra "Tu código: J-0001" (chip bajo el texto) y el mensaje de WhatsApp lo incluye ("Mi código es J-0001"). Lo asigna la hoja. Junto al chip hay un tooltip (i) que explica: "mencionalo cuando nos escribas por WhatsApp". Si el servicio no lo devuelve (modo demostración o número ya registrado) no aparece nada, ni chip ni ícono; en el duplicado no se muestra el código para que nadie lo vea escribiendo un número ajeno. Se guarda junto a la inscripción en el navegador, así "Ver mi inscripción" lo vuelve a mostrar.

## Deshacer "Inscribir a otra persona"
Al tocar "Inscribir a otra persona" el formulario queda limpio y aparece un **toast** claro (tarjeta blanca): la lámina `deshacer` (aguada y lápiz), "**Formulario limpio**" con la línea "Ya podés inscribir a otra persona." y "Deshacer" como **acción de texto** (color de enlace, sin subrayado ni contorno, como los demás enlaces de acción). Entra con un pequeño ascenso y un **hilo de color de acento** en el borde inferior se va recogiendo durante los 15 s; con `prefers-reduced-motion` solo aparece con un fundido y sin hilo. Deshacer devuelve lo que recordaba el navegador (datos, token y código) y vuelve a la pantalla de éxito. Se cierra solo a los 15 s o apenas la persona empieza a escribir otra inscripción.

**Posición:** nunca tapa la acción principal ni el texto del pie.
- Página: abajo y centrado; en móvil se sube para quedar sobre la barra de inscripción fija.
- Modal: vive dentro del propio `<dialog>` (si no, quedaría detrás) y se apoya justo encima del pie (horario, precio y botón). La altura se mide al abrirlo, porque cambia con el ancho y el texto.

No toca la hoja: solo restaura el almacenamiento del navegador. Estilos globales en `styles/jano.css`; la imagen llega por la plantilla `template[data-toast-icono]` del modal.

## Número ya registrado
Un mismo WhatsApp se registra una sola vez por convocatoria. Si ya estaba, la pantalla de éxito dice "¡Hola de nuevo, {nombre}! Ya estás registrado" (sin ID; "Corregir" se oculta porque sin token la corrección no se aplicaría: se resuelve por WhatsApp). Si al **corregir** el número nuevo ya es de otra inscripción, aparece un aviso y no se cambia nada.

## Si falla el envío
Sin conexión, el aviso lo dice ("No tenés conexión a internet") en vez del mensaje genérico.
El aviso incluye un enlace a WhatsApp con el mensaje ya escrito (nombre, horario y número), para no perder la inscripción.

## Corregir
- Los campos aparecen rellenos; el botón dice "Guardar cambios" y aparece "Cancelar".
- "Cancelar" descarta y vuelve al resumen. Guardar sin cambios no reenvía.
- Guardar con cambios **vuelve a enviar**: el servicio futuro debe tratarlo como actualización, no como inscripción nueva.

## Memoria
- Se guarda en el navegador (`localStorage`, clave `jano:inscripcion`): nombre, WhatsApp, horario, tipo y fecha de inicio. Aparte, `jano:nombre` para el certificado.
- Vale hasta el final del día en que empieza el curso (hora de Managua) o hasta que cambie la fecha de la convocatoria.
- Es por dispositivo: en otro teléfono o al borrar datos del navegador, vuelve a "Quiero inscribirme".
- "Borrar…" limpia solo el navegador; **no avisa a Jano**.

## Sin convocatoria abierta (tipo "aviso")
Los botones dicen "Quiero que me avisen", no hay botón de calendario y el mensaje promete avisar cuando abra el próximo grupo.
El estado se conserva hasta que se publique una convocatoria nueva.

## Aviso de otro día (oculto)
**No se muestra** (`ofrecerOtroDia = false` en `content/curso.ts`): los instructores son voluntarios y el día del grupo depende de su disponibilidad. Si algún día se activa, funciona así:

Bajo el horario de la ficha: "¿No podés los martes? Te avisamos de otro día" (`AvisoOtroDia.astro`). Se despliega ahí mismo: elegir día, nombre, WhatsApp y "Avisame".
- Se envía con `tipo: "aviso"`, el horario elegido y **sin** convocatoria ni token: en la hoja queda como "sin convocatoria" y no bloquea una inscripción posterior con el mismo número.
- No cambia los botones del sitio ni cuenta como conversión. Se oculta a quien ya envió su inscripción.

## Agendar inicio
Un solo botón. iPhone y Mac: archivo `.ics` (Calendario de Apple). Android y computadoras: Google Calendar con el evento rellenado.
Es solo la primera clase, no la serie semanal.

## Para conectar el envío
`POST` JSON a `PUBLIC_FORM_ENDPOINT`: `{ nombre, whatsapp: "+505########", horario, tipo }`. Cualquier respuesta que no sea correcta muestra el aviso de error.
La conversión de analítica se registra solo la primera vez.
