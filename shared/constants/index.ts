// Shared constants used by both frontend and backend — implementation pending

export const SOCKET_EVENTS = {
  NOTIFICATION_NEW: 'notification:new',
  UPLOAD_PROGRESS: 'upload:progress',
  UPLOAD_COMPLETE: 'upload:complete',
  UPLOAD_FAILED: 'upload:failed',
} as const
