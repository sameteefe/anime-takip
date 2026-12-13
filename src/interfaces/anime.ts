export type AnimeStatus = 'watching' | 'completed' | 'planned' | 'dropped'

export interface Anime {
  id: string
  title: string
  genre: string
  totalEpisodes: number
  watchedEpisodes: number
  status: AnimeStatus
  score: number | null
  coverImage?: string | null
  createdAt: string
}

export type AnimeFormData = Omit<Anime, 'id' | 'createdAt'>

export type StatusFilter = AnimeStatus | 'all'

export interface AnimeSearchResult {
  id: number
  title: string
  coverImage: string | null
  episodes: number | null
  genre: string
  year: number | null
  format: string | null
}
