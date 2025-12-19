import {
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  type SelectProps,
} from '@mui/material'
import type { AchievementCategory } from '../../types/achievement'

interface CategorySelectProps extends Omit<SelectProps, 'value' | 'onChange' | 'label'> {
  value: AchievementCategory | '' | undefined
  onChange: (value: AchievementCategory | '') => void
  label?: string
  fullWidth?: boolean
  size?: 'small' | 'medium'
  error?: boolean
}

const categories: { value: AchievementCategory; label: string }[] = [
  { value: 'work', label: 'Work' },
  { value: 'personal', label: 'Personal' },
  { value: 'education', label: 'Education' },
  { value: 'award', label: 'Award' },
  { value: 'other', label: 'Other' },
]

export default function CategorySelect({
  value,
  onChange,
  label = 'Category',
  fullWidth = false,
  size = 'small',
  error = false,
  ...otherProps
}: CategorySelectProps) {
  const handleChange = (event: { target: { value: unknown } }) => {
    onChange(event.target.value as AchievementCategory | '')
  }

  if (label) {
    return (
      <FormControl fullWidth={fullWidth} size={size} error={error}>
        <InputLabel>{label}</InputLabel>
        <Select
          value={value || ''}
          onChange={handleChange}
          label={label}
          {...otherProps}
        >
          {categories.map((category) => (
            <MenuItem key={category.value} value={category.value}>
              {category.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    )
  }

  return (
    <Select
      value={value || ''}
      onChange={handleChange}
      size={size}
      fullWidth={fullWidth}
      error={error}
      {...otherProps}
    >
      {categories.map((category) => (
        <MenuItem key={category.value} value={category.value}>
          {category.label}
        </MenuItem>
      ))}
    </Select>
  )
}
