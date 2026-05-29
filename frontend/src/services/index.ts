import axios from 'axios'
import { API_BASE_URL } from '../constants'
import type { Document, Notification, ApiResponse } from '../types'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
})

// ── Document APIs ────────────────────────────────────────────────────────────

/**
 * Upload one or more PDF files with per-file progress tracking.
 * onProgress receives a value 0–100.
 */
export const uploadDocuments = (
  files: File[],
  onProgress: (progress: number) => void
) => {
  const formData = new FormData()
  files.forEach((file) => formData.append('files', file))

  return api.post<ApiResponse<Document[]>>('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (event) => {
      if (event.total) {
        const pct = Math.round((event.loaded * 100) / event.total)
        onProgress(pct)
      }
    },
  })
}

export const getDocuments = () => api.get<ApiResponse<Document[]>>('/documents')

export const downloadDocument = (id: string) =>
  api.get(`/documents/${id}/download`, { responseType: 'blob' })

// ── Notification APIs ────────────────────────────────────────────────────────

export const getNotifications = () =>
  api.get<ApiResponse<Notification[]>>('/notifications')

export const markNotificationAsRead = (id: string) =>
  api.patch<ApiResponse<Notification>>(`/notifications/${id}/read`)

export const markAllNotificationsAsRead = () =>
  api.patch<ApiResponse<void>>('/notifications/read-all')

export default api
