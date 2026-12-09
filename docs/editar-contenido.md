# Cómo cambiar textos y fechas (guía para Richard)

Todo el texto del sitio está en la carpeta `content/` del repositorio, un
archivo por página. Cuando usted guarda un cambio en GitHub, el sitio se
publica de nuevo solo, en dos o tres minutos, en
https://jvtomax99.github.io/Un-Camino-/ No hace falta tocar
código.

## Cambiar un texto

1. En GitHub, abra el repositorio y entre a `content/`.
2. Abra el archivo de la página (por ejemplo `programa.md`) y toque el
   lápiz ("Edit this file").
3. Cambie el texto. No toque las líneas entre los dos `---` de arriba
   salvo lo que se explica aquí.
4. Abajo, toque "Commit changes". Escriba en una línea qué cambió.

Cada página se muestra en secciones de color. El título y el primer
párrafo debajo de él van arriba, sobre azul. Cada línea que empieza con
`## ` abre una sección nueva. Usted no tiene que hacer nada más: escriba
el texto como siempre.

Si Jose le pidió trabajar en una rama, elija "Create a new branch" al
guardar, y avísele.

## Agregar una sesión

En `content/sesiones.md`, cambie `sesiones: []` por la lista, con este
formato exacto (los espacios al inicio importan):

```
sesiones:
  - fecha: 2027-03-15
    hora: "10:00"
    charlas: [1, 2]
    lugar: SOLCA Guayaquil, sala por confirmar
```

- La fecha va año-mes-día. La hora va entre comillas.
- `charlas` son los números de las charlas de esa sesión.
- Para otra sesión, repita el bloque desde el guion.
- Las sesiones pasadas se ocultan solas; puede borrarlas cuando quiera.
- Cada fecha muestra dos enlaces: "Agregar al calendario" y "Avisar por
  WhatsApp". Se hacen solos con la fecha, la hora y el lugar que usted
  escribió. El recordatorio dura una hora; si dura más o menos tiempo,
  agregue debajo de `hora` una línea `hora_fin: "11:30"`.
- Si cambia la hora o el lugar de una sesión ya anunciada, avise a las
  familias: quien ya la guardó en su calendario conserva los datos viejos.

## Las preguntas para el equipo

Están en `content/preguntas.md`, agrupadas por etapa. Para cambiar una,
cambie el texto después del guion. Para agregar una, copie una línea con
su guion y escriba la nueva (los espacios al inicio importan). Son solo
preguntas: las respuestas las da el equipo de SOLCA.

## Las preguntas frecuentes

Están en `content/preguntas-frecuentes.md`. Cada una tiene `pregunta` y
`respuesta`. Para cambiar una respuesta, cambie el texto después de
`respuesta:`. Dos respuestas dicen `[PENDIENTE: ...]` (si las charlas
tienen costo y cómo inscribirse): reemplace esa línea completa, comillas
incluidas, por su respuesta.

## Las palabras (glosario)

Están en `content/glosario.md`. Las definiciones son del Instituto
Nacional del Cáncer de Estados Unidos, copiadas palabra por palabra: por
favor no las cambie. Si SOLCA prefiere que una palabra no esté, borre sus
tres líneas (`termino`, `definicion`, `fuente`). Para agregar una palabra
nueva, avise a Jose.

## La página de inicio

Debajo de la bienvenida, la página de inicio pregunta "¿En qué momento
está su familia?" y muestra las cinco charlas, cada una con su ilustración,
su nombre y su frase (`titulo:`, `descripcion:` e `imagen:` del archivo de
la charla en `content/charlas/`). Si cambia esas líneas, cambian también en
el inicio. Debajo van la próxima sesión y un enlace a cada otra página, con
el título de esa página. Para agregar o quitar un enlace, avise a Jose. Los
enlaces al final de `inicio.md` no se ven en el inicio, porque esa parte
lleva a las mismas páginas.

## Los afiches para imprimir

La página "Afiches para imprimir" (se llega desde "Para equipos médicos")
se arma sola: toma el título, la descripción y la ilustración de cada
charla y les pone su código QR. No hay nada que editar ahí, salvo el texto
de arriba, en `content/imprimir.md`. Mientras una charla diga
`revisado_por_solca: false`, su afiche sale con el aviso de "Borrador".

## El documento para que SOLCA revise

En la página "Para equipos médicos" hay un botón, "Material para
revisión". Abre un solo documento con todo el texto del sitio, página por
página, con un espacio para que SOLCA marque "Aprobado", firme y anote
cambios. Se arma solo con los archivos de `content/`: cuando usted cambia
un texto, el documento cambia también. Para llevarlo en papel, toque
"Imprimir el documento". Las dos frases de su portada están en
`content/revision.md`.

## Cuando SOLCA apruebe una página

Arriba del archivo, cambie `revisado_por_solca: false` por
`revisado_por_solca: true`. El aviso de "Borrador" desaparece de esa
página y Google puede mostrarla. Hágalo solo con la aprobación de SOLCA
para esa página.

## Textos pendientes

Las líneas que empiezan con `[PENDIENTE: ...]` se ven en el sitio como un
recuadro. Cuando tenga el texto aprobado, reemplace la línea completa.

## Fotos e ilustraciones

Las imágenes están en `content/img/`. Para usar una nueva, súbala ahí
(formato WebP o JPG) y en el archivo de la página escriba
`imagen: /img/nombre.webp` y, debajo, `imagen_alt:` con una descripción
corta de lo que se ve.

En `content/recorrido.md` cada etapa tiene su propia pintura: las mismas dos
líneas (`imagen:` e `imagen_alt:`) debajo de `charla:`, con la misma
sangría. Si las borra, la etapa se muestra sin pintura.

## La introducción de la página de inicio

Cuando alguien abre el sitio desde afuera (un enlace de WhatsApp, el
ícono del teléfono o la dirección escrita), la página de inicio abre sola
una introducción de unos 30 segundos con música. El botón "Ver el video"
de la portada pone el video del programa. Sus frases salen de los archivos: el nombre del
programa y la frase de `inicio.md`, y los títulos de las charlas 1, 2, 3
y 5. Si cambia uno de esos títulos, la introducción cambia sola. No hace
falta tocar nada más.
Escriba esa frase de `inicio.md` sin negritas, cursivas ni enlaces: en la
introducción se muestra como texto simple.

## Los videos

El video corto sobre usted, en la página de inicio, está guardado en el
sitio (`public/videos/richard.mp4`, con sus subtítulos en
`public/videos/richard.vtt`). Para cambiarlo, pídaselo a Jose.

El video del programa, en la página para equipos médicos, está en
YouTube. En `content/equipos-medicos.md`, cambie `PEGAR_ID_AQUI` por el
código del video (las 11 letras y números después de `v=` en el enlace).
Mientras diga `PEGAR_ID_AQUI`, esa página muestra "Video disponible pronto".

## Su número de WhatsApp y su correo

No van en los archivos (el repositorio es público). Jose los pone en la
configuración del repositorio en GitHub. El número
puede ir con el código del país (593991234567) o como se marca en Ecuador
(0991234567); el sitio agrega el 593.

## Si algo sale mal

Si el sitio no se actualiza, probablemente falta un espacio o una comilla
arriba del archivo. GitHub marca el error con una X roja en la pestaña
"Actions"; Jose puede ver cuál es.
Ningún cambio se pierde: GitHub guarda cada versión.
