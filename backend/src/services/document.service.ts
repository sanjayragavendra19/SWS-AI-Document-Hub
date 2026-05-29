import path from 'path'
import fs from 'fs'
import { documentRepository } from '../repositories'
import { config } from '../config'

export const documentService = {
  /**
   * Persist uploaded file metadata to the database.
   * Called after Multer has saved the file to disk.
   */
  async saveDocument(file: Express.Multer.File) {
    return documentRepository.create({
      name: file.originalname,
      size: file.size,
      path: file.filename, // store only filename, not full path
      mimeType: file.mimetype,
      status: 'completed',
    })
  },

  async getAllDocuments() {
    return documentRepository.findAll()
  },

  async getDocumentById(id: string) {
    const doc = await documentRepository.findById(id)
    if (!doc) throw Object.assign(new Error('Document not found'), { statusCode: 404 })
    return doc
  },

  /**
   * Returns the absolute filesystem path for a stored document.
   */
  getFilePath(filename: string): string {
    const filePath = path.join(config.uploadDir, filename)
    if (!fs.existsSync(filePath)) {
      throw Object.assign(new Error('File not found on disk'), { statusCode: 404 })
    }
    return filePath
  },
}
