import React from 'react'
import NotificationCard from './NotificationCard'
import './NotificationList.css'

function NotificationList({ notifications }) {
  if (!notifications || notifications.length === 0) {
    return (
      <div className="empty-state">
        <h2>No notifications yet</h2>
        <p>We could not find any active alerts. Try again in a moment or check your API token.</p>
      </div>
    )
  }

  return (
    <div className="notification-list">
      {notifications.map((notification, index) => (
        <NotificationCard
          key={notification.id ?? `${notification.timestamp}-${index}`}
          notification={notification}
        />
      ))}
    </div>
  )
}

export default NotificationList
