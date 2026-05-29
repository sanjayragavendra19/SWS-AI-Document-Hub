import express, { Application, Request, Response, NextFunction } from 'express'
import cors from 'cors'
import path from 'path'
import { Server as SocketIOServer } from 'socket.io'
import { config } from './config'
import { documentRoutes, notificationRoutes } from './routes'
import { errorHandler, notFound } from './middleware/errorHandler'

export const createApp = (io?: SocketIOServer): Application => {
  const app = express()

  // ── Middleware ──────────────────────────────────────────────────────────────
  app.use(cors({ origin: config.corsOrigin, credentials: true }))
  app.use(express.json())
  app.use(express.urlencoded({ extended: true }))

  // Serve uploaded files statically (for preview if needed)
  app.use('/uploads', express.static(config.uploadDir))

  // Attach Socket.IO instance to every request so controllers can emit events
  app.use((req: Request, _res: Response, next: NextFunction) => {
    ;(req as any).io = io
    next()
  })

  // ── Health check ────────────────────────────────────────────────────────────
  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() })
  })

  // ── API Routes ──────────────────────────────────────────────────────────────
  app.use('/api', documentRoutes)
  app.use('/api', notificationRoutes)

  // ── Error handling ──────────────────────────────────────────────────────────
  app.use(notFound)
  app.use(errorHandler)

  return app
}
