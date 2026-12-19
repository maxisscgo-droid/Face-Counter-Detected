# AG-SIE · Landing page (Next.js)

Página de AG-SIE, Sistema Integral de Engorda con asesoría operativa.

- **Stack:** Next.js 16 (App Router), Tailwind CSS 4, GSAP con ScrollTrigger, Lenis y Framer Motion.
- **Efecto principal:** al hacer scroll, la tablet del inicio queda fija unas 2 alturas de pantalla, gira y se hace más chica, y el texto cambia en tres etapas (`src/components/Hero.tsx`).
- **Resto de animaciones:** aparición suave con 20 px de desplazamiento (`src/components/FadeIn.tsx`).
- **Movimiento reducido:** si el visitante tiene activado "reducir movimiento", todo se muestra quieto.

## Correrlo en tu computadora

Necesitas Node.js 20 o más reciente.

```bash
npm install
```

```bash
npm run dev
```

Abre http://localhost:3000.

## Cosas que hay que cambiar antes de publicar

| Qué | Dónde |
| --- | --- |
| Número real de WhatsApp | `src/lib/config.ts` (`WA_NUMBER` y `WA_DISPLAY`) |
| Capturas reales del sistema (hoy son pantallas ilustrativas) | `public/img/hero-comederos.png` (4:3) y `compras.png`, `bascula.png`, `planta.png`, `kardex.png` (16:10). Reemplázalas con el mismo nombre. |
| Foto del corral | `public/img/corral.jpg` (vertical 4:5) |
| Textos de módulos, día en el corral y preguntas | `src/lib/data.ts` |

No pongas nombres reales de clientes, proveedores ni folios o placas en las capturas.

Si cambias una imagen y en tu computadora se sigue viendo la anterior, borra la carpeta `.next/cache/images` y vuelve a correr el proyecto. En Vercel cada publicación empieza limpia.

## Marca

- `public/brand/logo-ag-sie-claro.png`: logo en color claro para fondo oscuro (menú y pie de página).
- `public/brand/logo-ag-sie-original.jpg`: logo original, negro sobre blanco.
- `src/app/icon.png` y `src/app/apple-icon.png`: ícono de la pestaña y del celular.
- `public/brand/icono-redondo.png`: versión redonda del ícono, para redes sociales.

Colores de la página (solo 3): fondo `#0c1410`, texto `#edf1ea` y acento `#e6ae48`, definidos en `src/app/globals.css`. La paleta por defecto de Tailwind está desactivada.

## Subirlo a internet (Vercel)

1. Sube este proyecto a un repositorio de GitHub.
2. En https://vercel.com, entra con GitHub, elige **Add New → Project** e importa el repositorio. Si el repositorio tiene más carpetas, en **Root Directory** escribe `ag-sie-web`.
3. Vercel lo construye solo. Después puedes conectar tu dominio (por ejemplo, agsie.com.mx) en **Settings → Domains**.

Para revisar que todo compila antes de subirlo:

```bash
npm run build
```

## Recorrido narrado ("Cómo funciona")

La sección *Cómo funciona* incrusta `public/recorrido/index.html#embed`, que es
una copia de `../ag-sie/recorrido/` (página, logo y videos del avatar en
`avatar/`). Si cambias el recorrido allá, vuelve a copiarlo:

```bash
cp ../ag-sie/recorrido/index.html public/recorrido/
cp ../ag-sie/recorrido/avatar/avatar.js ../ag-sie/recorrido/avatar/escena-*.mp4 public/recorrido/avatar/
```
