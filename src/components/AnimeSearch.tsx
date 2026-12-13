import { useEffect, useState } from 'react'
import type { AnimeSearchResult } from '../interfaces/anime'
import { searchAnime } from '../services/anilist'
import { FORMAT_LABELS } from '../utils/constants'
import AnimeCover from './AnimeCover'

interface AnimeSearchProps {
  onSelect: (result: AnimeSearchResult) => void
}

type SearchState = 'idle' | 'loading' | 'done' | 'error'

export default function AnimeSearch({ onSelect }: AnimeSearchProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<AnimeSearchResult[]>([])
  const [state, setState] = useState<SearchState>('idle')

  useEffect(() => {
    const text = query.trim()
    if (text.length < 2) return

    const controller = new AbortController()
    const timer = setTimeout(async () => {
      setState('loading')
      try {
        setResults(await searchAnime(text, controller.signal))
        setState('done')
      } catch (error) {
        if (!controller.signal.aborted) {
          console.warn(error)
          setState('error')
        }
      }
    }, 400)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query])

  function handleChange(value: string) {
    setQuery(value)
    if (value.trim().length < 2) {
      setResults([])
      setState('idle')
    }
  }

  function handleSelect(result: AnimeSearchResult) {
    onSelect(result)
    setQuery('')
    setResults([])
    setState('idle')
  }

  return (
    <div className="rounded bg-field p-3">
      <label htmlFor="anilist-search" className="mb-1.5 block text-xs font-semibold text-muted">
        AniList'te ara
      </label>
      <input
        id="anilist-search"
        value={query}
        onChange={(event) => handleChange(event.target.value)}
        placeholder="Anime adını yaz, bilgiler otomatik dolsun..."
        className="w-full rounded bg-panel px-3 py-2 text-sm text-soft placeholder-muted/60 outline-none focus:ring-2 focus:ring-accent/50"
        autoComplete="off"
        autoFocus
      />

      {state === 'loading' && <p className="mt-2 text-xs text-muted">Aranıyor...</p>}
      {state === 'error' && (
        <p className="mt-2 text-xs text-[#e85d75]">Arama yapılamadı. Bilgileri aşağıya elle girebilirsin.</p>
      )}
      {state === 'done' && results.length === 0 && <p className="mt-2 text-xs text-muted">Sonuç bulunamadı.</p>}

      {results.length > 0 && (
        <ul className="mt-2 max-h-64 overflow-y-auto">
          {results.map((result) => (
            <li key={result.id}>
              <button
                type="button"
                onClick={() => handleSelect(result)}
                className="flex w-full items-center gap-3 [&>*:first-child]:shrink-0 rounded p-1.5 text-left hover:bg-panel"
              >
                <AnimeCover title={result.title} src={result.coverImage} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-soft">{result.title}</p>
                  <p className="flex gap-2 text-xs text-muted">
                    {[
                      result.year,
                      result.format && (FORMAT_LABELS[result.format] ?? result.format),
                      result.episodes && `${result.episodes} bölüm`,
                    ]
                      .filter(Boolean)
                      .map((info, index) => (
                        <span key={index} className={index > 0 ? "before:mr-2 before:content-['·']" : ''}>
                          {info}
                        </span>
                      ))}
                  </p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
