import { getRegionVideos } from '../../domain/regionSelectors'
import type { Region } from '../../domain/types'
import VideoList from '../media/VideoList'
import Accordion from '../ui/Accordion'
import Panel from '../ui/Panel'

/** Videos de la región: un desplegable con el video explicativo de cada ritmo. */
export default function VideosSection({ region }: { region: Region }) {
  const videos = getRegionVideos(region)

  return (
    <Panel id="videos" title="Videos">
      {videos.length === 0 ? (
        <p className="empty">Los videos de esta región se incorporarán próximamente.</p>
      ) : (
        <Accordion id="videos-lista" openLabel="Ver videos" closeLabel="Ocultar videos" count={videos.length}>
          <VideoList items={videos} />
        </Accordion>
      )}
    </Panel>
  )
}
