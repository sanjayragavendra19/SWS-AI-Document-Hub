import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { io, Socket } from 'socket.io-client'
import { SOCKET_URL } from '../constants'
import type { Notification } from '../types'

interface SocketContextValue {
  socket: Socket | null
  isConnected: boolean
  latestNotification: Notification | null
  unreadCount: number
  setUnreadCount: React.Dispatch<React.SetStateAction<number>>
}

const SocketContext = createContext<SocketContextValue>({
  socket: null,
  isConnected: false,
  latestNotification: null,
  unreadCount: 0,
  setUnreadCount: () => {},
})

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const socketRef = useRef<Socket | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [latestNotification, setLatestNotification] = useState<Notification | null>(null)
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    const socket = io(SOCKET_URL, {
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    })

    socketRef.current = socket

    socket.on('connect', () => {
      setIsConnected(true)
      // Request current unread count on connect
      socket.emit('notification:get-unread')
    })

    socket.on('disconnect', () => setIsConnected(false))

    // New notification pushed from backend after bulk upload
    socket.on('notification:new', (notification: Notification) => {
      setLatestNotification(notification)
    })

    // Backend sends updated unread count
    socket.on('notification:unread-count', (count: number) => {
      setUnreadCount(count)
    })

    return () => {
      socket.disconnect()
    }
  }, [])

  return (
    <SocketContext.Provider
      value={{
        socket: socketRef.current,
        isConnected,
        latestNotification,
        unreadCount,
        setUnreadCount,
      }}
    >
      {children}
    </SocketContext.Provider>
  )
}

export const useSocket = () => useContext(SocketContext)
