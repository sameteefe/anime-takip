import { useState } from 'react'
import AnimeForm from '../components/AnimeForm'
import AnimeList from '../components/AnimeList'
import Modal from '../components/Modal'
import StatsBar from '../components/StatsBar'
import StatusTabs from '../components/StatusTabs'
import { useAnimes } from '../hooks/useAnimes'
import type { Anime, AnimeFormData, StatusFilter } from '../interfaces/anime'
import { normalizeForSearch } from '../utils/search'

export default function HomePage() {
  const { animes, addAnime, updateAnime, deleteAnime, watchNextEpisode } = useAnimes()
  const [filter, setFilter] = useState<StatusFilter>('all')
  const [search, setSearch] = useState('')
  const [isAdding, setIsAdding] = useState(false)
  const [editing, setEditing] = useState<Anime | null>(null)
  const [deleting, setDeleting] = useState<Anime | null>(null)

  const query = normalizeForSearch(search)
  const visibleAnimes = animes.filter(
    (anime) =>
      (filter === 'all' || anime.status === filter) &&
      normalizeForSearch(anime.title).includes(query),
  )

  function handleAdd(data: AnimeFormData) {
    addAnime(data)
    setIsAdding(false)
    setFilter('all')
  }

  function handleUpdate(data: AnimeFormData) {
    if (!editing) return
    updateAnime(editing.id, data)
    setEditing(null)
  }

  function handleDelete() {
    if (!deleting) return
    deleteAnime(deleting.id)
    setDeleting(null)
  }

  return (
    <div className="min-h-screen">
      <nav className="bg-nav">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
          <span className="text-lg font-bold text-soft">
            Anime<span className="text-accent">Takip</span>
          </span>
          <button
            onClick={() => setIsAdding(true)}
            className="rounded bg-accent px-4 py-1.5 text-sm font-semibold text-white hover:brightness-110"
          >
            + Anime Ekle
          </button>
        </div>
      </nav>

      <main className="mx-auto grid max-w-6xl items-start gap-8 px-5 py-8 lg:grid-cols-[14rem_1fr]">
        <aside className="space-y-6">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Anime ara..."
            className="w-full rounded bg-panel px-3 py-2 text-sm text-soft placeholder-muted/60 outline-none focus:ring-2 focus:ring-accent/50"
          />
          <StatusTabs animes={animes} active={filter} onChange={setFilter} />
          <StatsBar animes={animes} />
        </aside>

        <AnimeList
          animes={visibleAnimes}
          emptyMessage={animes.length === 0 ? 'Listen boş. İlk animeni ekleyerek başla.' : 'Bu filtreye uyan anime yok.'}
          onEdit={setEditing}
          onDelete={setDeleting}
          onNextEpisode={watchNextEpisode}
        />
      </main>

      {isAdding && (
        <Modal title="Yeni Anime Ekle" onClose={() => setIsAdding(false)}>
          <AnimeForm submitLabel="Ekle" onSubmit={handleAdd} onCancel={() => setIsAdding(false)} />
        </Modal>
      )}

      {editing && (
        <Modal title="Animeyi Düzenle" onClose={() => setEditing(null)}>
          <AnimeForm
            initialData={editing}
            submitLabel="Kaydet"
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}

      {deleting && (
        <Modal title="Animeyi Sil" onClose={() => setDeleting(null)}>
          <p className="text-sm text-muted">
            <span className="font-semibold text-soft">{deleting.title}</span> listenden silinecek. Emin misin?
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button
              onClick={() => setDeleting(null)}
              className="px-4 py-2 text-sm text-muted hover:text-soft"
            >
              Vazgeç
            </button>
            <button
              onClick={handleDelete}
              className="rounded bg-[#e85d75] px-5 py-2 text-sm font-semibold text-white hover:brightness-110"
            >
              Sil
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
