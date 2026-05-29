import request from 'supertest'
import { createApp } from '../../src/app'
import prisma from '../../src/database'

const app = createApp()

let createdNotificationId: string

beforeAll(async () => {
  await prisma.$connect()
  // Seed a test notification
  const n = await prisma.notification.create({
    data: { message: 'Test notification', type: 'info' },
  })
  createdNotificationId = n.id
})

afterAll(async () => {
  await prisma.notification.deleteMany({})
  await prisma.$disconnect()
})

describe('GET /api/notifications', () => {
  it('should return all notifications with unreadCount', async () => {
    const res = await request(app).get('/api/notifications')
    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
    expect(Array.isArray(res.body.data)).toBe(true)
    expect(typeof res.body.unreadCount).toBe('number')
  })
})

describe('PATCH /api/notifications/:id/read', () => {
  it('should mark a notification as read', async () => {
    const res = await request(app).patch(
      `/api/notifications/${createdNotificationId}/read`
    )
    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
    expect(res.body.data.isRead).toBe(true)
  })

  it('should return 404 for non-existent notification', async () => {
    const res = await request(app).patch('/api/notifications/nonexistent/read')
    expect(res.status).toBe(404)
  })
})

describe('PATCH /api/notifications/read-all', () => {
  it('should mark all notifications as read', async () => {
    // Create an unread notification first
    await prisma.notification.create({
      data: { message: 'Another notification', type: 'success' },
    })

    const res = await request(app).patch('/api/notifications/read-all')
    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)

    // Verify all are read
    const count = await prisma.notification.count({ where: { isRead: false } })
    expect(count).toBe(0)
  })
})
