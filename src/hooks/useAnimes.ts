import { useEffect, useState } from 'react'
import type { Anime, AnimeFormData } from '../interfaces/anime'
import { loadAnimes, saveAnimes } from '../utils/storage'

export function useAnimes() {
  const [animes, setAnimes] = useState<Anime[]>(loadAnimes)

  useEffect(() => {
    saveAnimes(animes)
  }, [animes])

  function addAnime(data: AnimeFormData) {
    const anime: Anime = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    setAnimes((current) => [anime, ...current])
  }

  function updateAnime(id: string, data: AnimeFormData) {
    setAnimes((current) =>
      current.map((anime) => (anime.id === id ? { ...anime, ...data } : anime)),
    )
  }

  function deleteAnime(id: string) {
    setAnimes((current) => current.filter((anime) => anime.id !== id))
  }

  function watchNextEpisode(id: string) {
    setAnimes((current) =>
      current.map((anime) => {
        if (anime.id !== id || anime.watchedEpisodes >= anime.totalEpisodes) return anime
        const watchedEpisodes = anime.watchedEpisodes + 1
        const finished = watchedEpisodes === anime.totalEpisodes
        return {
          ...anime,
          watchedEpisodes,
          status: finished ? 'completed' : 'watching',
        }
      }),
    )
  }

  return { animes, addAnime, updateAnime, deleteAnime, watchNextEpisode }
}
