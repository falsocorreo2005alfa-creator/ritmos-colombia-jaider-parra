import { getRegionScores } from '../../domain/regionSelectors'
import type { Region } from '../../domain/types'
import ZoomableImage from '../media/ZoomableImage'
import Accordion from '../ui/Accordion'
import Panel from '../ui/Panel'

/**
 * Guías de la región: un desplegable con la lista de nombres.
 * Solo se muestra el nombre; la imagen se abre al pulsarlo.
 */
export default function GuidesSection({ region }: { region: Region }) {
  const guides = getRegionScores(region)

  return (
    <Panel id="guias" title="Guías">
      {guides.length === 0 ? (
        <p className="empty">Las guías de esta región se incorporarán próximamente.</p>
      ) : (
        <Accordion id="guias-lista" openLabel="Ver guías" closeLabel="Ocultar guías" count={guides.length}>
          <ul className="guide-list">
            {guides.map(({ score }) => (
              <li key={score.image.src}>
                <ZoomableImage variant="link" image={score.image} title={score.title} />
              </li>
            ))}
          </ul>
        </Accordion>
      )}
    </Panel>
  )
}
