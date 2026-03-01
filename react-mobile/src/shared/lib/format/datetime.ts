export function formatUpdatedAt(
  value: string | number | Date,
  options: {
    timezone?: string
    style?: 'time' | 'dateTime'
  } = {},
): string {
  const formatter = new Intl.DateTimeFormat('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: options.timezone,
    ...(options.style === 'dateTime'
      ? {
          year: '2-digit',
          month: '2-digit',
          day: '2-digit',
        }
      : {}),
  })

  return formatter.format(new Date(value))
}

