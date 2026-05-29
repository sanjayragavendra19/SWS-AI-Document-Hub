import { notificationRepository } from '../repositories'
import { NotificationType } from '../types'

export const notificationService = {
  async createNotification(message: string, type: NotificationType = 'info') {
    return notificationRepository.create({ message, type })
  },

  async getAllNotifications() {
    return notificationRepository.findAll()
  },

  async getUnreadCount() {
    return notificationRepository.countUnread()
  },

  async markAsRead(id: string) {
    const notification = await notificationRepository.findById(id)
    if (!notification) {
      throw Object.assign(new Error('Notification not found'), { statusCode: 404 })
    }
    return notificationRepository.markAsRead(id)
  },

  async markAllAsRead() {
    return notificationRepository.markAllAsRead()
  },
}
