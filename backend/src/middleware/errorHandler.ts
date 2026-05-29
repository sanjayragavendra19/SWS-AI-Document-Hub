import { Request, Response, NextFunction } from 'express'
import multer from 'multer'

export interface AppError extends Error {
  statusCode?: number
}

export const errorHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error('[Error]', err.message)

  // Multer-specific errors
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      res.status(400).json({ success: false, error: 'File too large. Maximum size is 20MB.' })
      return
    }
    if (err.code === 'LIMIT_FILE_COUNT') {
      res.status(400).json({ success: false, error: 'Too many files. Maximum is 20 files.' })
      return
    }
    res.status(400).json({ success: false, error: err.message })
    return
  }

  // PDF filter error
  if (err.message === 'Only PDF files are allowed') {
    res.status(400).json({ success: false, error: err.message })
    return
  }

  const statusCode = err.statusCode || 500
  res.status(statusCode).json({
    success: false,
    error: statusCode === 500 ? 'Internal server error' : err.message,
  })
}

export const notFound = (_req: Request, res: Response): void => {
  res.status(404).json({ success: false, error: 'Route not found' })
}
