import React from 'react'
import { SocketProvider } from './contexts/SocketContext'
import AppRouter from './routes/index.tsx'

const App: React.FC = () => {
  return (
    <SocketProvider>
      <AppRouter />
    </SocketProvider>
  )
}

export default App
