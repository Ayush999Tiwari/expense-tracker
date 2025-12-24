import { format, subDays } from 'date-fns'

export function formatDate(date: string | Date): string {
  return format(new Date(date), 'MMM d, yyyy')
}

export function getCurrentMonthYear() {
  const now = new Date()
  return {
    month: format(now, 'MMMM'),
    year: format(now, 'yyyy')
  }
}

export function generateRecentDates(count: number) {
  const dates = []
  for (let i = 0; i < count; i++) {
    dates.push(format(subDays(new Date(), i), 'MMM d'))
  }
  return dates
}