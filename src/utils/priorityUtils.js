const TYPE_WEIGHTS = {
  placement: 3,
  result: 2,
  event: 1,
}

const MAX_RECENCY_MINUTES = 120

function getTypeWeight(type) {
  return TYPE_WEIGHTS[type?.toLowerCase()] ?? 0
}

function getRecencyScore(timestamp) {
  const createdAt = new Date(timestamp)
  if (Number.isNaN(createdAt.getTime())) {
    return 0
  }

  const ageMinutes = (Date.now() - createdAt.getTime()) / 60000
  const recencyValue = Math.max(0, Math.round(MAX_RECENCY_MINUTES - Math.min(ageMinutes, MAX_RECENCY_MINUTES)))

  return recencyValue
}

export function calculateNotificationPriority(notification) {
  const typeWeight = getTypeWeight(notification.type)
  const recencyScore = getRecencyScore(notification.timestamp)
  const publishedScore = Number(notification.priorityScore ?? 0)

  // Final score uses type weight first, then recency, then any published priority
  return typeWeight * 100 + recencyScore + publishedScore
}

export function sortNotificationsByPriority(notifications) {
  const normalized = Array.isArray(notifications) ? notifications : []

  return normalized
    .map((item) => ({
      ...item,
      calculatedPriority: calculateNotificationPriority(item),
    }))
    .sort((a, b) => {
      if (b.calculatedPriority !== a.calculatedPriority) {
        return b.calculatedPriority - a.calculatedPriority
      }
      return new Date(b.timestamp) - new Date(a.timestamp)
    })
    .slice(0, 10)
}
