import React, { useState, useCallback } from 'react'
import { UploadZone, FileProgressItem, BulkUploadBanner } from '../components/upload'
import { DocumentTable } from '../components/documents'
import { uploadDocuments } from '../services'
import { generateId } from '../utils'
import { BULK_NOTIFICATION_THRESHOLD } from '../constants'
import type { UploadFile } from '../types'

const UploadPage: React.FC = () => {
  const [uploadFiles, setUploadFiles] = useState<UploadFile[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [uploadComplete, setUploadComplete] = useState(false)
  const [showBulkBanner, setShowBulkBanner] = useState(false)
  const [tableKey, setTableKey] = useState(0)

  const handleFilesSelected = useCallback((files: File[]) => {
    const newFiles: UploadFile[] = files.map((file) => ({
      id: generateId(),
      file,
      status: 'pending',
      progress: 0,
    }))
    setUploadFiles((prev) => [...prev, ...newFiles])
    setUploadComplete(false)
  }, [])

  const handleRemove = useCallback((id: string) => {
    setUploadFiles((prev) => prev.filter((f) => f.id !== id))
  }, [])

  const handleClearAll = () => {
    setUploadFiles([])
    setShowBulkBanner(false)
    setUploadComplete(false)
  }

  const handleUpload = async () => {
    const pendingFiles = uploadFiles.filter((f) => f.status === 'pending')
    if (pendingFiles.length === 0) return

    setIsUploading(true)
    setUploadComplete(false)

    if (pendingFiles.length > BULK_NOTIFICATION_THRESHOLD) {
      setShowBulkBanner(true)
    }

    setUploadFiles((prev) =>
      prev.map((f) =>
        f.status === 'pending' ? { ...f, status: 'uploading', progress: 0 } : f
      )
    )

    try {
      await uploadDocuments(
        pendingFiles.map((f) => f.file),
        (progress) => {
          setUploadFiles((prev) =>
            prev.map((f) =>
              f.status === 'uploading' ? { ...f, progress } : f
            )
          )
        }
      )

      setUploadFiles((prev) =>
        prev.map((f) =>
          f.status === 'uploading' ? { ...f, status: 'completed', progress: 100 } : f
        )
      )

      setUploadComplete(true)
      setShowBulkBanner(false)
      setTableKey((k) => k + 1)
    } catch (err: unknown) {
      const errorMsg =
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ||
        'Upload failed. Please try again.'
      setUploadFiles((prev) =>
        prev.map((f) =>
          f.status === 'uploading'
            ? { ...f, status: 'failed', progress: 0, error: errorMsg }
            : f
        )
      )
      setShowBulkBanner(false)
    } finally {
      setIsUploading(false)
    }
  }

  const pendingCount = uploadFiles.filter((f) => f.status === 'pending').length
  const hasFiles = uploadFiles.length > 0

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-700 text-text-dark">Upload Documents</h1>
        <p className="text-text-secondary mt-1">Upload single or multiple PDF files up to 20MB each.</p>
      </div>

      <div className="card space-y-5">
        <UploadZone onFilesSelected={handleFilesSelected} disabled={isUploading} />

        {showBulkBanner && (
          <BulkUploadBanner
            fileCount={uploadFiles.filter((f) => f.status === 'uploading').length}
            isComplete={uploadComplete}
          />
        )}

        {hasFiles && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-600 text-text-dark">
                Files ({uploadFiles.length})
              </h3>
              {!isUploading && (
                <button
                  onClick={handleClearAll}
                  className="text-xs text-text-secondary hover:text-red-500 transition-colors"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {uploadFiles.map((uf) => (
                <FileProgressItem
                  key={uf.id}
                  uploadFile={uf}
                  onRemove={handleRemove}
                />
              ))}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <p className="text-xs text-text-secondary">
                {pendingCount > 0
                  ? `${pendingCount} file${pendingCount !== 1 ? 's' : ''} ready to upload`
                  : uploadComplete
                  ? '✓ All files uploaded successfully'
                  : 'No pending files'}
              </p>
              <button
                onClick={handleUpload}
                disabled={isUploading || pendingCount === 0}
                className="btn-primary flex items-center gap-2"
              >
                {isUploading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round"
                        d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                    </svg>
                    Upload {pendingCount > 0 ? `${pendingCount} File${pendingCount !== 1 ? 's' : ''}` : ''}
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      <DocumentTable key={tableKey} />
    </div>
  )
}

export default UploadPage
