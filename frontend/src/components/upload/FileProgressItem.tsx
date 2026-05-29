import React from 'react'
import { formatFileSize } from '../../utils'
import type { UploadFile } from '../../types'

interface FileProgressItemProps {
  uploadFile: UploadFile
  onRemove: (id: string) => void
}

const statusConfig = {
  pending:   { color: 'text-yellow-600', bar: 'bg-yellow-400', label: 'Pending' },
  uploading: { color: 'text-blue-600',   bar: 'bg-primary',    label: 'Uploading' },
  completed: { color: 'text-green-600',  bar: 'bg-green-500',  label: 'Completed' },
  failed:    { color: 'text-red-600',    bar: 'bg-red-500',    label: 'Failed' },
}

const FileProgressItem: React.FC<FileProgressItemProps> = ({ uploadFile, onRemove }) => {
  const { id, file, status, progress, error } = uploadFile
  const cfg = statusConfig[status]

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-card">
      <div className="flex items-start justify-between gap-3">
        {/* PDF icon + file info */}
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <div className="w-9 h-9 bg-red-50 border border-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-600 text-text-dark truncate">{file.name}</p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-text-secondary">{formatFileSize(file.size)}</span>
              <span className="text-xs text-text-secondary">•</span>
              <span className="text-xs text-text-secondary">PDF</span>
              <span className="text-xs text-text-secondary">•</span>
              <span className={`text-xs font-medium ${cfg.color}`}>{cfg.label}</span>
            </div>

            {/* Progress bar */}
            <div className="mt-2.5">
              <div className="flex items-center justify-between mb-1">
                <div className="flex-1 bg-gray-100 rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${cfg.bar}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className={`text-xs font-600 ml-2.5 w-9 text-right ${cfg.color}`}>
                  {progress}%
                </span>
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-500 mt-1">{error}</p>
            )}
          </div>
        </div>

        {/* Remove button — only when not uploading */}
        {status !== 'uploading' && (
          <button
            onClick={() => onRemove(id)}
            className="p-1 rounded-md text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors flex-shrink-0"
            aria-label="Remove file"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}

export default FileProgressItem
