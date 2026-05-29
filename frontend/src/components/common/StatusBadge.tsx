import React from 'react'

interface StatusBadgeProps {
  status: string
}

const statusConfig: Record<string, { label: string; className: string }> = {
  pending:    { label: 'Pending',    className: 'bg-yellow-100 text-yellow-700' },
  uploading:  { label: 'Uploading',  className: 'bg-blue-100 text-blue-700' },
  completed:  { label: 'Completed',  className: 'bg-green-100 text-green-700' },
  failed:     { label: 'Failed',     className: 'bg-red-100 text-red-700' },
  success:    { label: 'Success',    className: 'bg-green-100 text-green-700' },
  error:      { label: 'Error',      className: 'bg-red-100 text-red-700' },
  info:       { label: 'Info',       className: 'bg-blue-100 text-blue-700' },
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const cfg = statusConfig[status] || { label: status, className: 'bg-gray-100 text-gray-700' }
  return (
    <span className={`badge ${cfg.className}`}>
      {cfg.label}
    </span>
  )
}

export default StatusBadge
