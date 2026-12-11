import type { RegionVideo } from '../../domain/types'
import VideoCard from './VideoCard'

export default function VideoList({ items }: { items: RegionVideo[] }) {
  return (
    <div className="video-list">
      {items.map(({ video, rhythmName }) => (
        <VideoCard key={video.url} video={video} context={rhythmName} />
      ))}
    </div>
  )
}
