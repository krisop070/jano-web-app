# Jano · Flujo de inscripción

Qué pasa desde que alguien toca "Quiero inscribirme" hasta que Jano recibe sus datos, y cómo se ve cada estado.

- **Código:** `apps/web/src/scripts/inscripcion.ts`, `components/ui/ModalInscripcion.astro`, `FormularioContacto.astro`, `CamposContacto.astro` y `PasosInscripcion.astro`.
- **Figma:** [Flujo de inscripción · estados](https://www.figma.com/design/SCzhnXrkHeMSnKuMUpzvt7/?node-id=179-114) (los números de las pantallas son los de este documento).

## Lo que está definido
| Tema | Decisión |
|---|---|
| Qué pide el formulario | Solo nombre completo y número de WhatsApp. |
| Plazo de respuesta | **El mismo día**, por WhatsApp. |
| Cuándo queda confirmado el cupo | **Al pagar** la matrícula y el primer mes. Ningún texto puede sugerir que queda confirmado antes. |
| Cómo se paga | En la sede (efectivo o tarjeta) o por transferencia. No hay fecha límite. |
| Cuentas bancarias | **No se publican.** Se envían por WhatsApp. |
| Día del grupo | No se ofrecen otros días: los instructores son voluntarios. |
| Números de otro país | El formulario solo acepta números de Nicaragua; el resto escribe por WhatsApp. |
| Inscripciones repetidas | Un WhatsApp se registra una sola vez por convocatoria. |
| Tono | Voseo, salvo "Escríbenos". |

## Recorrido
```mermaid
flowchart TD
  A[Quiero inscribirme] -->|móvil y tablet| B[Ventana: nombre y WhatsApp]
  A -->|escritorio, 1024 px o más| C[Formulario en Horarios y precio]
  B --> V{¿Datos válidos?}
  C --> V
  V -->|no| E[Error bajo el campo] --> V
  V -->|sí| S[Enviando…]
  S -->|falla o no hay internet| F[Aviso: reintentar o WhatsApp] --> S
  S -->|número ya registrado| D[Ya estás en la lista]
  S -->|llega| R[Datos enviados]
  R --> W[Coordinar mi pago por WhatsApp]
  R --> K[Agendar inicio]
  R --> G[Corregir]
  G -->|Cancelar o sin cambios| R
  G -->|Guardar cambios| S
  R -->|Inscribir a otra persona| L[Formulario limpio, 15 s para deshacer]
  L -->|Deshacer| R
```

## Por dónde se entra
Todos los botones "Quiero inscribirme" hacen lo mismo, incluido el del encabezado:

| Pantalla | Qué pasa |
|---|---|
| Móvil y tablet | Se abre una ventana a pantalla completa. |
| Escritorio (1024 px o más), sin datos enviados | La página baja hasta "Horarios y precio" y el cursor queda en el nombre. |
| Páginas sin ese formulario (Sobre Jano, 404) | Se abre la ventana. |
| Cualquier tamaño, con datos ya enviados | El botón dice "Ver mi inscripción" y abre la ventana con el resumen. |

Si la persona cierra la ventana sin enviar, al volver a abrirla encuentra lo que había escrito (mientras no recargue la página).

## El formulario
Título "Dejanos tus datos". Debajo: "Te escribimos el mismo día. Tu cupo se confirma al pagar." y "No te compromete a pagar." Sobre el botón se repiten día, hora, mensualidad y matrícula.

| Campo | Qué deja escribir | Qué exige |
|---|---|---|
| Nombre completo | Letras, espacios, guiones, apóstrofos y puntos | 3 letras o más |
| Número de WhatsApp (+505 fijo) | Solo números; se separan solos: `8888 8888` | 8 dígitos que empiecen en 2, 5, 7 u 8 |

### Estados del formulario
| # | Estado | Cómo se ve | Botón |
|---|---|---|---|
| 1 | Vacío | Ejemplos en gris dentro de los campos y ayuda bajo el teléfono: "8 dígitos. Te escribimos a este número." | "Pedir mi cupo", apagado |
| 2 | Con errores | Rótulo y borde rojos; bajo el campo, un círculo "!" con el mensaje | Apagado |
| 3 | Válido | Sin errores | Encendido |
| 4 | Enviando | Igual que el válido | "Enviando…", bloqueado |
| 5 | Falló el envío | Caja rosada sobre el pie, con enlace a WhatsApp. Lo escrito se conserva | Encendido, para reintentar |
| 6 | Sin internet | La misma caja, con su propio mensaje | Encendido |

### Cuándo aparecen y se van los errores
No hace falta tocar el botón. Un error aparece:
- al salir del campo,
- tras 1,5 s sin escribir,
- enseguida, si el dato ya no tiene arreglo (8 dígitos que no forman un teléfono),
- al presionar Enter.

Se va apenas el dato es válido, con un deslizamiento suave. Con "reducir movimiento" activado, desaparece sin animación. Los lectores de pantalla anuncian cada error una sola vez.

### Mensajes
| Situación | Texto | Enlace |
|---|---|---|
| Nombre incompleto | Escribí tu nombre completo. | |
| Teléfono vacío | Escribí tu número de WhatsApp. | |
| Teléfono inválido | Revisá el número: son 8 dígitos, como 8888 8888. | ¿Es de otro país? Escríbenos |
| Falló el envío | No pudimos enviar tus datos. Probá de nuevo o mandalos por WhatsApp. | Enviar mis datos por WhatsApp |
| Sin internet | No tenés conexión a internet. Revisá tu señal y probá de nuevo. | Enviar mis datos por WhatsApp |
| Al corregir, el número es de otra inscripción | Ese número ya está en otra inscripción. Si es tuyo, escríbenos por WhatsApp y lo resolvemos. | Escribir por WhatsApp |

El servicio tiene 20 segundos para responder; si no, se muestra "Falló el envío". Los enlaces abren WhatsApp con el mensaje ya escrito (nombre, horario y número), para no perder la inscripción.

## Después de enviar

### 7 · Datos enviados
De arriba hacia abajo, en móvil:

1. Sello verde y título "¡Listo, {nombre}! Datos enviados".
2. "Te escribimos el mismo día por WhatsApp. Tu cupo se confirma cuando pagás."
3. "Tu código: J-0001", con un ícono (i) que explica: "Es tu número de inscripción. Mencionalo cuando nos escribas por WhatsApp y te damos seguimiento más rápido."
4. Seguimiento de 4 pasos y, bajo "Tu primera clase", "Agendar inicio en mi calendario".
5. Resumen: nombre, teléfono (con "Corregir"), dirección y precios ("C$ 850 / mes" y debajo "Matrícula C$ 370 · pago único").
6. "¿No vas a poder? Avisanos por WhatsApp".
7. "Inscribir a otra persona".

Fijo abajo: **"Coordinar mi pago"** (botón principal, abre WhatsApp).

Mensaje que lleva "Coordinar mi pago": *"Hola, soy {nombre}. Acabo de dejar mis datos para el horario: {horario}. Mi código es J-0001. Quiero coordinar el pago."*

### El seguimiento
| Paso | Estado | Título | Detalle |
|---|---|---|---|
| 1 | Hecho (círculo verde con check) | Datos enviados | Dejaste tu nombre y tu WhatsApp. |
| 2 | En curso (anillo petróleo) | Te escribimos por WhatsApp | El mismo día, para coordinar tu pago. |
| 3 | Pendiente (círculo gris) | Pagás y confirmás tu cupo | C$ 1,220 (matrícula + primer mes). En la sede o por transferencia: te enviamos la cuenta por WhatsApp. |
| 4 | Pendiente | Tu primera clase | Día, fecha y hora de la convocatoria |

**Solo es "Hecho" lo que el sitio sabe:** que los datos se enviaron. El sitio no se entera de si ya les respondieron o si pagaron. Cuando exista la app administrativa, el seguimiento podrá alimentarse de ahí.

El estado se comunica con ícono y etiqueta, no solo con color.

### 11 · En escritorio
La ventana usa dos columnas y entra sin desplazarse: **resumen a la izquierda**, confirmación y pasos a la derecha, con "Coordinar mi pago" abajo a la derecha. "Agendar inicio" va bajo "Tu primera clase".

El formulario de "Horarios y precio" muestra el éxito en su mismo lugar: los pasos con "Agendar inicio" bajo "Tu primera clase", el resumen en una línea (nombre · teléfono · horario) y "Corregir mis datos".

### 8 · Número ya registrado
Título "¡Hola de nuevo, {nombre}! Ya estás en la lista" y "Si todavía no te escribimos, escríbenos por WhatsApp."

**No muestra código ni "Corregir"**, a propósito: así nadie puede ver o cambiar una inscripción escribiendo un número ajeno. Se resuelve por WhatsApp.

### 9 · Corregir
Los campos llegan rellenos y el pie muestra "Cancelar" y "Guardar cambios".
- "Cancelar" o guardar sin cambios vuelve al resumen sin enviar nada.
- Guardar con cambios actualiza la misma fila de la hoja; no crea otra.

### 10 · Inscribir a otra persona
Limpia el formulario y aparece un aviso: "**Formulario limpio** · Ya podés inscribir a otra persona. · **Deshacer**". Dura 15 s, con una línea que se va recogiendo. Se cierra antes si la persona empieza a escribir.

Solo borra lo que recuerda el navegador: **no borra nada de la hoja ni avisa a Jano.**

### Darse de baja
"¿No vas a poder? Avisanos por WhatsApp" abre un mensaje con nombre y código. El sitio no cancela nada por sí solo.

### Agendar inicio
iPhone y Mac descargan un archivo para su Calendario; Android y computadoras abren Google Calendar con el evento rellenado. Es solo la primera clase.

## Moneda (C$ | USD)
El selector de la ficha del curso vale para todo el flujo, y el navegador recuerda la elección.

| Dónde | Córdobas (por defecto) | Dólares |
|---|---|---|
| Sobre el botón "Pedir mi cupo" | C$ 850 al mes · matrícula C$ 370 | US$ 23 al mes · matrícula US$ 10 |
| Paso "Pagás y confirmás tu cupo" | C$ 1,220 | US$ 33 |
| Resumen de precios | C$ 850 / mes · matrícula C$ 370 | US$ 23 / mes · matrícula US$ 10 |
| Mensaje de "Coordinar mi pago" | "…Quiero coordinar el pago." | "…Quiero coordinar el pago en dólares." |

La moneda no se guarda en la hoja de Google: llega en el mensaje de WhatsApp. Los montos se cambian en `content/curso.ts`.

## Cómo cambia el resto del sitio
| Lugar | Antes de enviar | Después de enviar |
|---|---|---|
| Botones "Quiero inscribirme" | "Quiero inscribirme" | "Ver mi inscripción" |
| Barra inferior (móvil) | Curso y datos · "Quiero inscribirme" | "Datos enviados · Te escribimos por WhatsApp." · "Ver mi inscripción" |
| Formulario de escritorio | Campos | Resumen de éxito |
| Sección "Cómo funciona" | Sin etiquetas | Pasos 1 y 2 "Hecho" (verde), paso 3 "En curso" (reloj) |
| Botones de WhatsApp de la página | Mensaje de consulta | Mensaje con nombre, horario y código |
| WhatsApp del pie y del panel de dudas | Mensaje general | Sin cambio |
| Certificado de muestra | Nombre que se escriba | El nombre enviado |

El navegador lo recuerda hasta el día en que empieza el curso, o hasta que se publique otra convocatoria. Es por dispositivo: en otro teléfono vuelve a "Quiero inscribirme".

## Sin convocatoria abierta
Cuando no hay fecha de inicio publicada, el mismo flujo sirve para avisar:

| Elemento | Texto |
|---|---|
| Bajada del formulario | Te avisamos apenas abra el próximo grupo. / No te compromete a nada. |
| Botón | Quiero que me avisen |
| Éxito | Te escribiremos por WhatsApp apenas abra el próximo grupo. |
| Pasos | Datos enviados · Te avisamos cuando abra el próximo grupo · Pagás y confirmás tu cupo (cuando abra tu grupo) · Tu primera clase (fecha por confirmar) |
| Botón principal del éxito | Escribir por WhatsApp (sin botón de calendario) |

## Qué recibe Jano
Cada envío llega a una hoja de Google y genera un correo de aviso.

| Columna | Quién la llena |
|---|---|
| Código, Fecha de registro, Última actualización, Convocatoria, Nombre, WhatsApp, Horario, Tipo | El sitio |
| Estado (Nuevo, Contactado, Confirmado, Pagó, No continúa), Matrícula pagada, Primer mes pagado, Notas | La persona que atiende |

Protecciones: un campo trampa contra robots y un máximo de 6 envíos cada 10 minutos.

**Qué hacer con cada inscripción:** escribir el mismo día → enviar la cuenta si va a transferir → al recibir el pago, marcar "Matrícula pagada", "Primer mes pagado" y el estado "Pagó".

La dirección del servicio va en `PUBLIC_FORM_ENDPOINT`. Si está vacía, el sitio funciona en modo demostración: muestra el éxito pero **no envía nada**.

## Qué se mide
Ver `docs/medicion.md`. En resumen: ver precios, tocar "Quiero inscribirme", empezar el formulario, tocar WhatsApp e inscripción enviada (solo la primera vez). **Nunca se envían nombres, teléfonos ni códigos.**

## Oculto: aviso de otro día
Existe `AvisoOtroDia.astro` ("¿No podés los martes? Te avisamos de otro día"), pero **no se muestra** (`ofrecerOtroDia = false` en `content/curso.ts`).

## Pendiente
- Preguntas frecuentes que necesitan respuesta de Jano: edad mínima y si se puede entrar con el curso empezado.
- Antes del lanzamiento oficial: reemplazar los datos de ejemplo de "Sobre Jano" y confirmar horarios, fecha y dirección.
