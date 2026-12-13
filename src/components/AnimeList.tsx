import type { Anime } from '../interfaces/anime'
import { STATUS_LABELS, STATUS_ORDER } from '../utils/constants'
import AnimeRow from './AnimeRow'

interface AnimeListProps {
  animes: Anime[]
  emptyMessage: string
  onEdit: (anime: Anime) => void
  onDelete: (anime: Anime) => void
  onNextEpisode: (id: string) => void
}

export default function AnimeList({ animes, emptyMessage, onEdit, onDelete, onNextEpisode }: AnimeListProps) {
  if (animes.length === 0) {
    return <p className="rounded bg-panel px-4 py-12 text-center text-sm text-muted">{emptyMessage}</p>
  }

  const groups = STATUS_ORDER.map((status) => ({
    status,
    items: animes.filter((anime) => anime.status === status),
  })).filter((group) => group.items.length > 0)

  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <section key={group.status}>
          <h2 className="mb-3 text-lg font-semibold text-muted">{STATUS_LABELS[group.status]}</h2>
          <div className="overflow-hidden rounded bg-panel shadow-[0_14px_30px_rgba(0,0,0,0.12)]">
            <div className="hidden grid-cols-[2.5rem_1fr_4rem_6rem_7rem] gap-x-4 px-4 pt-3 pb-2 text-sm font-semibold text-muted sm:grid">
              <span />
              <span>Başlık</span>
              <span className="text-center">Puan</span>
              <span className="text-center">İlerleme</span>
              <span className="text-center">Tür</span>
            </div>
            {group.items.map((anime) => (
              <AnimeRow key={anime.id} anime={anime} onEdit={onEdit} onDelete={onDelete} onNextEpisode={onNextEpisode} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
