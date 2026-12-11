# Estructura y agregación de contenido

Proyecto **Ritmos de Identidad**: guía metodológica para percusión con los ritmos tradicionales de las regiones de Colombia.

Es una aplicación **100 % frontend** (React + Vite + TypeScript). No tiene backend, base de datos ni variables de entorno. Todo el contenido vive en archivos del proyecto.

---

## 1. Tecnologías

| Herramienta | Para qué se usa |
|---|---|
| React 19 | Componentes y estado de la interfaz |
| Vite 8 | Servidor de desarrollo y compilación |
| TypeScript | Tipos de los datos y de los componentes |
| CSS puro (en capas) | Estilos, animaciones y diseño responsivo |
| lucide-react | Iconos (flechas, play, cerrar, ampliar) |
| Google Fonts | Bodoni Moda (títulos) y Nunito (texto), cargadas en `index.html` |
| YouTube (iframe) | Reproductor de los videos explicativos |
| oxlint | Revisión de código (`npm run lint`) |

Comandos:

```powershell
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo en http://localhost:5173/
npm run build      # compilar a la carpeta dist/
npm run preview    # revisar la compilación
npm run lint       # revisar el código
```

---

## 2. Estructura de carpetas

```
ProyectoSanti/
├─ public/                        Archivos estáticos (se sirven tal cual)
│  ├─ favicon.svg                 Icono de la pestaña
│  └─ images/
│     ├─ regiones/                Imagen de cada tarjeta de región (andina, caribe, pacifica, orinoquia .webp)
│     ├─ mapas/                   Mapa de cada región para la vista interna (mapa-<región>.webp)
│     └─ partituras/              Partituras y guías (una imagen por género + joropo-estructura.webp)
│
├─ src/
│  ├─ main.tsx                    Punto de entrada: monta <App /> y carga los estilos
│  ├─ App.tsx                     Raíz: encabezado, pie y la vista activa (inicio o región)
│  │
│  ├─ domain/                     CAPA 1 · Dominio (sin React ni CSS)
│  │  ├─ types.ts                 Tipos de datos: Region, Rhythm, RhythmSection, ContentBlock, Score, Video…
│  │  ├─ youtube.ts               Extrae el ID de una URL de YouTube y arma las URL de miniatura, embed y watch
│  │  └─ regionSelectors.ts       Consultas: buscar región, obtener los videos y las guías de una región
│  │
│  ├─ data/                       CAPA 2 · Datos (solo contenido)
│  │  ├─ site.ts                  Título, subtítulo y créditos del sitio
│  │  ├─ mapLayers.ts             Piezas del mapa interactivo de la portada (caja y color de cada región)
│  │  └─ regions/
│  │     ├─ index.ts              Lista de regiones en orden de aparición
│  │     └─ andina.ts, caribe.ts, pacifica.ts, orinoquia.ts
│  │                              Contenido de cada región: reseña, géneros, secciones, partituras y videos
│  │
│  ├─ hooks/                      CAPA 3 · Aplicación (estado y comportamiento)
│  │  ├─ useNavigation.ts         Qué región está abierta, scroll al cambiar de vista, título de la pestaña
│  │  ├─ useRhythmSelection.ts    Qué género está desplegado en la vista de región
│  │  ├─ useModalBehavior.ts      Ventanas emergentes: Escape, bloqueo del scroll y retorno del foco
│  │  └─ useLayerHitTest.ts       Detecta sobre qué pieza del mapa está el cursor (usa la transparencia de la imagen)
│  │
│  ├─ components/                 CAPA 4 · Presentación (solo dibujan)
│  │  ├─ layout/                  Header (menú), Footer (créditos)
│  │  ├─ ui/                      Piezas genéricas: Modal, Panel, Reveal (despliegue suave), Accordion (desplegable)
│  │  ├─ regions/                 RegionMapHero (mapa de la portada), RegionGrid / RegionCard (tarjetas),
│  │  │                           RegionMap (mapa de la región), RegionSwitcher (otras regiones abajo)
│  │  ├─ rhythms/                 RhythmCard (botón de género), RhythmDetail (ficha del género),
│  │  │                           SectionContent (dibuja una sección según sus bloques)
│  │  ├─ media/                   YoutubeEmbed, VideoThumbnail, VideoModal, VideoCard, VideoList,
│  │  │                           ZoomableImage, ScoreGallery
│  │  └─ sections/                GuidesSection (guías), VideosSection (videos) de cada región
│  │
│  ├─ pages/                      CAPA 5 · Vistas
│  │  ├─ HomePage.tsx             Portada: mapa interactivo + tarjetas de las regiones
│  │  └─ RegionPage.tsx           Vista de región: reseña, mapa, géneros, guías, videos y otras regiones
│  │
│  └─ styles/                     Estilos por capas (se cargan en este orden desde index.css)
│     ├─ index.css                Importa todas las hojas en orden
│     ├─ tokens.css               Colores, tipografías, medidas y sombras (único lugar donde se cambian)
│     ├─ base.css                 Reinicio, tipografía base, foco visible, movimiento reducido
│     ├─ layout.css               Encabezado, pie y estructura general
│     ├─ ui.css                   Títulos de sección, paneles, modal y despliegue
│     ├─ regions.css              Tarjetas de región y mapas
│     ├─ rhythms.css              Tarjetas de género y ficha de detalle
│     ├─ media.css                Videos, partituras, desplegables y lista de guías
│     ├─ home.css                 Portada
│     └─ region.css               Vista de región
│
├─ index.html                     Página base; aquí se cargan las fuentes de Google
├─ package.json                   Dependencias y scripts
├─ vite.config.ts                 Configuración de Vite (React)
├─ tsconfig*.json                 Configuración de TypeScript
├─ .oxlintrc.json                 Reglas del linter
├─ .gitignore                     Archivos que no se suben a git (node_modules, dist…)
├─ README.md                      Resumen del proyecto y tabla de qué editar
└─ Estructura y agregación de contenido.md   Este documento
```

### Regla de dependencias por capas

Cada capa solo usa las que están **antes** en esta lista:

1. **domain** no importa nada de la aplicación.
2. **data** usa solo tipos de *domain*.
3. **hooks** usan *domain* y *data*.
4. **components** usan todo lo anterior.
5. **pages** arman los componentes.
6. **App.tsx** une las páginas.

Si un componente necesita un dato nuevo, el dato se define en *data* y el cálculo en *domain*. El componente solo lo dibuja.

---

## 3. Modelo de contenido

Cada región tiene esta forma (definida en `src/domain/types.ts`):

```
Region
├─ id, name, accent             identificador, nombre visible y color propio (de la paleta)
├─ image, map                    imagen de la tarjeta y mapa de la vista interna
├─ summary[]                     reseña: un párrafo por elemento
└─ rhythms[]                     géneros
   └─ Rhythm
      ├─ id, name
      ├─ sections[]              apartados de texto (¿Qué es…?, Características…, Formato…)
      │  └─ RhythmSection
      │     ├─ title
      │     ├─ blocks[]          ContentBlock: { kind: 'text' | 'term' | 'subtitle', … }
      │     └─ figure?           imagen opcional de la sección (p. ej. una tabla)
      ├─ scores[]                partituras (Score: título e imagen)
      └─ videos[]                videos de YouTube (Video: título y URL)
```

Las **guías** y los **videos** de una región no se escriben aparte: se calculan a partir de sus géneros (`regionSelectors.ts`). Así un video o una partitura se escribe una sola vez y aparece en la región y en el género.

### Tipos de bloque de texto

| `kind` | Cómo se ve | Ejemplo |
|---|---|---|
| `text` | Párrafo normal | `{ kind: 'text', text: 'El bambuco es…' }` |
| `term` | Etiqueta en negrita + texto | `{ kind: 'term', label: 'Compás', text: '3/4' }` |
| `subtitle` | Subtítulo pequeño | `{ kind: 'subtitle', text: 'Bambuco tradicional' }` |

---

## 4. Cómo usar los componentes

Todos son componentes de función de React con props tipadas. Para usarlos, importa el archivo y pasa los datos.

### Componentes de interfaz (`components/ui`)

| Componente | Props | Uso |
|---|---|---|
| `Panel` | `id`, `title`, `children` | Bloque con título: Géneros, Guías, Videos. El `id` sirve como ancla. |
| `Accordion` | `id`, `openLabel`, `closeLabel`, `count?`, `children` | Desplegable en fila con línea superior. Oculta su contenido hasta pulsar. |
| `Reveal` | `open`, `children` | Despliega y contrae con animación suave de altura. Lo usa `Accordion`. |
| `Modal` | `title`, `onClose`, `children` | Ventana emergente. Se monta solo cuando está abierta (`{open && <Modal …/>}`). |

Ejemplo de desplegable:

```tsx
<Accordion id="videos-lista" openLabel="Ver videos" closeLabel="Ocultar videos" count={3}>
  <VideoList items={videos} />
</Accordion>
```

### Componentes de video (`components/media`)

| Componente | Props | Qué hace |
|---|---|---|
| `VideoCard` | `video`, `context?` | Miniatura + título + ventana emergente. Es el que usar en la mayoría de los casos. |
| `VideoList` | `items` (`RegionVideo[]`) | Lista de `VideoCard` con el nombre del género encima. |
| `VideoThumbnail` | `videoId`, `title`, `onPlay` | Solo la portada con botón de play. |
| `VideoModal` | `videoId`, `title`, `onClose` | Ventana con el reproductor y enlace de respaldo a YouTube. |
| `YoutubeEmbed` | `videoId`, `title`, `autoplay?` | Solo el reproductor integrado (16:9). |

Un video se escribe en los datos con su URL tal como se comparte; el ID se extrae solo:

```ts
{ title: 'Bambuco: video explicativo', url: 'https://youtu.be/NvWCTCFH9yY?si=…' }
```

`getYoutubeId` acepta `youtu.be/ID`, `youtube.com/watch?v=ID`, `/embed/ID` y `/shorts/ID`. Si la URL no es válida, la página muestra un aviso en vez de fallar.

### Imágenes ampliables (`components/media`)

| Componente | Props | Qué hace |
|---|---|---|
| `ZoomableImage` | `image`, `title`, `variant?`, `label?` | Imagen que se abre en ventana. `variant`: `thumb` (miniatura), `inline` (ancho completo) o `link` (solo texto). |
| `ScoreGallery` | `items` (`{ score, rhythmName }[]`) | Galería de miniaturas de partituras. |

### Componentes de región y género

| Componente | Props | Uso |
|---|---|---|
| `RegionGrid` | `regions`, `onSelect`, `hoveredId?`, `onHover?` | Cuadrícula de tarjetas (la usan la portada y el selector inferior). |
| `RegionCard` | `region`, `onSelect`, `onHover?`, `highlighted?` | Una tarjeta de región. |
| `RegionMapHero` | `regions`, `hoveredId`, `onHover`, `onSelect` | Mapa interactivo de la portada. |
| `RegionMap` | `region` | Mapa de la región en su vista. |
| `RegionSwitcher` | `regions`, `currentId`, `onSelect` | Otras regiones al pie de la vista de región. |
| `RhythmCard` | `rhythm`, `selected`, `onSelect` | Botón de un género. |
| `RhythmDetail` | `rhythm` | Ficha completa de un género: secciones, partituras y videos. |
| `SectionContent` | `section` | Dibuja una sección según sus bloques. |
| `GuidesSection` | `region` | Desplegable de guías de la región. |
| `VideosSection` | `region` | Desplegable de videos de la región. |

### Hooks (`hooks`)

| Hook | Devuelve | Para qué |
|---|---|---|
| `useNavigation(regions, siteTitle)` | `region`, `goHome`, `selectRegion`, `goToGuidesAndVideos` | Navegación entre portada y región. |
| `useRhythmSelection(rhythms)` | `shown`, `isOpen`, `isSelected(id)`, `toggle(id)` | Género desplegado en la vista de región. |
| `useModalBehavior(onClose)` | ref del botón de cerrar | Lo usa `Modal`; no hace falta llamarlo directamente. |
| `useLayerHitTest(layers, bounds)` | `containerRef`, `layerAt(x, y)` | Detección de la pieza del mapa bajo el cursor. |

---

## 5. Cómo agregar contenido

### 5.1 Editar un texto

Abre `src/data/regions/<región>.ts` y cambia el texto. No hace falta tocar componentes.

### 5.2 Agregar un género a una región

En el archivo de la región, dentro de `rhythms`, agrega un objeto:

```ts
{
  id: 'bullerengue',                      // único dentro de la región, sin espacios
  name: 'Bullerengue',
  sections: [
    {
      title: '¿Qué es el Bullerengue?',
      blocks: [
        { kind: 'text', text: 'Descripción del género…' },
        { kind: 'term', label: 'Compás', text: '2/4' },
      ],
    },
  ],
  scores: [
    {
      title: 'Partitura de percusión: Bullerengue',
      image: { src: '/images/partituras/bullerengue.webp', alt: 'Partitura del bullerengue' },
    },
  ],
  videos: [
    { title: 'Bullerengue: video explicativo', url: 'https://youtu.be/ID' },
  ],
},
```

Para la imagen, guarda el archivo en `public/images/partituras/` en formato `.webp`. Conviene reducirlo a unos 1600 px de ancho para que cargue rápido.

### 5.3 Agregar un video

Añade `{ title, url }` al arreglo `videos` del género. El video aparece automáticamente en el desplegable de Videos de la región y dentro del género.

### 5.4 Agregar una partitura o guía

Guarda la imagen en `public/images/partituras/` y añade `{ title, image: { src, alt } }` al arreglo `scores` del género. La guía aparece en el desplegable de Guías de la región.

### 5.5 Agregar una región nueva

1. **Imágenes:** pon la tarjeta en `public/images/regiones/<id>.webp` y el mapa en `public/images/mapas/mapa-<id>.webp`.
2. **Contenido:** crea `src/data/regions/<id>.ts` copiando uno existente (por ejemplo `andina.ts`) y cambia `id`, `name`, `accent`, `image`, `map`, `summary` y `rhythms`.
3. **Registro:** importa el archivo en `src/data/regions/index.ts` y agrégalo al arreglo `regions`.
4. **Mapa de la portada:** si quieres que aparezca en el mapa, agrega una pieza en `src/data/mapLayers.ts` con su `id`, `src`, `box` (posición dentro del lienzo 1400×2000 del PNG original) y `color`. La pieza debe tener el mismo `id` que la región.

Si la región no tiene contenido todavía, déjala con `rhythms: []`: la página muestra «próximamente» en lugar de romperse.

### 5.6 Color de una región

El color de cada región está en `accent` de su archivo. Usa los colores de la paleta definida en `src/styles/tokens.css` para que todo quede coherente.

### 5.7 Cambiar colores, tipografías o tamaños

Todo se define en `src/styles/tokens.css`:

- `--teal`, `--ochre`, `--mist`, `--clay`, `--scarlet`: paleta principal.
- `--surface`, `--surface-2`: fondos de tarjetas y paneles.
- `--font-display`: tipografía de títulos (Bodoni Moda).
- `--font-body`: tipografía de texto (Nunito).
- `--header-h`: altura del encabezado (la portada se calcula a partir de ella).

Si cambias una fuente, agrégala también al enlace de Google Fonts en `index.html`.

---

## 6. Revisión antes de publicar

1. `npm run lint`: no debe mostrar errores.
2. `npm run build`: debe compilar sin errores.
3. `npm run dev`: revisar la portada, una región, un género abierto, un video y una guía.
4. Probar en celular (o con el modo responsivo del navegador).

---

## 7. Pendientes conocidos

- **Amazonía:** tiene pieza en el mapa, pero aún no tiene contenido.
- **Partituras por género:** en la ficha de cada género, las partituras aparecen como miniaturas. Las guías de la región sí son solo nombres en desplegable.
- **Repositorio:** el proyecto todavía no está conectado a un repositorio de git.
