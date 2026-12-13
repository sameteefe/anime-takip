import type { Anime, StatusFilter } from '../interfaces/anime'
import { STATUS_LABELS, STATUS_ORDER } from '../utils/constants'

interface StatusTabsProps {
  animes: Anime[]
  active: StatusFilter
  onChange: (filter: StatusFilter) => void
}

export default function StatusTabs({ animes, active, onChange }: StatusTabsProps) {
  const tabs: { value: StatusFilter; label: string; count: number }[] = [
    { value: 'all', label: 'Tümü', count: animes.length },
    ...STATUS_ORDER.map((status) => ({
      value: status,
      label: STATUS_LABELS[status],
      count: animes.filter((anime) => anime.status === status).length,
    })),
  ]

  return (
    <div>
      <h3 className="mb-2 px-2 text-xs font-semibold tracking-wide text-muted uppercase">Listeler</h3>
      <div className="flex flex-wrap gap-1 lg:flex-col">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => onChange(tab.value)}
            className={`flex items-center justify-between gap-3 rounded px-2 py-1.5 text-sm ${
              active === tab.value ? 'bg-panel text-soft' : 'text-muted hover:text-soft'
            }`}
          >
            {tab.label}
            <span className="text-xs">{tab.count}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
