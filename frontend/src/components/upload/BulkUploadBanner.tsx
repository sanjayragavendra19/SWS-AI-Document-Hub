import React from 'react'

interface BulkUploadBannerProps {
  fileCount: number
  isComplete: boolean
}

const BulkUploadBanner: React.FC<BulkUploadBannerProps> = ({ fileCount, isComplete }) => {
  if (isComplete) return null

  return (
    <div className="flex items-center gap-3 p-4 bg-blue-50 border border-primary-border rounded-xl">
      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
        <svg className="w-4 h-4 text-white animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round"
            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      </div>
      <div>
        <p className="text-sm font-600 text-primary">
          Upload in progress — processing {fileCount} files in background.
        </p>
        <p className="text-xs text-blue-500 mt-0.5">
          You'll receive a notification when all files are processed.
        </p>
      </div>
    </div>
  )
}

export default BulkUploadBanner
