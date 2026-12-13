import type { AnimeStatus } from '../interfaces/anime'

export const STATUS_LABELS: Record<AnimeStatus, string> = {
  watching: 'İzleniyor',
  completed: 'Tamamlandı',
  planned: 'İzlenecek',
  dropped: 'Bırakıldı',
}

export const STATUS_ORDER: AnimeStatus[] = ['watching', 'planned', 'completed', 'dropped']

export const COVER_COLORS = ['#3db4f2', '#c063ff', '#f779a4', '#e85d75', '#f79a63', '#7bd555', '#4bc4b4', '#8b8bf5']

export const GENRES = [
  'Aksiyon',
  'Macera',
  'Bilim Kurgu',
  'Dram',
  'Fantastik',
  'Gizem',
  'Gerilim',
  'Komedi',
  'Korku',
  'Mecha',
  'Müzik',
  'Psikolojik',
  'Romantik',
  'Slice of Life',
  'Spor',
  'Doğaüstü',
]

export const ANILIST_GENRES: Record<string, string> = {
  Action: 'Aksiyon',
  Adventure: 'Macera',
  'Sci-Fi': 'Bilim Kurgu',
  Drama: 'Dram',
  Fantasy: 'Fantastik',
  Mystery: 'Gizem',
  Thriller: 'Gerilim',
  Comedy: 'Komedi',
  Horror: 'Korku',
  Mecha: 'Mecha',
  Music: 'Müzik',
  Psychological: 'Psikolojik',
  Romance: 'Romantik',
  'Slice of Life': 'Slice of Life',
  Sports: 'Spor',
  Supernatural: 'Doğaüstü',
}

export const FORMAT_LABELS: Record<string, string> = {
  TV: 'TV',
  TV_SHORT: 'TV Kısa',
  MOVIE: 'Film',
  SPECIAL: 'Özel',
  OVA: 'OVA',
  ONA: 'ONA',
  MUSIC: 'Müzik',
}
