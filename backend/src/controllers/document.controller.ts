import { Request, Response, NextFunction } from 'express'
import { Server as SocketIOServer } from 'socket.io'
import { documentService } from '../services/document.service'
import { notificationService } from '../services/notification.service'

export const documentController = {
  /**
   * POST /api/upload
   * Accepts single or multiple PDF files via multipart/form-data.
   * Emits Socket.IO notification when bulk upload (>3 files) completes.
   */
  async upload(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const files = req.files as Express.Multer.File[]
      const io: SocketIOServer = (req as any).io

      if (!files || files.length === 0) {
        res.status(400).json({ success: false, error: 'No files uploaded' })
        return
      }

      // Save all files to DB concurrently
      const savedDocs = await Promise.all(
        files.map((file) => documentService.saveDocument(file))
      )

      // Smart bulk notification: only when more than 3 files
      if (files.length > 3) {
        const message = `${files.length} files uploaded successfully`
        const notification = await notificationService.createNotification(message, 'success')

        // Broadcast to all connected clients
        if (io) {
          io.emit('notification:new', notification)
          io.emit('notification:unread-count', await notificationService.getUnreadCount())
        }
      }

      res.status(201).json({
        success: true,
        data: savedDocs,
        message: `${files.length} file(s) uploaded successfully`,
      })
    } catch (err) {
      next(err)
    }
  },

  /**
   * GET /api/documents
   * Returns all documents ordered by upload date descending.
   */
  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const documents = await documentService.getAllDocuments()
      res.json({ success: true, data: documents })
    } catch (err) {
      next(err)
    }
  },

  /**
   * GET /api/documents/:id/download
   * Streams the file to the client as a download.
   */
  async download(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params
      const document = await documentService.getDocumentById(id)
      const filePath = documentService.getFilePath(document.path)

      res.download(filePath, document.name)
    } catch (err) {
      next(err)
    }
  },
}
