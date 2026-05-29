import http from 'http'
import { Server as SocketIOServer } from 'socket.io'
import { createApp } from './app'
import { config } from './config'
import { setupSockets } from './sockets'
import prisma from './database'

async function bootstrap() {
  // Verify DB connection
  await prisma.$connect()
  console.log('[DB] Connected to SQLite via Prisma')

  const io = new SocketIOServer({
    cors: {
      origin: config.corsOrigin,
      methods: ['GET', 'POST'],
    },
  })

  const app = createApp(io)
  const httpServer = http.createServer(app)

  // Attach Socket.IO to the HTTP server
  io.attach(httpServer)

  // Register socket event handlers
  setupSockets(io)

  httpServer.listen(config.port, () => {
    console.log(`[Server] Running on http://localhost:${config.port}`)
    console.log(`[Server] Environment: ${config.nodeEnv}`)
    console.log(`[Socket] Socket.IO ready`)
  })

  // Graceful shutdown
  const shutdown = async () => {
    console.log('[Server] Shutting down...')
    await prisma.$disconnect()
    httpServer.close(() => process.exit(0))
  }

  process.on('SIGTERM', shutdown)
  process.on('SIGINT', shutdown)
}

bootstrap().catch((err) => {
  console.error('[Server] Fatal error:', err)
  process.exit(1)
})
