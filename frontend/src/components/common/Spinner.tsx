import React from 'react'

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' }

const Spinner: React.FC<SpinnerProps> = ({ size = 'md', className = '' }) => (
  <div
    className={`${sizes[size]} border-2 border-primary border-t-transparent rounded-full animate-spin ${className}`}
    role="status"
    aria-label="Loading"
  />
)

export default Spinner
