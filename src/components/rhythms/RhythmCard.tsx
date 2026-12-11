import type { Rhythm } from '../../domain/types'

interface RhythmCardProps {
  rhythm: Rhythm
  selected: boolean
  onSelect: (id: string) => void
}

export default function RhythmCard({ rhythm, selected, onSelect }: RhythmCardProps) {
  return (
    <button
      type="button"
      className={`rhythm-card${selected ? ' is-selected' : ''}`}
      onClick={() => onSelect(rhythm.id)}
      aria-expanded={selected}
    >
      <span className="rhythm-card__badge" aria-hidden="true">♪</span>
      <span className="rhythm-card__name">{rhythm.name}</span>
    </button>
  )
}
