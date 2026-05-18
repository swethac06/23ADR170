export function formatDateTime(timestamp) {
  const date = new Date(timestamp)

  if (Number.isNaN(date.getTime())) {
    return 'Invalid timestamp'
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date)
}
