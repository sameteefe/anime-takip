import type { AnimeSearchResult } from '../interfaces/anime'
import { ANILIST_GENRES, GENRES } from '../utils/constants'

const API_URL = 'https://graphql.anilist.co'

const SEARCH_QUERY = `
  query ($search: String) {
    Page(perPage: 6) {
      media(search: $search, type: ANIME, isAdult: false, sort: SEARCH_MATCH) {
        id
        title { romaji english }
        coverImage { medium }
        episodes
        genres
        seasonYear
        format
      }
    }
  }
`

interface AniListMedia {
  id: number
  title: { romaji: string | null; english: string | null }
  coverImage: { medium: string | null } | null
  episodes: number | null
  genres: string[] | null
  seasonYear: number | null
  format: string | null
}

function toGenre(genres: string[] | null) {
  const match = (genres ?? []).find((genre) => genre in ANILIST_GENRES)
  return match ? ANILIST_GENRES[match] : GENRES[0]
}

export async function searchAnime(search: string, signal?: AbortSignal): Promise<AnimeSearchResult[]> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ query: SEARCH_QUERY, variables: { search } }),
    signal,
  })

  if (!response.ok) throw new Error(`AniList isteği başarısız: ${response.status}`)

  const json = await response.json()
  const media: AniListMedia[] = json.data?.Page?.media ?? []

  return media.map((item) => ({
    id: item.id,
    title: item.title.english ?? item.title.romaji ?? 'İsimsiz',
    coverImage: item.coverImage?.medium ?? null,
    episodes: item.episodes,
    genre: toGenre(item.genres),
    year: item.seasonYear,
    format: item.format,
  }))
}
