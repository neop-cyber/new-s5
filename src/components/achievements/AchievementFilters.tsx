import { useState, useEffect } from 'react'
import { useQueryStates, parseAsString } from 'nuqs'
import {
  TextField,
  Box,
  Button,
  Stack,
  useTheme,
} from '@mui/material'
import { FilterList, Clear } from '@mui/icons-material'
import type { AchievementCategory } from '../../types/achievement'
import { useDebouncedCallback } from '../../hooks/useDebounce'
import CategorySelect from './CategorySelect'

export default function AchievementFilters() {
  const theme = useTheme()
  const [filters, setFilters] = useQueryStates({
    search: parseAsString,
    category: parseAsString,
    dateFrom: parseAsString,
    dateTo: parseAsString,
  })
  const [searchValue, setSearchValue] = useState(filters.search || '')

  // Debounce search input
  useDebouncedCallback(
    searchValue,
    (debouncedValue) => {
      setFilters({ search: debouncedValue || null })
    },
    500
  )

  // Sync searchValue with URL when filters change externally
  useEffect(() => {
    setSearchValue(filters.search || '')
  }, [filters.search])

  const hasFilters =
    filters.search || filters.category || filters.dateFrom || filters.dateTo

  const handleClear = () => {
    setSearchValue('')
    setFilters({
      search: null,
      category: null,
      dateFrom: null,
      dateTo: null,
    })
  }

  return (
    <Box sx={{ mb: 3, p: 2, bgcolor: 'background.paper', borderRadius: 2 }}>
      <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
        <TextField
          label="Search"
          placeholder="Search by title or description..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          size="small"
          sx={{ minWidth: 200, flexGrow: 1 }}
          InputProps={{
            startAdornment: <FilterList sx={{ mr: 1, color: 'text.secondary' }} />,
          }}
        />

        <CategorySelect
          value={(filters.category as AchievementCategory) || ''}
          onChange={(value) =>
            setFilters({ category: (value || null) as AchievementCategory | null })
          }
          label="Category"
          size="small"
          sx={{ minWidth: 150 }}
        />

        <TextField
          label="From Date"
          type="date"
          value={filters.dateFrom || ''}
          onChange={(e) => setFilters({ dateFrom: e.target.value || null })}
          size="small"
          InputLabelProps={{ shrink: true }}
          sx={{
            minWidth: 150,
            '& input[type="date"]::-webkit-calendar-picker-indicator': {
              opacity: 1,
              cursor: 'pointer',
              filter: theme.palette.mode === 'dark' 
                ? 'brightness(0) invert(1)' 
                : 'brightness(0) saturate(100%)',
            },
            '& input[type="date"]::-webkit-calendar-picker-indicator:hover': {
              opacity: 0.7,
            },
          }}
        />

        <TextField
          label="To Date"
          type="date"
          value={filters.dateTo || ''}
          onChange={(e) => setFilters({ dateTo: e.target.value || null })}
          size="small"
          InputLabelProps={{ shrink: true }}
          sx={{
            minWidth: 150,
            '& input[type="date"]::-webkit-calendar-picker-indicator': {
              opacity: 1,
              cursor: 'pointer',
              filter: theme.palette.mode === 'dark' 
                ? 'brightness(0) invert(1)' 
                : 'brightness(0) saturate(100%)',
            },
            '& input[type="date"]::-webkit-calendar-picker-indicator:hover': {
              opacity: 0.7,
            },
          }}
        />

        {hasFilters && (
          <Button
            startIcon={<Clear />}
            onClick={handleClear}
            variant="outlined"
            size="small"
          >
            Clear
          </Button>
        )}
      </Stack>
    </Box>
  )
}
