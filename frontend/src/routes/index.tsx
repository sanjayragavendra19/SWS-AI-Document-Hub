import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import { UploadPage, NotificationsPage } from '../pages'
import { ROUTES } from '../constants'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <UploadPage /> },
      { path: ROUTES.NOTIFICATIONS, element: <NotificationsPage /> },
    ],
  },
])

const AppRouter: React.FC = () => <RouterProvider router={router} />

export default AppRouter
