import { notificationService } from '../../src/services/notification.service'
import { notificationRepository } from '../../src/repositories/notification.repository'

// Mock the repository layer
jest.mock('../../src/repositories/notification.repository')

const mockRepo = notificationRepository as jest.Mocked<typeof notificationRepository>

describe('notificationService', () => {
  beforeEach(() => jest.clearAllMocks())

  describe('createNotification', () => {
    it('should create a notification with correct data', async () => {
      const mockNotification = {
        id: 'test-id',
        message: '5 files uploaded successfully',
        type: 'success',
        isRead: false,
        createdAt: new Date(),
      }
      mockRepo.create.mockResolvedValue(mockNotification)

      const result = await notificationService.createNotification(
        '5 files uploaded successfully',
        'success'
      )

      expect(mockRepo.create).toHaveBeenCalledWith({
        message: '5 files uploaded successfully',
        type: 'success',
      })
      expect(result).toEqual(mockNotification)
    })
  })

  describe('markAsRead', () => {
    it('should throw 404 when notification not found', async () => {
      mockRepo.findById.mockResolvedValue(null)

      await expect(notificationService.markAsRead('nonexistent')).rejects.toMatchObject({
        message: 'Notification not found',
        statusCode: 404,
      })
    })

    it('should mark notification as read when found', async () => {
      const mockNotification = {
        id: 'test-id',
        message: 'Test',
        type: 'info',
        isRead: false,
        createdAt: new Date(),
      }
      mockRepo.findById.mockResolvedValue(mockNotification)
      mockRepo.markAsRead.mockResolvedValue({ ...mockNotification, isRead: true })

      const result = await notificationService.markAsRead('test-id')
      expect(result.isRead).toBe(true)
    })
  })

  describe('getUnreadCount', () => {
    it('should return the unread count', async () => {
      mockRepo.countUnread.mockResolvedValue(3)
      const count = await notificationService.getUnreadCount()
      expect(count).toBe(3)
    })
  })
})
