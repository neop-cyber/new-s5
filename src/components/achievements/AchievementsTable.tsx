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
  Select,
  MenuItem,
  Box,
  Tooltip,
  useTheme,
} from '@mui/material'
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
          <Select
            value={fieldValue as string}
            onChange={(e) =>
              setEditValues({ ...editValues, category: e.target.value as Achievement['category'] })
            }
            size="small"
            fullWidth
          >
            <MenuItem value="work">Work</MenuItem>
            <MenuItem value="personal">Personal</MenuItem>
            <MenuItem value="education">Education</MenuItem>
            <MenuItem value="award">Award</MenuItem>
            <MenuItem value="other">Other</MenuItem>
          </Select>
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
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Title</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>Category</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {achievements.map((achievement) => (
            <TableRow key={achievement.id} hover>
              <TableCell>{renderCell(achievement, 'title')}</TableCell>
              <TableCell sx={{ maxWidth: 400 }}>
                {renderCell(achievement, 'description')}
              </TableCell>
              <TableCell>{renderCell(achievement, 'date')}</TableCell>
              <TableCell>{renderCell(achievement, 'category')}</TableCell>
              <TableCell align="right">
                {editingRowId === achievement.id ? (
                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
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
