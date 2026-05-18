import React from 'react'
import './NotificationCard.css'
import { formatDateTime } from '../utils/dateUtils'

function NotificationCard({ notification }) {
  const displayPriority = notification.priorityScore ?? notification.calculatedPriority ?? 'N/A'
  const typeLabel = notification.type || 'Unknown'
  const formattedTime = formatDateTime(notification.timestamp)

  return (
    <article className="notification-card">
      <div className="card-header">
        <span className={`type-badge type-${typeLabel.toLowerCase()}`}>{typeLabel}</span>
        <span className="priority-badge">Priority {displayPriority}</span>
      </div>

      <div className="card-body">
        <p className="notification-message">{notification.message || 'No message available.'}</p>
      </div>

      <div className="card-footer">
        <time dateTime={notification.timestamp} className="notification-time">
          {formattedTime}
        </time>
      </div>
    </article>
  )
}

export default NotificationCard
