export type DocumentStatus = 'pending' | 'uploading' | 'completed' | 'failed'
export type NotificationType = 'success' | 'error' | 'info'

export interface Document {
  id: string
  name: string
  size: number
  path: string
  mimeType: string
  status: DocumentStatus
  uploadedAt: string
}

export interface Notification {
  id: string
  message: string
  type: NotificationType
  isRead: boolean
  createdAt: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
  unreadCount?: number
}

// Per-file upload tracking state (client-side only)
export interface UploadFile {
  id: string           // local UUID for tracking
  file: File
  status: DocumentStatus
  progress: number
  error?: string
}
