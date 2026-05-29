import { Request } from 'express'
import { Server as SocketIOServer } from 'socket.io'

// Extend Express Request to carry Socket.IO server instance
export interface AppRequest extends Request {
  io?: SocketIOServer
}

export interface UploadedFileInfo {
  originalname: string
  filename: string
  size: number
  mimetype: string
  path: string
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export type DocumentStatus = 'pending' | 'uploading' | 'completed' | 'failed'

export type NotificationType = 'success' | 'error' | 'info'

export interface CreateNotificationDto {
  message: string
  type: NotificationType
}
