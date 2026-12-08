# Notas: cómo lograr más inscripciones

Objetivo: **más inscripciones**, no solo más contactos. El recorrido completo es: dejar los datos → que la escuela escriba → pagar la matrícula (según la FAQ, el cupo se confirma al pagarla).

Estas notas son para consultarlas después. No son cambios hechos: cada punto dice su estado.

## 1. Decisión pendiente: texto del botón del paso 2

Hoy el botón dice **"Reservar mi lugar"**.

- Si la escuela **sí guarda el cupo sin pago** durante un tiempo: dejar "Reservar mi lugar" y decir cuánto tiempo se guarda.
- Si **no lo guarda**: cambiar a **"Quiero mi lugar"** (primera persona, de acción, igual que "Quiero inscribirme") o "Enviar mis datos". Así no se promete una reserva que no existe.

Por qué importa: si la persona lee "reservar" y después le piden pagar para asegurar el cupo, siente que le cambiaron la promesa y abandona en esa etapa.

Dónde está el texto: `ModalInscripcion.astro` (botón final) y `FormularioContacto.astro` (formulario de desktop).

Estado: **esperando confirmar la política de cupo con la escuela.**

## 2. Lo que más mueve inscripciones (en orden de impacto)

1. **Guardar los datos.** El formulario no envía a ningún lado: `formulario.endpoint` en `content/curso.ts` está vacío y funciona en modo demostración. Sin esto no hay inscripciones, sin importar el diseño.
2. **Responder rápido.** Quien dejó su número se enfría en horas. Si la escuela puede cumplirlo, prometer "te escribimos hoy" convierte más que cualquier detalle visual. Se quitó el plazo de 24 horas, así que hoy no hay promesa de velocidad.
3. **Cupos reales.** El sitio ya soporta mostrar cupos y urgencia, pero `convocatoria.cupos` está en `null`. Un número real de lugares crea urgencia honesta. Solo usarlo si es verdad.
4. **Medir el embudo.** Eventos para: abrir el modal, ver el paso 2, enviar el formulario, tocar "Escribinos por WhatsApp". Sin eso no se sabe dónde se pierde la gente. (Ya existe el evento de conversión al enviar; faltan los otros.)
5. **Menos fricción.** Probar pedir solo el WhatsApp en el primer paso y el nombre después. Es una prueba A/B, no un cambio seguro.
6. **Fecha confiable.** ~~El 6 de enero de 2027 caía miércoles y el grupo es de los lunes.~~ Resuelto: se abre un grupo de martes y la apertura es el **martes 26 de enero de 2027** (`convocatoria.fecha` en `content/curso.ts`). Se ve en el hero, la ficha y el modal.

## 3. Otros pendientes de diseño (de la crítica de la ficha y del paso 2)

- **Estrellas junto a "+2,480 estudiantes":** pueden leerse como una calificación. Sin reseñas reales que las respalden es un riesgo de credibilidad. Decidir si quedan, se reducen o se cambia el ícono.
- **Hueco antes del pie en el paso 2** (teléfonos altos, unos 200px): se decidió dejarlo como está. Opciones descartadas por ahora: subir el resumen al cuerpo, o una hoja con alto según el contenido.
- **Botón en móvil:** la ficha mide unos 720px y el botón queda al final. Una barra fija abajo ("Quiero inscribirme · C$ 850/mes") ayudaría.
- **Desktop:** la ficha y el formulario tienen alturas distintas. Igualarlas o dejar el formulario fijo al hacer scroll.
- **Frase de promesa** antes de los precios en la ficha (por ejemplo, "Una tarde por semana para pensar con otros"). Es texto nuevo: confirmar antes de escribirlo.
- **Figma y el sitio se están separando:** el kit no tiene el estilo de precio (Poppins Bold) ni el degradado de la tarjeta. Decidir si el kit adopta ese estilo y sincronizar. El color de botón del kit es #064151, no #0B3B3C.
- **Pie de página y menú:** el menú del navbar sigue en el orden anterior a mover "Horarios e inversión".

## 4. Lo que ya está bien y conviene no romper

- "No te compromete a pagar" es verdad según la FAQ y encaja con el tono "tranquilizador" de `docs/design.md`.
- Precios, horario y sede visibles desde el principio (lo pide el PRD).
- Solo dos campos en el formulario: nombre y WhatsApp.
- La salida "Escribinos por WhatsApp" junto a la nota de privacidad, donde aparece la duda.

## 5. Nota sobre el PRD

El PRD no está en el repositorio; solo aparece nombrado en comentarios del código (F1, F2, F3 y la "métrica norte"). Si se agrega al repo, revisar estas notas contra él.
