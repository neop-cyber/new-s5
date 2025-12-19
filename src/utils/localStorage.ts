import type { Achievement } from '../types/achievement'

const STORAGE_KEY = 'achievements'

export const loadAchievementsFromStorage = (): Achievement[] | null => {
  try {
    if (typeof window === 'undefined') {
      return null
    }

    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      return null
    }

    const parsed = JSON.parse(stored)
    
    // Validate that it's an array
    if (!Array.isArray(parsed)) {
      return null
    }

    return parsed
  } catch (error) {
    console.error('Error loading achievements from localStorage:', error)
    return null
  }
}

export const saveAchievementsToStorage = (achievements: Achievement[]): void => {
  try {
    if (typeof window === 'undefined') {
      return
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(achievements))
  } catch (error) {
    console.error('Error saving achievements to localStorage:', error)
    // Handle quota exceeded or other storage errors gracefully
  }
}
