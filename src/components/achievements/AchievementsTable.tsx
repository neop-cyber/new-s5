import { useState } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TextField,
  Box,
  Tooltip,
  useTheme,
} from '@mui/material'
import CategorySelect from './CategorySelect'
import { Delete, Save, Cancel } from '@mui/icons-material'
import { useAppDispatch } from '../../store/hooks'
import { updateAchievement, deleteAchievement } from '../../store/slices/achievementsSlice'
import type { Achievement } from '../../types/achievement'
import { formatDate } from '../../utils/dateFormatters'
import { toast } from 'sonner'

interface AchievementsTableProps {
  achievements: Achievement[]
}

export default function AchievementsTable({
  achievements,
}: AchievementsTableProps) {
  const dispatch = useAppDispatch()
  const theme = useTheme()
  const [editingRowId, setEditingRowId] = useState<string | null>(null)
  const [editValues, setEditValues] = useState<Partial<Achievement>>({})

  const handleEditStart = (achievement: Achievement) => {
    setEditingRowId(achievement.id)
    setEditValues({
      title: achievement.title,
      description: achievement.description,
      date: achievement.date,
      category: achievement.category,
    })
  }

  const handleEditCancel = () => {
    setEditingRowId(null)
    setEditValues({})
  }

  const handleEditSave = (achievement: Achievement) => {
    if (!editingRowId) return

    const updatedAchievement: Achievement = {
      ...achievement,
      ...editValues,
    }

    dispatch(updateAchievement(updatedAchievement))
    toast.success('Achievement updated successfully')
    setEditingRowId(null)
    setEditValues({})
  }

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      dispatch(deleteAchievement(id))
      toast.success('Achievement deleted successfully')
    }
  }

  const renderCell = (achievement: Achievement, field: keyof Achievement) => {
    const isRowEditing = editingRowId === achievement.id
    const fieldValue = isRowEditing
      ? (editValues[field] ?? achievement[field])
      : achievement[field]

    if (isRowEditing) {
      if (field === 'category') {
        return (
          <CategorySelect
            value={fieldValue as Achievement['category']}
            onChange={(value) =>
              setEditValues({ ...editValues, category: value as Achievement['category'] })
            }
            size="small"
            fullWidth
          />
        )
      } else if (field === 'date') {
        return (
          <TextField
            type="date"
            value={fieldValue as string}
            onChange={(e) => setEditValues({ ...editValues, date: e.target.value })}
            size="small"
            fullWidth
            InputLabelProps={{ shrink: true }}
            sx={{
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
        )
      } else {
        return (
          <TextField
            value={fieldValue as string}
            onChange={(e) => setEditValues({ ...editValues, [field]: e.target.value })}
            size="small"
            fullWidth
            multiline={field === 'description'}
            rows={field === 'description' ? 3 : 1}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                handleEditCancel()
              }
            }}
          />
        )
      }
    }

    return (
      <Box
        sx={{
          flex: 1,
          cursor: 'pointer',
          padding: '4px 8px',
          borderRadius: '4px',
          transition: 'background-color 0.2s',
          '&:hover': {
            backgroundColor: 'action.hover',
          },
        }}
        onClick={() => handleEditStart(achievement)}
      >
        {field === 'date'
          ? formatDate(achievement[field] as string)
          : field === 'category'
            ? String(achievement[field]).charAt(0).toUpperCase() +
              String(achievement[field]).slice(1)
            : achievement[field]}
      </Box>
    )
  }

  if (achievements.length === 0) {
    return (
      <TableContainer component={Paper}>
        <Box sx={{ p: 4, textAlign: 'center', color: 'text.secondary' }}>
          No achievements found
        </Box>
      </TableContainer>
    )
  }

  return (
    <TableContainer
      component={Paper}
      sx={{
        maxWidth: '100%',
        overflowX: 'auto',
        '& .MuiTable-root': {
          minWidth: 600,
        },
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell
              sx={{
                minWidth: { xs: 120, sm: 150 },
                display: { xs: 'table-cell', sm: 'table-cell' },
              }}
            >
              Title
            </TableCell>
            <TableCell
              sx={{
                minWidth: { xs: 150, sm: 200 },
                maxWidth: { xs: 200, sm: 400 },
                display: { xs: 'none', md: 'table-cell' },
              }}
            >
              Description
            </TableCell>
            <TableCell
              sx={{
                minWidth: { xs: 100, sm: 120 },
                display: { xs: 'table-cell', sm: 'table-cell' },
              }}
            >
              Date
            </TableCell>
            <TableCell
              sx={{
                minWidth: { xs: 100, sm: 120 },
                display: { xs: 'none', sm: 'table-cell' },
              }}
            >
              Category
            </TableCell>
            <TableCell
              align="right"
              sx={{
                minWidth: { xs: 80, sm: 100 },
                position: { xs: 'sticky', sm: 'static' },
                right: { xs: 0, sm: 'auto' },
                backgroundColor: { xs: 'background.paper', sm: 'transparent' },
                zIndex: { xs: 1, sm: 'auto' },
              }}
            >
              Actions
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {achievements.map((achievement) => (
            <TableRow key={achievement.id} hover>
              <TableCell
                sx={{
                  display: { xs: 'table-cell', sm: 'table-cell' },
                  fontWeight: { xs: 'bold', sm: 'normal' },
                }}
              >
                {renderCell(achievement, 'title')}
                {editingRowId !== achievement.id && (
                  <Box
                    sx={{
                      display: { xs: 'block', md: 'none' },
                      mt: 0.5,
                      fontSize: '0.75rem',
                      color: 'text.secondary',
                    }}
                  >
                    {achievement.description.length > 50
                      ? `${achievement.description.substring(0, 50)}...`
                      : achievement.description}
                  </Box>
                )}
              </TableCell>
              <TableCell
                sx={{
                  maxWidth: { xs: 200, sm: 400 },
                  display: { xs: 'none', md: 'table-cell' },
                }}
              >
                {renderCell(achievement, 'description')}
              </TableCell>
              <TableCell
                sx={{
                  display: { xs: 'table-cell', sm: 'table-cell' },
                  fontSize: { xs: '0.875rem', sm: '1rem' },
                }}
              >
                {renderCell(achievement, 'date')}
              </TableCell>
              <TableCell
                sx={{
                  display: { xs: 'none', sm: 'table-cell' },
                }}
              >
                {renderCell(achievement, 'category')}
              </TableCell>
              <TableCell
                align="right"
                sx={{
                  position: { xs: 'sticky', sm: 'static' },
                  right: { xs: 0, sm: 'auto' },
                  backgroundColor: { xs: 'background.paper', sm: 'transparent' },
                  zIndex: { xs: 1, sm: 'auto' },
                }}
              >
                {editingRowId === achievement.id ? (
                  <Box
                    sx={{
                      display: 'flex',
                      gap: { xs: 0.5, sm: 1 },
                      justifyContent: 'flex-end',
                    }}
                  >
                    <Tooltip title="Save">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleEditSave(achievement)}
                      >
                        <Save fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Cancel">
                      <IconButton
                        size="small"
                        color="error"
                        onClick={handleEditCancel}
                      >
                        <Cancel fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                ) : (
                  <Tooltip title="Delete">
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleDelete(achievement.id, achievement.title)}
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  </Tooltip>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
