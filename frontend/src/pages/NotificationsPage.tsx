import React, { useEffect, useState, useCallback } from 'react'
import { NotificationList } from '../components/notifications'
import { getNotifications, markNotificationAsRead, markAllNotificationsAsRead } from '../services'
import { useSocket } from '../contexts/SocketContext'
import type { Notification } from '../types'

const NotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { latestNotification, setUnreadCount } = useSocket()

  const fetchNotifications = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await getNotifications()
      if (res.data.data) setNotifications(res.data.data)
      if (res.data.unreadCount !== undefined) setUnreadCount(res.data.unreadCount)
    } catch {
      setError('Failed to load notifications.')
    } finally {
      setLoading(false)
    }
  }, [setUnreadCount])

  useEffect(() => {
    fetchNotifications()
  }, [fetchNotifications])

  // Prepend new real-time notifications
  useEffect(() => {
    if (latestNotification) {
      setNotifications((prev) => {
        const exists = prev.some((n) => n.id === latestNotification.id)
        return exists ? prev : [latestNotification, ...prev]
      })
      setUnreadCount((c) => c + 1)
    }
  }, [latestNotification, setUnreadCount])

  const handleMarkRead = async (id: string) => {
    try {
      await markNotificationAsRead(id)
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      )
      setUnreadCount((c) => Math.max(0, c - 1))
    } catch {
      alert('Failed to mark notification as read.')
    }
  }

  const handleMarkAllRead = async () => {
    try {
      await markAllNotificationsAsRead()
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
      setUnreadCount(0)
    } catch {
      alert('Failed to mark all notifications as read.')
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-700 text-text-dark">Notification Center</h1>
          <p className="text-text-secondary mt-1">
            All notifications are persisted and survive page refreshes.
          </p>
        </div>
        <button
          onClick={fetchNotifications}
          className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-primary-light transition-colors"
          title="Refresh"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      {error ? (
        <div className="card flex flex-col items-center gap-3 py-10">
          <p className="text-red-500 text-sm">{error}</p>
          <button onClick={fetchNotifications} className="btn-secondary text-sm">
            Retry
          </button>
        </div>
      ) : (
        <NotificationList
          notifications={notifications}
          onMarkRead={handleMarkRead}
          onMarkAllRead={handleMarkAllRead}
          loading={loading}
        />
      )}
    </div>
  )
}

export default NotificationsPage
