import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSocket } from '../../contexts/SocketContext'
import { getNotifications, markAllNotificationsAsRead, markNotificationAsRead } from '../../services'
import { formatRelativeTime } from '../../utils'
import type { Notification } from '../../types'
import { ROUTES } from '../../constants'

const BellIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
)

const Header: React.FC = () => {
  const location = useLocation()
  const { unreadCount, setUnreadCount, latestNotification } = useSocket()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Refresh notifications when a new one arrives via socket
  useEffect(() => {
    if (latestNotification) {
      setNotifications((prev) => [latestNotification, ...prev])
      setUnreadCount((c) => c + 1)
    }
  }, [latestNotification, setUnreadCount])

  const fetchNotifications = async () => {
    setLoading(true)
    try {
      const res = await getNotifications()
      if (res.data.data) setNotifications(res.data.data)
      if (res.data.unreadCount !== undefined) setUnreadCount(res.data.unreadCount)
    } finally {
      setLoading(false)
    }
  }

  const handleBellClick = () => {
    if (!dropdownOpen) fetchNotifications()
    setDropdownOpen((o) => !o)
  }

  const handleMarkRead = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    await markNotificationAsRead(id)
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    )
    setUnreadCount((c) => Math.max(0, c - 1))
  }

  const handleMarkAllRead = async () => {
    await markAllNotificationsAsRead()
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
    setUnreadCount(0)
  }

  const typeColors: Record<string, string> = {
    success: 'bg-green-100 text-green-700',
    error: 'bg-red-100 text-red-700',
    info: 'bg-blue-100 text-blue-700',
  }

  const navLinks = [
    { to: ROUTES.UPLOAD, label: 'Upload' },
    { to: ROUTES.NOTIFICATIONS, label: 'Notifications' },
  ]

  return (
    <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to={ROUTES.UPLOAD} className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-lg font-700 text-text-dark tracking-tight">
              SWS AI <span className="text-primary">DocHub</span>
            </span>
          </Link>

          {/* Nav + Bell */}
          <div className="flex items-center gap-6">
            <nav className="hidden sm:flex items-center gap-1">
              {navLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === to
                      ? 'bg-primary-light text-primary'
                      : 'text-text-secondary hover:text-text-dark hover:bg-gray-50'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>

            {/* Notification Bell */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={handleBellClick}
                className="relative p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-primary-light transition-colors"
                aria-label="Notifications"
              >
                <BellIcon className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                    {unreadCount > 99 ? '99+' : unreadCount}
                  </span>
                )}
              </button>

              {/* Dropdown */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                    <span className="font-600 text-text-dark text-sm">Notifications</span>
                    {unreadCount > 0 && (
                      <button
                        onClick={handleMarkAllRead}
                        className="text-xs text-primary hover:underline font-medium"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="max-h-80 overflow-y-auto">
                    {loading ? (
                      <div className="flex items-center justify-center py-8">
                        <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      </div>
                    ) : notifications.length === 0 ? (
                      <div className="py-8 text-center text-text-secondary text-sm">
                        No notifications yet
                      </div>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`px-4 py-3 border-b border-gray-50 last:border-0 transition-colors ${
                            !n.isRead ? 'bg-primary-light' : 'hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span className={`badge ${typeColors[n.type] || typeColors.info}`}>
                                  {n.type}
                                </span>
                                {!n.isRead && (
                                  <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                                )}
                              </div>
                              <p className="text-sm text-text-dark leading-snug">{n.message}</p>
                              <p className="text-xs text-text-secondary mt-1">
                                {formatRelativeTime(n.createdAt)}
                              </p>
                            </div>
                            {!n.isRead && (
                              <button
                                onClick={(e) => handleMarkRead(n.id, e)}
                                className="text-xs text-primary hover:underline flex-shrink-0 mt-0.5"
                              >
                                Read
                              </button>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="px-4 py-2.5 border-t border-gray-100 bg-gray-50">
                    <Link
                      to={ROUTES.NOTIFICATIONS}
                      onClick={() => setDropdownOpen(false)}
                      className="text-xs text-primary font-medium hover:underline"
                    >
                      View all notifications →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
