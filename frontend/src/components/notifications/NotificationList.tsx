import React from 'react'
import { formatDate, formatRelativeTime } from '../../utils'
import { StatusBadge } from '../common'
import type { Notification } from '../../types'

interface NotificationListProps {
  notifications: Notification[]
  onMarkRead: (id: string) => void
  onMarkAllRead: () => void
  loading: boolean
}

const NotificationList: React.FC<NotificationListProps> = ({
  notifications,
  onMarkRead,
  onMarkAllRead,
  loading,
}) => {
  const unreadCount = notifications.filter((n) => !n.isRead).length

  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="card animate-pulse">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-gray-200 rounded-lg" />
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (notifications.length === 0) {
    return (
      <div className="card flex flex-col items-center gap-4 py-16">
        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </div>
        <div className="text-center">
          <p className="font-600 text-text-dark">No notifications yet</p>
          <p className="text-sm text-text-secondary mt-1">
            Notifications will appear here after bulk uploads.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Header bar */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-text-secondary">
          {unreadCount > 0 ? (
            <span><strong className="text-text-dark">{unreadCount}</strong> unread</span>
          ) : (
            'All caught up!'
          )}
        </p>
        {unreadCount > 0 && (
          <button onClick={onMarkAllRead} className="btn-secondary text-sm py-1.5">
            Mark all as read
          </button>
        )}
      </div>

      {/* Notification cards */}
      <div className="space-y-2">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`card transition-all duration-200 ${
              !n.isRead ? 'border-primary-border bg-primary-light' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                {/* Type icon */}
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  n.type === 'success' ? 'bg-green-100' :
                  n.type === 'error' ? 'bg-red-100' : 'bg-blue-100'
                }`}>
                  {n.type === 'success' && (
                    <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                  {n.type === 'error' && (
                    <svg className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                  {n.type === 'info' && (
                    <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <StatusBadge status={n.type} />
                    {!n.isRead && (
                      <span className="w-2 h-2 bg-primary rounded-full" />
                    )}
                  </div>
                  <p className="text-sm text-text-dark mt-1 leading-relaxed">{n.message}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <p className="text-xs text-text-secondary">{formatDate(n.createdAt)}</p>
                    <span className="text-xs text-text-secondary">•</span>
                    <p className="text-xs text-text-secondary">{formatRelativeTime(n.createdAt)}</p>
                  </div>
                </div>
              </div>

              {!n.isRead && (
                <button
                  onClick={() => onMarkRead(n.id)}
                  className="btn-secondary text-xs py-1 px-3 flex-shrink-0"
                >
                  Mark read
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default NotificationList
