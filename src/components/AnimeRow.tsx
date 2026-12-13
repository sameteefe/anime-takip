import type { Anime } from '../interfaces/anime'
import AnimeCover from './AnimeCover'

interface AnimeRowProps {
  anime: Anime
  onEdit: (anime: Anime) => void
  onDelete: (anime: Anime) => void
  onNextEpisode: (id: string) => void
}

export default function AnimeRow({ anime, onEdit, onDelete, onNextEpisode }: AnimeRowProps) {
  const canWatchNext = anime.watchedEpisodes < anime.totalEpisodes && anime.status !== 'dropped'

  return (
    <article className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 px-4 py-2 hover:bg-white/[0.03] sm:grid-cols-[2.5rem_1fr_4rem_6rem_7rem]">
      <AnimeCover key={anime.coverImage} title={anime.title} src={anime.coverImage} />

      <div className="min-w-0 sm:flex sm:items-center sm:gap-4">
        <h3 className="truncate text-sm font-semibold text-soft group-hover:text-accent">{anime.title}</h3>
        <div className="flex shrink-0 gap-3 text-xs">
          <button onClick={() => onEdit(anime)} className="text-muted hover:text-accent sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100">
            Düzenle
          </button>
          <button onClick={() => onDelete(anime)} className="text-muted hover:text-[#e85d75] sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100">
            Sil
          </button>
          <span className="text-muted sm:hidden">{anime.genre}</span>
        </div>
      </div>

      <span className="hidden text-center text-sm sm:block">{anime.score ?? ''}</span>

      <div className="flex items-center justify-end gap-1.5 text-sm sm:justify-center">
        <span>
          {anime.watchedEpisodes}/{anime.totalEpisodes}
        </span>
        {canWatchNext && (
          <button
            onClick={() => onNextEpisode(anime.id)}
            aria-label="+1 Bölüm"
            title="+1 Bölüm"
            className="leading-none text-muted hover:text-accent sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100"
          >
            +
          </button>
        )}
      </div>

      <span className="hidden text-center text-sm text-muted sm:block">{anime.genre}</span>
    </article>
  )
}
