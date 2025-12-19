export type AchievementCategory = 'work' | 'personal' | 'education' | 'award' | 'other'

export interface Achievement {
  id: string
  title: string
  description: string
  date: string // ISO date string
  category: AchievementCategory
}

export interface AchievementFilters {
  search?: string
  category?: AchievementCategory
  dateFrom?: string
  dateTo?: string
}
