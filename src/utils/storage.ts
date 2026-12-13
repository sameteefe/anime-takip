import type { Anime } from '../interfaces/anime'

const STORAGE_KEY = 'anime-takip:liste'

export function loadAnimes(): Anime[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    const parsed = saved === null ? [] : JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveAnimes(animes: Anime[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(animes))
  } catch (error) {
    console.error('Veriler kaydedilemedi:', error)
  }
}
