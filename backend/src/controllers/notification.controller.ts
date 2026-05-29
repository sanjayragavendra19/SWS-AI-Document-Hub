import { Request, Response, NextFunction } from 'express'
import { notificationService } from '../services/notification.service'

export const notificationController = {
  /**
   * GET /api/notifications
   * Returns all notifications ordered by creation date descending.
   */
  async getAll(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const notifications = await notificationService.getAllNotifications()
      const unreadCount = await notificationService.getUnreadCount()
      res.json({ success: true, data: notifications, unreadCount })
    } catch (err) {
      next(err)
    }
  },

  /**
   * PATCH /api/notifications/:id/read
   * Marks a single notification as read.
   */
  async markAsRead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params
      const notification = await notificationService.markAsRead(id)
      res.json({ success: true, data: notification })
    } catch (err) {
      next(err)
    }
  },

  /**
   * PATCH /api/notifications/read-all
   * Marks all notifications as read.
   */
  async markAllAsRead(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await notificationService.markAllAsRead()
      res.json({ success: true, message: 'All notifications marked as read' })
    } catch (err) {
      next(err)
    }
  },
}
