import { useState, type FormEvent } from 'react'
import type { AnimeFormData, AnimeSearchResult, AnimeStatus } from '../interfaces/anime'
import AnimeCover from './AnimeCover'
import AnimeSearch from './AnimeSearch'
import { GENRES, STATUS_LABELS } from '../utils/constants'

interface AnimeFormProps {
  initialData?: AnimeFormData
  submitLabel: string
  onSubmit: (data: AnimeFormData) => void
  onCancel: () => void
}

type Errors = Partial<Record<'title' | 'totalEpisodes' | 'watchedEpisodes', string>>

const EMPTY_FORM: AnimeFormData = {
  title: '',
  genre: GENRES[0],
  totalEpisodes: 12,
  watchedEpisodes: 0,
  status: 'planned',
  score: null,
  coverImage: null,
}

const inputClass =
  'w-full rounded bg-field px-3 py-2 text-sm text-soft placeholder-muted/60 outline-none focus:ring-2 focus:ring-accent/50'

export default function AnimeForm({ initialData, submitLabel, onSubmit, onCancel }: AnimeFormProps) {
  const start = initialData ?? EMPTY_FORM
  const [title, setTitle] = useState(start.title)
  const [genre, setGenre] = useState(start.genre)
  const [totalEpisodes, setTotalEpisodes] = useState(String(start.totalEpisodes))
  const [watchedEpisodes, setWatchedEpisodes] = useState(String(start.watchedEpisodes))
  const [status, setStatus] = useState<AnimeStatus>(start.status)
  const [score, setScore] = useState(start.score === null ? '' : String(start.score))
  const [coverImage, setCoverImage] = useState(start.coverImage ?? null)
  const [errors, setErrors] = useState<Errors>({})

  function handleSelect(result: AnimeSearchResult) {
    setTitle(result.title)
    setGenre(result.genre)
    setCoverImage(result.coverImage)
    if (result.episodes) {
      setTotalEpisodes(String(result.episodes))
      if (Number(watchedEpisodes) > result.episodes) setWatchedEpisodes('0')
    }
    setErrors({})
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()

    const total = Number(totalEpisodes)
    const watched = status === 'completed' ? total : Number(watchedEpisodes)
    const newErrors: Errors = {}

    if (title.trim().length < 2) newErrors.title = 'Anime adı en az 2 karakter olmalı.'
    if (!Number.isInteger(total) || total < 1 || total > 5000) {
      newErrors.totalEpisodes = 'Bölüm sayısı 1 ile 5000 arasında olmalı.'
    }
    if (!Number.isInteger(watched) || watched < 0) {
      newErrors.watchedEpisodes = 'İzlenen bölüm 0 veya daha büyük olmalı.'
    } else if (watched > total) {
      newErrors.watchedEpisodes = 'İzlenen bölüm, toplam bölümden fazla olamaz.'
    }

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    onSubmit({
      title: title.trim(),
      genre,
      totalEpisodes: total,
      watchedEpisodes: watched,
      status,
      score: score === '' ? null : Number(score),
      coverImage,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {!initialData && <AnimeSearch onSelect={handleSelect} />}

      <div className="flex items-start gap-3">
        <AnimeCover key={coverImage} title={title || '?'} src={coverImage} />
        <div className="flex-1">
          <label htmlFor="title" className="mb-1.5 block text-xs font-semibold text-muted">
            Anime adı
          </label>
          <input
            id="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Örn. One Piece"
            className={inputClass}
            autoFocus={Boolean(initialData)}
          />
          {errors.title && <p className="mt-1 text-xs text-[#e85d75]">{errors.title}</p>}
          {coverImage && (
            <button type="button" onClick={() => setCoverImage(null)} className="mt-1 text-xs text-muted hover:text-soft">
              Kapak resmini kaldır
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="genre" className="mb-1.5 block text-xs font-semibold text-muted">
            Tür
          </label>
          <select id="genre" value={genre} onChange={(event) => setGenre(event.target.value)} className={inputClass}>
            {GENRES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="status" className="mb-1.5 block text-xs font-semibold text-muted">
            Durum
          </label>
          <select
            id="status"
            value={status}
            onChange={(event) => setStatus(event.target.value as AnimeStatus)}
            className={inputClass}
          >
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="totalEpisodes" className="mb-1.5 block text-xs font-semibold text-muted">
            Toplam bölüm
          </label>
          <input
            id="totalEpisodes"
            type="number"
            min={1}
            value={totalEpisodes}
            onChange={(event) => setTotalEpisodes(event.target.value)}
            className={inputClass}
          />
          {errors.totalEpisodes && <p className="mt-1 text-xs text-[#e85d75]">{errors.totalEpisodes}</p>}
        </div>
        <div>
          <label htmlFor="watchedEpisodes" className="mb-1.5 block text-xs font-semibold text-muted">
            İzlenen bölüm
          </label>
          <input
            id="watchedEpisodes"
            type="number"
            min={0}
            value={status === 'completed' ? totalEpisodes : watchedEpisodes}
            onChange={(event) => setWatchedEpisodes(event.target.value)}
            disabled={status === 'completed'}
            className={`${inputClass} disabled:opacity-50`}
          />
          {errors.watchedEpisodes && <p className="mt-1 text-xs text-[#e85d75]">{errors.watchedEpisodes}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="score" className="mb-1.5 block text-xs font-semibold text-muted">
          Puan
        </label>
        <select id="score" value={score} onChange={(event) => setScore(event.target.value)} className={inputClass}>
          <option value="">Puanlanmadı</option>
          {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((value) => (
            <option key={value} value={value}>
              {value} / 10
            </option>
          ))}
        </select>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm text-muted hover:text-soft"
        >
          Vazgeç
        </button>
        <button
          type="submit"
          className="rounded bg-accent px-5 py-2 text-sm font-semibold text-white hover:brightness-110"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
