export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000'

export const MAX_FILE_SIZE_MB = 20
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024
export const ALLOWED_MIME_TYPES = ['application/pdf']
export const BULK_NOTIFICATION_THRESHOLD = 3

export const ROUTES = {
  UPLOAD: '/',
  NOTIFICATIONS: '/notifications',
} as const
