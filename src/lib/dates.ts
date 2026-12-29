/** First and last month, as YYYY-MM. */
export interface MonthRange {
  start: string
  end: string
}

const monthYear = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' })

/** The first day of a YYYY-MM month, or of one `offset` months later. */
function monthStart(month: string, offset = 0): Date {
  const [year, index] = month.split('-').map(Number)
  return new Date(year, index - 1 + offset)
}

/** Formats a range as "Jan 2027 to May 2027", or "Jul 2026" for a single month. */
export function formatRange({ start, end }: MonthRange): string {
  const first = monthYear.format(monthStart(start))
  return start === end ? first : `${first} to ${monthYear.format(monthStart(end))}`
}

/** Whether a range is over, in progress or still to come. */
export function getStatus({ start, end }: MonthRange, now = new Date()) {
  if (now < monthStart(start)) return 'upcoming'
  return now < monthStart(end, 1) ? 'current' : 'past'
}
