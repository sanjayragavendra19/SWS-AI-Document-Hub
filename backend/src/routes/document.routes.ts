import { Router } from 'express'
import { documentController } from '../controllers/document.controller'
import { upload } from '../middleware/upload'

const router = Router()

// POST /api/upload — accepts up to 20 PDF files
router.post('/upload', upload.array('files', 20), documentController.upload)

// GET /api/documents — list all documents
router.get('/documents', documentController.getAll)

// GET /api/documents/:id/download — download a specific document
router.get('/documents/:id/download', documentController.download)

export default router
