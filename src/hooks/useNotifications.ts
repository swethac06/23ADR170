import { useEffect, useMemo, useState } from 'react'
import { fetchNotifications } from '@/services/notificationService'
import { NotificationItem } from '@/types/notification'
import { loadSessionCache, saveSessionCache } from '@/utils/storage'
import { useDebouncedValue } from './useDebouncedValue'

const PAGE_SIZE = 10

export function useNotifications() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [showPriorityOnly, setShowPriorityOnly] = useState(false)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const debouncedSearch = useDebouncedValue(searchQuery, 300)

  useEffect(() => {
    const cached = loadSessionCache<NotificationItem[]>('notifications_cache')
    if (cached) {
      setNotifications(cached)
      setLoading(false)
    }

    const controller = new AbortController()
    async function refreshNotifications() {
      try {
        setLoading(true)
        const data = await fetchNotifications(controller.signal)
        const sorted = data.slice().sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
        setNotifications(sorted)
        saveSessionCache('notifications_cache', sorted)
        setError('')
      } catch (fetchError) {
        if (fetchError instanceof Error) {
          setError(fetchError.message)
        } else {
          setError('Unable to load notifications.')
        }
      } finally {
        setLoading(false)
      }
    }

    refreshNotifications()
    const interval = window.setInterval(refreshNotifications, 30000)

    return () => {
      controller.abort()
      window.clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    setPage(1)
  }, [debouncedSearch, showPriorityOnly])

  const filteredNotifications = useMemo(() => {
    const normalizedSearch = debouncedSearch.trim().toLowerCase()

    return notifications.filter((item) => {
      const matchesSearch = normalizedSearch
        ? item.title.toLowerCase().includes(normalizedSearch) || item.message.toLowerCase().includes(normalizedSearch)
        : true
      const matchesPriority = showPriorityOnly ? Boolean(item.priority) : true
      return matchesSearch && matchesPriority
    })
  }, [notifications, debouncedSearch, showPriorityOnly])

  const pageCount = Math.max(1, Math.ceil(filteredNotifications.length / PAGE_SIZE))

  const currentPageNotifications = useMemo(() => {
    const startIndex = (page - 1) * PAGE_SIZE
    return filteredNotifications.slice(startIndex, startIndex + PAGE_SIZE)
  }, [filteredNotifications, page])

  return {
    notifications: currentPageNotifications,
    allNotifications: notifications,
    totalNotifications: filteredNotifications.length,
    searchQuery,
    setSearchQuery,
    showPriorityOnly,
    setShowPriorityOnly,
    page,
    setPage,
    pageCount,
    loading,
    error,
  }
}
