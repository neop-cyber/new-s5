import { useState, useMemo, useEffect } from 'react'
import { useQueryStates, parseAsInteger, parseAsString } from 'nuqs'
import {
  Box,
  Container,
  Typography,
  Button,
  Pagination,
  ThemeProvider,
  createTheme,
  CssBaseline,
} from '@mui/material'
import { Add } from '@mui/icons-material'
import { useTheme as useCustomTheme } from '../contexts/ThemeContext'
import { useAppSelector } from '../store/hooks'
import { AchievementFilters, AchievementsTable, AchievementDialog } from '../components/achievements'
import type { Achievement, AchievementCategory } from '../types/achievement'
import { isDateInRange } from '../utils/dateFormatters'

export default function Achievements() {
  const customTheme = useCustomTheme()
  const achievements = useAppSelector((state) => state.achievements.achievements)
  const [dialogOpen, setDialogOpen] = useState(false)

  const [pagination, setPagination] = useQueryStates({
    page: parseAsInteger.withDefault(1),
    pageSize: parseAsInteger.withDefault(10),
  })

  const [filters] = useQueryStates({
    search: parseAsString,
    category: parseAsString,
    dateFrom: parseAsString,
    dateTo: parseAsString,
  })

  // Reset pagination to page 1 when filters change
  useEffect(() => {
    if (pagination.page !== 1) {
      setPagination({ page: 1 })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.search, filters.category, filters.dateFrom, filters.dateTo])

  // Create MUI theme based on custom theme
  const muiTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: customTheme.theme === 'dark' ? 'dark' : 'light',
          primary: {
            main: '#2563eb', // blue-600
          },
          secondary: {
            main: '#9333ea', // purple-600
          },
        },
      }),
    [customTheme.theme]
  )

  // Filter achievements
  const filteredAchievements = useMemo(() => {
    return achievements.filter((achievement: Achievement) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const matchesSearch =
          achievement.title.toLowerCase().includes(searchLower) ||
          achievement.description.toLowerCase().includes(searchLower)
        if (!matchesSearch) return false
      }

      // Category filter
      if (filters.category && achievement.category !== (filters.category as AchievementCategory)) {
        return false
      }

      // Date range filter
      if (filters.dateFrom || filters.dateTo) {
        if (!isDateInRange(achievement.date, filters.dateFrom || undefined, filters.dateTo || undefined)) {
          return false
        }
      }

      return true
    })
  }, [achievements, filters])

  // Paginate filtered achievements
  const paginatedAchievements = useMemo(() => {
    const startIndex = (pagination.page - 1) * pagination.pageSize
    const endIndex = startIndex + pagination.pageSize
    return filteredAchievements.slice(startIndex, endIndex)
  }, [filteredAchievements, pagination.page, pagination.pageSize])

  const totalPages = Math.ceil(filteredAchievements.length / pagination.pageSize)

  const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPagination({ page: value })
  }

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Container maxWidth="xl" sx={{ py: { xs: 2, sm: 3, md: 4 }, px: { xs: 2, sm: 3 } }}>
        <Box
          sx={{
            mb: { xs: 3, md: 4 },
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'stretch', sm: 'center' },
            gap: 2,
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            fontWeight="bold"
            sx={{ fontSize: { xs: '1.75rem', sm: '2rem', md: '2.125rem' } }}
          >
            Achievements
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setDialogOpen(true)}
            fullWidth={false}
            sx={{ width: { xs: '100%', sm: 'auto' } }}
          >
            Add Achievement
          </Button>
        </Box>

        <AchievementFilters />

        <Box sx={{ mb: { xs: 2, md: 3 } }}>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}
          >
            Showing {paginatedAchievements.length} of {filteredAchievements.length}{' '}
            achievements
          </Typography>
        </Box>

        <AchievementsTable achievements={paginatedAchievements} />

        {totalPages > 1 && (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              mt: { xs: 3, md: 4 },
              overflow: 'auto',
            }}
          >
            <Pagination
              count={totalPages}
              page={pagination.page}
              onChange={handlePageChange}
              color="primary"
              size="large"
              sx={{
                '& .MuiPagination-ul': {
                  flexWrap: 'nowrap',
                },
                '& .MuiPaginationItem-root': {
                  fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
                  minWidth: { xs: 32, sm: 40, md: 48 },
                  height: { xs: 32, sm: 40, md: 48 },
                },
              }}
            />
          </Box>
        )}

        <AchievementDialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
        />
      </Container>
    </ThemeProvider>
  )
}
