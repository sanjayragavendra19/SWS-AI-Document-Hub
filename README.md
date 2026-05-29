# SWS AI Document Management Dashboard

A production-quality full-stack document management system with real-time notifications, bulk PDF upload, and a persistent notification center.

---

## Tech Stack

| Layer      | Technology                                      |
|------------|-------------------------------------------------|
| Frontend   | React 18, TypeScript, Vite, Tailwind CSS        |
| Routing    | React Router v6                                 |
| HTTP       | Axios                                           |
| Real-time  | Socket.IO Client + Server                       |
| Backend    | Node.js, Express, TypeScript                    |
| ORM        | Prisma                                          |
| Database   | SQLite                                          |
| File Upload| Multer                                          |
| Testing    | Vitest + React Testing Library, Jest + Supertest|

---

## Folder Structure

```
document-management-dashboard/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/        # Header, Spinner, StatusBadge
│   │   │   ├── upload/        # UploadZone, FileProgressItem, BulkUploadBanner
│   │   │   ├── documents/     # DocumentTable
│   │   │   └── notifications/ # NotificationList
│   │   ├── pages/             # UploadPage, NotificationsPage
│   │   ├── layouts/           # MainLayout
│   │   ├── contexts/          # SocketContext
│   │   ├── services/          # Axios API calls
│   │   ├── routes/            # React Router config
│   │   ├── types/             # TypeScript interfaces
│   │   ├── utils/             # formatFileSize, formatDate, etc.
│   │   └── constants/         # API URLs, thresholds
│   └── tests/
│       └── components/        # Vitest component tests
│
└── backend/
    ├── src/
    │   ├── config/            # Environment config
    │   ├── controllers/       # HTTP request handlers
    │   ├── services/          # Business logic
    │   ├── repositories/      # Prisma data access
    │   ├── routes/            # Express routers
    │   ├── middleware/        # Multer, error handler
    │   ├── sockets/           # Socket.IO event handlers
    │   ├── database/          # Prisma client singleton
    │   └── types/             # TypeScript types
    ├── prisma/
    │   ├── schema.prisma      # DB schema
    │   └── migrations/        # Auto-generated migrations
    ├── uploads/               # Stored PDF files
    └── tests/
        ├── unit/              # Service unit tests
        └── integration/       # API integration tests
```

---

## Installation

### Prerequisites
- Node.js >= 18
- npm >= 9

### 1. Clone the repository
```bash
git clone https://github.com/sanjayragavendra19/SWS-AI-Document-Hub.git
cd SWS-AI-Document-Hub
```

### 2. Install backend dependencies
```bash
cd backend
npm install
```

### 3. Install frontend dependencies
```bash
cd ../frontend
npm install
```

---

## Environment Variables

### Backend (`backend/.env`)
```env
NODE_ENV=development
PORT=3000
DATABASE_URL="file:./prisma/dev.db"
UPLOAD_DIR=uploads
MAX_FILE_SIZE_MB=20
CORS_ORIGIN=http://localhost:5173
```

### Frontend (`frontend/.env`)
```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_SOCKET_URL=http://localhost:3000
```

---

## Database Setup

```bash
cd backend

# Generate Prisma client
npm run prisma:generate

# Run migrations (creates dev.db)
npm run prisma:migrate

# Optional: open Prisma Studio
npm run prisma:studio
```

---

## Running the Application

### Backend
```bash
cd backend
npm run dev
# Server starts on http://localhost:3000
```

### Frontend
```bash
cd frontend
npm run dev
# App starts on http://localhost:5173
```

---

## Running Tests

### Backend tests
```bash
cd backend
npm test                    # all tests
npm run test:unit           # unit tests only
npm run test:integration    # integration tests only
```

### Frontend tests
```bash
cd frontend
npm test                    # run once
npm run test:watch          # watch mode
npm run test:coverage       # with coverage
```

---

## API Documentation

### Documents

| Method | Endpoint                        | Description              |
|--------|---------------------------------|--------------------------|
| POST   | `/api/upload`                   | Upload one or more PDFs  |
| GET    | `/api/documents`                | List all documents       |
| GET    | `/api/documents/:id/download`   | Download a document      |

**POST /api/upload**
- Content-Type: `multipart/form-data`
- Field name: `files`
- Accepts: PDF only, max 20MB per file, max 20 files

### Notifications

| Method | Endpoint                            | Description                  |
|--------|-------------------------------------|------------------------------|
| GET    | `/api/notifications`                | List all notifications       |
| PATCH  | `/api/notifications/:id/read`       | Mark one as read             |
| PATCH  | `/api/notifications/read-all`       | Mark all as read             |

---

## Socket.IO Events

| Event                      | Direction         | Payload                  | Description                          |
|----------------------------|-------------------|--------------------------|--------------------------------------|
| `notification:new`         | Server → Client   | `Notification` object    | Emitted after bulk upload completes  |
| `notification:unread-count`| Server → Client   | `number`                 | Current unread count                 |
| `notification:get-unread`  | Client → Server   | —                        | Request current unread count         |

### Smart Bulk Notification Logic
- **≤ 3 files**: Normal upload with individual progress bars. No notification created.
- **> 3 files**: Bulk banner shown immediately. After completion, a notification is persisted to DB and broadcast via Socket.IO to all connected clients.

---

## Features

### File Upload
- Drag & drop or file browser
- PDF only, max 20MB per file
- Individual per-file progress bars
- Statuses: Pending → Uploading → Completed / Failed
- Bulk upload banner for > 3 files

### Document Library
- Table with Name, Size, Upload Date, Status
- Download action per document

### Notification Center
- Persistent (stored in SQLite, not localStorage)
- Real-time via Socket.IO
- Bell icon with unread badge in header
- Dropdown preview + dedicated page
- Mark one as read / Mark all as read
- Survives page refresh and browser close

---

## Deployment

### Frontend — Vercel
```bash
cd frontend
npm run build
# Deploy dist/ folder to Vercel
# Set environment variable: VITE_API_BASE_URL=https://your-backend.railway.app/api
# Set environment variable: VITE_SOCKET_URL=https://your-backend.railway.app
```

### Backend — Railway
1. Connect GitHub repo to Railway
2. Set root directory to `backend/`
3. Set environment variables in Railway dashboard
4. Build command: `npm install && npm run prisma:generate && npm run prisma:migrate:prod && npm run build`
5. Start command: `npm start`

### Database
SQLite file is stored at `backend/prisma/dev.db`. For production, consider migrating to PostgreSQL by changing the Prisma provider.

---

## Git Commit Plan

| Commit | Time  | Message                                              |
|--------|-------|------------------------------------------------------|
| 1      | 0:15  | `init: project scaffold and folder structure`        |
| 2      | 0:15  | `feat: frontend vite+react+ts+tailwind setup`        |
| 3      | 0:15  | `feat: backend express+ts+prisma setup`              |
| 4      | 0:15  | `feat: prisma schema and database migration`         |
| 5      | 0:30  | `feat: upload zone component with drag and drop`     |
| 6      | 0:30  | `feat: file progress item component`                 |
| 7      | 0:45  | `feat: backend upload API with multer`               |
| 8      | 0:45  | `feat: document and notification repositories`       |
| 9      | 1:00  | `feat: individual per-file progress bars`            |
| 10     | 1:00  | `feat: bulk upload banner for >3 files`              |
| 11     | 1:15  | `feat: document library table with download`         |
| 12     | 1:30  | `feat: socket.io server and client setup`            |
| 13     | 1:45  | `feat: notification persistence and DB storage`      |
| 14     | 2:00  | `feat: notification dropdown in header`              |
| 15     | 2:15  | `feat: mark as read and mark all as read`            |
| 16     | 2:15  | `feat: notifications page with full list`            |
| 17     | 2:30  | `style: tailwind polish, livvic font, color system`  |
| 18     | 2:45  | `docs: complete README with API and deployment`      |
| 19     | 3:00  | `test: backend unit and integration tests`           |
| 20     | 3:00  | `test: frontend component tests`                     |
| 21     | 3:00  | `fix: final bug fixes and edge case handling`        |
