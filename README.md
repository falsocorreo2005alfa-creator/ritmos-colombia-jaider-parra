# Ritmos de Identidad

Guía metodológica para percusión: ritmos tradicionales de las regiones de Colombia, con reseñas, partituras y videos de YouTube.
Proyecto 100 % frontend (React + Vite + TypeScript). Sin backend ni base de datos.

```bash
npm install
npm run dev       # http://localhost:5173/
npm run build     # compila a /dist
npm run preview   # revisa la compilación
npm run lint
```

## Arquitectura en capas

Cada capa solo conoce a las que están **por encima** en esta lista; nunca al revés.

```
src/
├─ domain/        1. DOMINIO      Modelos (types.ts) y reglas puras: youtube.ts, regionSelectors.ts.
│                                  No importa React, ni CSS, ni datos.
├─ data/          2. DATOS        Todo el contenido. regions/*.ts (una región por archivo), site.ts, mapLayers.ts.
├─ hooks/         3. APLICACIÓN   Estado y comportamiento de la interfaz: useNavigation, useRhythmSelection,
│                                  useModalBehavior, useLayerHitTest.
├─ components/    4. PRESENTACIÓN Componentes que solo dibujan, agrupados por responsabilidad:
│   ├─ layout/      Header, Footer
│   ├─ ui/          Modal, Reveal, Panel (genéricos, sin conocer el negocio)
│   ├─ regions/     RegionCard, RegionGrid, RegionMap, RegionMapHero, RegionSwitcher
│   ├─ rhythms/     RhythmCard, RhythmDetail, SectionContent
│   ├─ media/       YoutubeEmbed, VideoThumbnail, VideoModal, VideoCard, VideoList, ZoomableImage, ScoreGallery
│   └─ sections/    GuidesSection, VideosSection
├─ pages/         5. VISTAS       HomePage (portada) y RegionPage (vista interna)
├─ styles/        Estilos por capa: tokens → base → layout → ui → regions → rhythms → media → vistas
├─ App.tsx        Elige la vista según la región abierta (sin React Router)
└─ main.tsx
```

### Videos de YouTube (componentes)

`VideoCard` = `VideoThumbnail` (portada + play) + `VideoModal` (→ `Modal` + `YoutubeEmbed`).
El contenido guarda la URL tal como se comparte; `domain/youtube.ts` extrae el ID y arma las URL
(miniatura, reproductor sin cookies, enlace a YouTube). Si una URL no es válida se muestra un aviso en vez de romper la página.

## Cómo editar el contenido (sin tocar componentes)

| Quiero… | Hago… |
|---|---|
| Cambiar un texto de un ritmo | Editar `src/data/regions/<region>.ts` |
| Cambiar el video de un ritmo | Cambiar `url` dentro de `videos` del ritmo |
| Agregar un ritmo | Añadir un objeto a `rhythms` de su región (`sections`, `scores`, `videos`) |
| Agregar una partitura | Guardar la imagen en `public/images/partituras/` y añadirla a `scores` |
| Agregar una región | Crear `data/regions/<id>.ts`, sumarla en `data/regions/index.ts` y su pieza en `data/mapLayers.ts` |

Las **guías** y los **videos** de cada región se derivan de sus ritmos (`domain/regionSelectors.ts`): se escribe una vez y aparece en ambos sitios.
La Amazonía ya tiene su pieza en el mapa (se muestra como «Próximamente»); falta su contenido.

## Diseño

- **Color:** paleta «El Dorado Triptych» (#307B8C, #D9B855, #D9D2CC, #BF907E, #F21B07). El fondo baja del teal al tono más profundo; las tarjetas y paneles son sólidos con sombra para separarse del fondo. Cada región tiene un color propio de la paleta (`styles/tokens.css`).
- **Tipografía:** Bowlby One (títulos, estilo cartel de fiesta) y Hanken Grotesk (texto).
- **Movimiento suave:** las piezas del mapa aparecen una a una; los géneros se despliegan con altura animada; el tambor del género abierto «late». Todo se desactiva con `prefers-reduced-motion`.
- **Accesibilidad:** foco visible, ventanas con Escape y retorno del foco, tarjetas como alternativa teclado al mapa.
