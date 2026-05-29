import prisma from '../database'

export const notificationRepository = {
  async create(data: { message: string; type: string }) {
    return prisma.notification.create({ data })
  },

  async findAll() {
    return prisma.notification.findMany({
      orderBy: { createdAt: 'desc' },
    })
  },

  async countUnread() {
    return prisma.notification.count({ where: { isRead: false } })
  },

  async markAsRead(id: string) {
    return prisma.notification.update({
      where: { id },
      data: { isRead: true },
    })
  },

  async markAllAsRead() {
    return prisma.notification.updateMany({
      where: { isRead: false },
      data: { isRead: true },
    })
  },

  async findById(id: string) {
    return prisma.notification.findUnique({ where: { id } })
  },
}
