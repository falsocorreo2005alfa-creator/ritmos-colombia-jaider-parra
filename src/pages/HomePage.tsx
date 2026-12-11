import { useState } from 'react'
import RegionGrid from '../components/regions/RegionGrid'
import RegionMapHero from '../components/regions/RegionMapHero'
import { regions } from '../data/regions'
import { SITE } from '../data/site'

/** Vista 1: portada con el mapa interactivo y las tarjetas de las regiones. */
export default function HomePage({ onSelectRegion }: { onSelectRegion: (id: string) => void }) {
  // El mapa y las tarjetas comparten la región resaltada: pasar por una ilumina la otra.
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <main className="home-page view">
      <section className="hero">
        <div className="hero__text">
          <h1>
            <span>Ritmos</span>
            <span>de Identidad</span>
          </h1>
          <p className="hero__subtitle label">{SITE.subtitle}</p>
          <p className="hero__lead">
            Recorre Colombia por sus tambores: elige una región del mapa para conocer sus ritmos,
            practicar con las partituras y ver los videos explicativos.
          </p>
        </div>
        <RegionMapHero regions={regions} hoveredId={hoveredId} onHover={setHoveredId} onSelect={onSelectRegion} />
      </section>

      <section className="home-regions" aria-labelledby="regiones-title">
        <h2 id="regiones-title" className="section-title">Regiones de Colombia</h2>
        <RegionGrid regions={regions} onSelect={onSelectRegion} hoveredId={hoveredId} onHover={setHoveredId} />
      </section>
    </main>
  )
}
