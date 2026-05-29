import { Server as SocketIOServer, Socket } from 'socket.io'

export const setupSockets = (io: SocketIOServer): void => {
  io.on('connection', (socket: Socket) => {
    console.log(`[Socket] Client connected: ${socket.id}`)

    // Client can request current unread count on connect
    socket.on('notification:get-unread', async () => {
      const { notificationService } = await import('../services/notification.service')
      const count = await notificationService.getUnreadCount()
      socket.emit('notification:unread-count', count)
    })

    socket.on('disconnect', (reason) => {
      console.log(`[Socket] Client disconnected: ${socket.id} — ${reason}`)
    })
  })
}
