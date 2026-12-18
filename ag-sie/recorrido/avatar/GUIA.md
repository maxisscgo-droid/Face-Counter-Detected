# Cómo crear el presentador con avatar de IA

El recorrido ya está listo para mostrar un presentador en video en lugar del
ganadero dibujado. Solo faltan los videos: 7 clips cortos, uno por escena
(en total, alrededor de 1 minuto y medio).

## Qué servicio usar

- **HeyGen** (recomendado): deja subir un audio y el avatar mueve la boca con
  esa voz. Así suena igual que la voz que elegiste y los subtítulos quedan
  exactos.
- Otras opciones: Synthesia o D-ID.

Son de pago y los planes cambian seguido, así que revisa el precio actual
antes de suscribirte. Para 1.5 minutos de video suele bastar el plan más
básico.

## Con el plan gratis de HeyGen

El plan Free da 3 videos al mes, de máximo 1 minuto, con marca de agua. Para
que alcance, en vez de 7 videos se hacen **2**:

- Video 1 con `audio/parte-1.mp3` (escenas 1 a 3, 43 s).
- Video 2 con `audio/parte-2.mp3` (escenas 4 a 7, 48 s).

Mismo avatar, fondo #0c1410, formato vertical. Exporta como `parte-1.mp4` y
`parte-2.mp4` y mándamelos; yo los corto en las 7 escenas
(`python preparar.py cortar`). La marca de agua de HeyGen se queda en el
video: para quitarla hace falta un plan de pago.

## Paso 1 · Elegir el avatar

Dos opciones:

1. **Avatar del catálogo.** Busca un hombre de apariencia mexicana o latina,
   de 40 a 55 años, con ropa de trabajo de campo (camisa vaquera o de
   cuadros, nada de traje). Que no parezca vendedor de oficina.
2. **Avatar desde una foto** (función "Photo Avatar" o similar). Puedes usar
   una foto de tu papá **con su permiso**, o una foto de un ganadero
   ficticio. No uses la cara de otra persona real.

En la página ya aparece la etiqueta "Avatar generado con IA". Déjala: si un
cliente descubre después que no era una persona real y no se le avisó, se
pierde la confianza.

## Paso 2 · Crear un video por escena

Para cada escena (1 a 7), crea un video nuevo con:

- **Audio:** elige la opción de subir audio y usa `audio/escena-N.mp3`
  (vienen en la carpeta `audio/`). Si el servicio no deja subir audio, pega el
  texto de esa escena desde `guion.md` y elige una voz de hombre en español de
  México.
- **Formato:** vertical (9:16) o cuadrado (1:1), con el avatar centrado y
  encuadrado del pecho hacia arriba. La página lo recorta en un recuadro
  vertical.
- **Fondo:** color liso **#0c1410** (el verde oscuro de la marca), o una foto
  de corral desenfocada.
- **Sin** música, textos encima ni subtítulos: la página ya pone los suyos.

## Paso 3 · Exportar

- Formato MP4, 1080p.
- Nombra los archivos `escena-1.mp4`, `escena-2.mp4` … `escena-7.mp4`.

## Paso 4 · Pasármelos

Adjunta los 7 videos aquí en el chat y yo los integro: los comprimo para web,
sincronizo los subtítulos y actualizo la página.

Si lo haces tú mismo: copia los videos a `avatar/originales/` y corre

```bash
python preparar.py videos
```

Eso crea `avatar.js` y los videos comprimidos; la página los usa sola. Para
volver al ganadero dibujado, borra `avatar.js`.

## Si cambias de voz o de guion

Los audios de `audio/` usan la **Voz 1 (Chatterbox)**. Para otra voz, por
ejemplo la 2:

```bash
python preparar.py audio a
```

(Las letras son: d = Voz 1, a = Voz 2, b = Voz 3, c = Voz 4.)
