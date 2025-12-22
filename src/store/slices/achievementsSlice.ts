import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Achievement } from '../../types/achievement'
import {
  loadAchievementsFromStorage,
  saveAchievementsToStorage,
} from '../../utils/localStorage'

interface AchievementsState {
  achievements: Achievement[]
}

// Sample data for first-time users
const sampleAchievements: Achievement[] = [
  {
    id: '1',
    title: 'Led React Migration',
    description:
      'Successfully migrated legacy Angular application to React, improving performance by 40%',
    date: '2023-01-15',
    category: 'work',
  },
  {
    id: '2',
    title: 'Built Design System',
    description:
      'Architected comprehensive design system with 100+ reusable components',
    date: '2022-06-20',
    category: 'work',
  },
  {
    id: '3',
    title: 'Mentored Team',
    description: 'Mentored team of 5 junior developers on React best practices',
    date: '2023-03-10',
    category: 'personal',
  },
  {
    id: '4',
    title: 'Completed Advanced Course',
    description: 'Completed advanced TypeScript and React patterns course',
    date: '2022-09-05',
    category: 'education',
  },
  {
    id: '5',
    title: 'Best Performance Award',
    description: 'Received award for outstanding performance in Q4 2023',
    date: '2023-12-01',
    category: 'award',
  },
  {
    id: '6',
    title: 'Launched Production App',
    description: 'Successfully launched production application serving 1M+ users',
    date: '2023-05-12',
    category: 'work',
  },
  {
    id: '7',
    title: 'Open Source Contributor',
    description: 'Contributed to major open source projects with 50+ merged PRs',
    date: '2023-07-22',
    category: 'personal',
  },
  {
    id: '8',
    title: 'Tech Conference Speaker',
    description: 'Presented at ReactConf 2023 on advanced state management patterns',
    date: '2023-06-15',
    category: 'personal',
  },
  {
    id: '9',
    title: 'Certified AWS Solutions Architect',
    description: 'Earned AWS Solutions Architect Associate certification',
    date: '2022-11-30',
    category: 'education',
  },
  {
    id: '10',
    title: 'Team Excellence Award',
    description: 'Recognized for exceptional teamwork and collaboration',
    date: '2023-08-20',
    category: 'award',
  },
  {
    id: '11',
    title: 'Optimized Database Queries',
    description: 'Reduced database query time by 70% through optimization',
    date: '2023-04-08',
    category: 'work',
  },
  {
    id: '12',
    title: 'Built Microservices Architecture',
    description: 'Designed and implemented scalable microservices architecture',
    date: '2023-02-14',
    category: 'work',
  },
  {
    id: '13',
    title: 'Published Technical Blog',
    description: 'Published 20+ technical articles on React and TypeScript',
    date: '2023-09-10',
    category: 'personal',
  },
  {
    id: '14',
    title: 'Completed Machine Learning Course',
    description: 'Finished comprehensive ML course with TensorFlow and PyTorch',
    date: '2022-12-18',
    category: 'education',
  },
  {
    id: '15',
    title: 'Innovation Award',
    description: 'Won innovation award for breakthrough product feature',
    date: '2023-10-05',
    category: 'award',
  },
  {
    id: '16',
    title: 'Implemented CI/CD Pipeline',
    description: 'Set up automated CI/CD pipeline reducing deployment time by 80%',
    date: '2023-03-25',
    category: 'work',
  },
  {
    id: '17',
    title: 'Organized Tech Meetup',
    description: 'Organized monthly tech meetup with 200+ attendees',
    date: '2023-08-15',
    category: 'personal',
  },
  {
    id: '18',
    title: 'Advanced React Patterns Course',
    description: 'Completed course on advanced React patterns and hooks',
    date: '2023-01-20',
    category: 'education',
  },
  {
    id: '19',
    title: 'Employee of the Year',
    description: 'Selected as Employee of the Year for outstanding contributions',
    date: '2023-12-15',
    category: 'award',
  },
  {
    id: '20',
    title: 'Reduced Bundle Size',
    description: 'Optimized webpack configuration reducing bundle size by 50%',
    date: '2023-05-30',
    category: 'work',
  },
  {
    id: '21',
    title: 'Created YouTube Channel',
    description: 'Started educational YouTube channel with 10K+ subscribers',
    date: '2023-07-08',
    category: 'personal',
  },
  {
    id: '22',
    title: 'GraphQL Mastery Course',
    description: 'Completed comprehensive GraphQL course with Apollo and Relay',
    date: '2022-10-12',
    category: 'education',
  },
  {
    id: '23',
    title: 'Customer Satisfaction Award',
    description: 'Achieved highest customer satisfaction score in company history',
    date: '2023-11-22',
    category: 'award',
  },
  {
    id: '24',
    title: 'Implemented Test Coverage',
    description: 'Increased test coverage from 40% to 90% across codebase',
    date: '2023-04-18',
    category: 'work',
  },
  {
    id: '25',
    title: 'Tech Podcast Guest',
    description: 'Featured as guest on popular tech podcast discussing React',
    date: '2023-09-28',
    category: 'personal',
  },
]

// Load from localStorage or use sample data
const loadInitialAchievements = (): Achievement[] => {
  const stored = loadAchievementsFromStorage()
  if (stored && stored.length > 0) {
    return stored
  }
  // If no stored data, use sample data and save it
  saveAchievementsToStorage(sampleAchievements)
  return sampleAchievements
}

const initialState: AchievementsState = {
  achievements: loadInitialAchievements(),
}

const achievementsSlice = createSlice({
  name: 'achievements',
  initialState,
  reducers: {
    addAchievement: (state, action: PayloadAction<Omit<Achievement, 'id'>>) => {
      const newAchievement: Achievement = {
        ...action.payload,
        id: Date.now().toString(),
      }
      // Add new achievement at the top of the list
      state.achievements.unshift(newAchievement)
      // Save to localStorage
      saveAchievementsToStorage(state.achievements)
    },
    updateAchievement: (state, action: PayloadAction<Achievement>) => {
      const index = state.achievements.findIndex(
        (a) => a.id === action.payload.id
      )
      if (index !== -1) {
        state.achievements[index] = action.payload
        // Save to localStorage
        saveAchievementsToStorage(state.achievements)
      }
    },
    deleteAchievement: (state, action: PayloadAction<string>) => {
      state.achievements = state.achievements.filter(
        (a) => a.id !== action.payload
      )
      // Save to localStorage
      saveAchievementsToStorage(state.achievements)
    },
  },
})

export const { addAchievement, updateAchievement, deleteAchievement } =
  achievementsSlice.actions
export default achievementsSlice.reducer
