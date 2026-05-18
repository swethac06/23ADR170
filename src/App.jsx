import { useCallback, useEffect, useState } from 'react'
import { fetchNotifications } from './services/notificationService'
import { sortNotificationsByPriority } from './utils/priorityUtils'
import Loader from './components/Loader'
import NotificationList from './components/NotificationList'
import './App.css'

function App() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [lastUpdated, setLastUpdated] = useState(null)

  const loadNotifications = useCallback(async () => {
    console.log('[App] Refreshing notifications...')
    setLoading(true)
    setError('')

    try {
      const payload = await fetchNotifications()

      // Normalize the API response. The endpoint may return an array or a wrapped object.
      const sourceNotifications = Array.isArray(payload)
        ? payload
        : Array.isArray(payload.notifications)
        ? payload.notifications
        : []

      const sorted = sortNotificationsByPriority(sourceNotifications)
      setNotifications(sorted)
      setLastUpdated(new Date())
      console.log('[App] Sorted top notifications:', sorted)
    } catch (fetchError) {
      console.error('[App] Load failed:', fetchError)
      setError(fetchError.message || 'Unable to load notifications.')
      setNotifications([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadNotifications()
    const intervalId = setInterval(loadNotifications, 30000)
    return () => clearInterval(intervalId)
  }, [loadNotifications])

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Stage 1 Priority Inbox</p>
          <h1>Notification Dashboard</h1>
          <p className="subtitle">
            Top 10 alerts ranked by type weight and recency, refreshed every 30 seconds.
          </p>
        </div>

        <div className="status-panel">
          <div className={`status-pill ${error ? 'status-error' : loading ? 'status-loading' : 'status-ready'}`}>
            {error ? 'Error' : loading ? 'Loading' : 'Live'}
          </div>
          <div className="refresh-info">
            {lastUpdated ? `Updated at ${lastUpdated.toLocaleTimeString()}` : 'Waiting for first load'}
          </div>
        </div>
      </header>

      <section className="summary-grid">
        <div className="summary-card">
          <span className="summary-label">Notifications</span>
          <strong>{notifications.length}</strong>
        </div>
        <div className="summary-card">
          <span className="summary-label">Refresh cadence</span>
          <strong>30 seconds</strong>
        </div>
        <div className="summary-card">
          <span className="summary-label">Priority logic</span>
          <strong>Placement {'>'} Result {'>'} Event</strong>
        </div>
      </section>

      <main className="main-panel">
        {loading ? (
          <Loader />
        ) : error ? (
          <div className="error-state">
            <h2>Unable to retrieve notifications</h2>
            <p>{error}</p>
          </div>
        ) : (
          <NotificationList notifications={notifications} />
        )}
      </main>
    </div>
  )
}

export default App
