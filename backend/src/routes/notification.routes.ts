import { Router } from 'express'
import { notificationController } from '../controllers/notification.controller'

const router = Router()

// GET /api/notifications — list all notifications
router.get('/notifications', notificationController.getAll)

// PATCH /api/notifications/read-all — must be before /:id/read to avoid conflict
router.patch('/notifications/read-all', notificationController.markAllAsRead)

// PATCH /api/notifications/:id/read — mark single notification as read
router.patch('/notifications/:id/read', notificationController.markAsRead)

export default router
