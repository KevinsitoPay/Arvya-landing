# Arvya · landing

Sitio en [Astro](https://astro.build). Requiere Node 22.12 o más nuevo.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera /dist
npm run preview   # revisa el build
```

## Estructura

```
public/assets/        imágenes y logos
src/
  pages/index.astro   orden de las secciones
  layouts/            <head>, fuentes
  components/
    layout/           Header, Footer
    sections/         una pieza por sección
    ui/               Icon, Waves, Divider, Silk, MoodStars
    decor/            dibujos SVG de fondo
  data/               textos y listas
  scripts/            interacciones, un archivo por función
  icons/icons.ts      dibujos de los iconos
  styles/
    index.css         orden de carga (no reordenar sin revisar)
    base/             variables, reset, animaciones
    components/       estilos compartidos
    sections/<nombre>/  base, desktop, tablet, mobile
```

## Dónde cambiar cosas

| Quiero cambiar             | Archivo                                     |
| -------------------------- | ------------------------------------------- |
| Menú y pie                 | `src/data/navigation.ts`                    |
| Testimonios                | `src/data/testimonials.ts`                  |
| Preguntas frecuentes       | `src/data/faq.ts`                           |
| Training paths             | `src/data/trainingPaths.ts`                 |
| Planes y progreso          | `src/data/howItWorks.ts`                    |
| Otros textos               | el componente en `src/components/sections/` |
| Colores y fuentes          | `src/styles/base/base.css`                  |

## Cosas a saber de los estilos

- Si un archivo se llama `base-1`, `base-2`, es solo por tamaño; se leen en orden.
- El CSS viene del HTML original y conserva varios `!important`. Si un cambio no se ve,
  busca la misma propiedad en `tablet.css` / `mobile.css` de esa sección.

## Pendiente antes de publicar

- Los testimonios son de ejemplo.
- El formulario de novedades no envía nada a un servidor.
- Los enlaces `#cuestionario`, `#blog`, `#rutinas`, redes y legales no tienen destino.
