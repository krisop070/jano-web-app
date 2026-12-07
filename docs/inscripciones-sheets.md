# Inscripciones en Google Sheets

Mientras no exista la fase administrativa (Supabase), cada inscripción del formulario se guarda como una fila en una hoja de Google Sheets (se descarga como Excel cuando se quiera).
El script vive en Apps Script (Extensiones › Apps Script de la hoja) y en una copia local `tools/google-sheets/Code.gs` que **no se sube a GitHub** (está en `.gitignore`; el repo es público). Al pasar a Supabase, el `Código` se conserva como identificador legible y el `Token` (uuid) como llave primaria.

## 1. Crear la hoja
1. Crear una hoja de Google nueva (nombre sugerido: "Jano · Inscripciones").
2. **Extensiones › Apps Script**. Borrar lo que haya y pegar todo el contenido de la copia local `tools/google-sheets/Code.gs`.
3. Si querés avisos por correo, poner el correo en `NOTIFICAR_A` (arriba del archivo).
4. Elegir la función `configurarHoja` y **Ejecutar** (una sola vez; acepta los permisos). Crea la pestaña "Inscripciones" con las columnas, la lista de estados y las casillas.

## 2. Publicar
1. **Implementar › Nueva implementación › Aplicación web**.
2. *Ejecutar como*: **Yo**. *Quién tiene acceso*: **Cualquier persona**. (La hoja sigue privada: solo el script puede escribir en ella.)
3. Copiar la URL que termina en `/exec`.
4. Si cambiás el código después: **Implementar › Administrar implementaciones › Editar › Nueva versión** (la URL no cambia).

## 3. Conectar el sitio
- Crear `apps/web/.env` con `PUBLIC_FORM_ENDPOINT=<la URL /exec>` y recompilar y publicar.
- Sin esa variable el sitio queda en modo demostración (no guarda nada).

## Columnas
| Columna | Quién la llena | Qué es |
|---|---|---|
| Código | Script | Identificador simple y consecutivo: `J-0001`, `J-0002`… Para buscar, filtrar y, más adelante, como código de estudiante. |
| Fecha de registro / Última actualización | Script | Hora de Managua. |
| Convocatoria | Script | Fecha de inicio del grupo (p. ej. 2027-01-04). Permite varias convocatorias al año. |
| Nombre, WhatsApp, Horario | Script | Con teléfono normalizado: `+505 8888 8888`. |
| Tipo | Script | `inscripcion` (hay convocatoria) o `aviso` ("Quiero que me avisen"). |
| Estado | Vos | Nuevo · Contactado · Confirmado · Pagó · No continúa. |
| Matrícula pagada, Primer mes pagado | Vos | Casillas. |
| Notas | Vos | Libre. |

## Reglas
- **Un WhatsApp, una inscripción por convocatoria.** Si el número ya está, no se crea otra fila: la persona ve "Ya estás registrado" y la fila registra la hora del intento en "Última actualización". En otra convocatoria sí puede volver a inscribirse.
- **Dos identificadores, cada uno con su función.** El **Código** (`J-0001`) es para vos: corto, ordenable, buscable. Es adivinable, así que no autoriza nada. El **Token** (uuid, columna M oculta) es la llave para corregir: solo quien se inscribió desde ese navegador lo tiene. Ninguno es el teléfono, que cambia y es dato personal.
- **Corregir** manda el token y actualiza la misma fila. Si el número nuevo ya pertenece a otra inscripción, no cambia nada y avisa.
- **Si un número ya registrado se envía sin token** (otro dispositivo, otra persona) no se devuelve ni el token ni el código: así nadie puede modificar la inscripción ajena conociendo solo el número.
- **Servidor valida de nuevo:** nombre de 3 letras o más, teléfono nicaragüense de 8 dígitos, texto limpio (sin `=`, `+`, `-`, `@` al inicio, para que nada se ejecute como fórmula).
- **Antispam:** campo trampa oculto y máximo 6 envíos por número cada 10 minutos.
- **Formato del envío:** `POST` con `Content-Type: text/plain` y un JSON dentro (Apps Script no admite la consulta previa de CORS). Respuestas: `{ok:true,id}`, `{ok:true,duplicado:true}` o `{ok:false,error}`.

## Privacidad y límites
- La hoja contiene nombres y teléfonos: compartirla solo con quien administra y revisar los accesos de vez en cuando.
- Apps Script sirve de sobra para una escuela pequeña (miles de filas). No es una base de datos: para permisos por rol, historial y pagos reales, Supabase.
- El sitio no sabe si Jano ya confirmó o cobró: el seguimiento de la pantalla de éxito sigue siendo informativo, y el estado real vive en la hoja.
