import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import NotificationList from '../../src/components/notifications/NotificationList'
import type { Notification } from '../../src/types'

const mockNotifications: Notification[] = [
  {
    id: '1',
    message: '5 files uploaded successfully',
    type: 'success',
    isRead: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    message: 'Upload failed for document.pdf',
    type: 'error',
    isRead: true,
    createdAt: new Date().toISOString(),
  },
]

describe('NotificationList', () => {
  it('renders notifications', () => {
    render(
      <NotificationList
        notifications={mockNotifications}
        onMarkRead={vi.fn()}
        onMarkAllRead={vi.fn()}
        loading={false}
      />
    )
    expect(screen.getByText('5 files uploaded successfully')).toBeInTheDocument()
    expect(screen.getByText('Upload failed for document.pdf')).toBeInTheDocument()
  })

  it('shows unread count', () => {
    render(
      <NotificationList
        notifications={mockNotifications}
        onMarkRead={vi.fn()}
        onMarkAllRead={vi.fn()}
        loading={false}
      />
    )
    expect(screen.getByText(/1/)).toBeInTheDocument()
    expect(screen.getByText(/unread/i)).toBeInTheDocument()
  })

  it('calls onMarkRead when mark read button clicked', () => {
    const onMarkRead = vi.fn()
    render(
      <NotificationList
        notifications={mockNotifications}
        onMarkRead={onMarkRead}
        onMarkAllRead={vi.fn()}
        loading={false}
      />
    )
    fireEvent.click(screen.getByText('Mark read'))
    expect(onMarkRead).toHaveBeenCalledWith('1')
  })

  it('calls onMarkAllRead when mark all read clicked', () => {
    const onMarkAllRead = vi.fn()
    render(
      <NotificationList
        notifications={mockNotifications}
        onMarkRead={vi.fn()}
        onMarkAllRead={onMarkAllRead}
        loading={false}
      />
    )
    fireEvent.click(screen.getByText(/mark all as read/i))
    expect(onMarkAllRead).toHaveBeenCalled()
  })

  it('shows empty state when no notifications', () => {
    render(
      <NotificationList
        notifications={[]}
        onMarkRead={vi.fn()}
        onMarkAllRead={vi.fn()}
        loading={false}
      />
    )
    expect(screen.getByText(/no notifications yet/i)).toBeInTheDocument()
  })

  it('shows loading skeletons when loading', () => {
    const { container } = render(
      <NotificationList
        notifications={[]}
        onMarkRead={vi.fn()}
        onMarkAllRead={vi.fn()}
        loading={true}
      />
    )
    expect(container.querySelectorAll('.animate-pulse').length).toBeGreaterThan(0)
  })
})
