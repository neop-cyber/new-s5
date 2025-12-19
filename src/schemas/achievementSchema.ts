import { z } from 'zod'

export const achievementCategorySchema = z.enum([
  'work',
  'personal',
  'education',
  'award',
  'other',
])

export const achievementSchema = z.object({
  id: z.string().optional(), // Optional for new achievements
  title: z.string().min(1, 'Title is required').max(200, 'Title is too long'),
  description: z
    .string()
    .min(1, 'Description is required')
    .max(1000, 'Description is too long'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  category: achievementCategorySchema,
})

export const achievementFiltersSchema = z.object({
  search: z.string().optional(),
  category: achievementCategorySchema.optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
})

export type AchievementFormData = z.infer<typeof achievementSchema>
export type AchievementFiltersFormData = z.infer<
  typeof achievementFiltersSchema
>
