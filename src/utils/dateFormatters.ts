import dayjs from 'dayjs'

export const formatDate = (dateString: string): string => {
  return dayjs(dateString).format('MMM DD, YYYY')
}

export const formatDateForInput = (dateString: string): string => {
  return dayjs(dateString).format('YYYY-MM-DD')
}

export const isDateInRange = (
  dateString: string,
  dateFrom?: string,
  dateTo?: string
): boolean => {
  const date = dayjs(dateString)
  if (dateFrom && date.isBefore(dayjs(dateFrom), 'day')) {
    return false
  }
  if (dateTo && date.isAfter(dayjs(dateTo), 'day')) {
    return false
  }
  return true
}
