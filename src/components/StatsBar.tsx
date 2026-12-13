import type { Anime } from '../interfaces/anime'

interface StatsBarProps {
  animes: Anime[]
}

export default function StatsBar({ animes }: StatsBarProps) {
  const totalEpisodes = animes.reduce((sum, anime) => sum + anime.watchedEpisodes, 0)
  const scored = animes.filter((anime) => anime.score !== null)
  const averageScore =
    scored.length === 0 ? '-' : (scored.reduce((sum, anime) => sum + (anime.score ?? 0), 0) / scored.length).toFixed(1)
  const days = ((totalEpisodes * 24) / 60 / 24).toFixed(1)

  const stats = [
    { label: 'Anime', value: animes.length },
    { label: 'Bölüm', value: totalEpisodes },
    { label: 'Gün', value: days },
    { label: 'Ort. Puan', value: averageScore },
  ]

  return (
    <div className="grid grid-cols-4 gap-y-4 rounded bg-panel py-4 lg:grid-cols-2">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <p className="text-lg font-bold text-accent">{stat.value}</p>
          <p className="text-xs text-muted">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}
