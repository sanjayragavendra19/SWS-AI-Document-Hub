import request from 'supertest'
import path from 'path'
import fs from 'fs'
import { createApp } from '../../src/app'
import prisma from '../../src/database'

const app = createApp()

const testPdfPath = path.join(__dirname, 'test.pdf')
const testTxtPath = path.join(__dirname, 'test.txt')

beforeAll(async () => {
  // Minimal valid PDF bytes
  fs.writeFileSync(testPdfPath, Buffer.from('%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\n%%EOF'))
  fs.writeFileSync(testTxtPath, 'not a pdf')
  await prisma.$connect()
})

afterAll(async () => {
  if (fs.existsSync(testPdfPath)) fs.unlinkSync(testPdfPath)
  if (fs.existsSync(testTxtPath)) fs.unlinkSync(testTxtPath)
  await prisma.document.deleteMany({})
  await prisma.$disconnect()
})

describe('POST /api/upload', () => {
  it('should upload a single PDF file', async () => {
    const res = await request(app)
      .post('/api/upload')
      .attach('files', testPdfPath)

    expect(res.status).toBe(201)
    expect(res.body.success).toBe(true)
    expect(res.body.data).toHaveLength(1)
    expect(res.body.data[0].name).toBe('test.pdf')
  })

  it('should return 400 when no files are provided', async () => {
    const res = await request(app).post('/api/upload')
    expect(res.status).toBe(400)
    expect(res.body.success).toBe(false)
  })

  it('should reject non-PDF files with 400 or connection error', async () => {
    // Multer 1.x may reset the connection when fileFilter rejects —
    // we accept either a 400 response or a network-level rejection
    try {
      const res = await request(app)
        .post('/api/upload')
        .attach('files', testTxtPath)

      expect(res.status).toBe(400)
      expect(res.body.error).toMatch(/pdf/i)
    } catch (err: unknown) {
      // ECONNRESET is expected from Multer 1.x on fileFilter rejection
      const code = (err as NodeJS.ErrnoException).code
      expect(['ECONNRESET', 'ECONNABORTED', 'EPIPE']).toContain(code)
    }
  })
})

describe('GET /api/documents', () => {
  it('should return list of documents', async () => {
    const res = await request(app).get('/api/documents')
    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
    expect(Array.isArray(res.body.data)).toBe(true)
  })
})

describe('GET /api/documents/:id/download', () => {
  it('should return 404 for non-existent document', async () => {
    const res = await request(app).get('/api/documents/nonexistent-id/download')
    expect(res.status).toBe(404)
  })
})
