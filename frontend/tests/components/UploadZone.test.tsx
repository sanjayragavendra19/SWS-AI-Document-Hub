import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import UploadZone from '../../src/components/upload/UploadZone'

describe('UploadZone', () => {
  it('renders upload instructions', () => {
    render(<UploadZone onFilesSelected={vi.fn()} />)
    expect(screen.getByText(/drag & drop pdf files here/i)).toBeInTheDocument()
    expect(screen.getByText(/browse files/i)).toBeInTheDocument()
  })

  it('shows PDF only constraint', () => {
    render(<UploadZone onFilesSelected={vi.fn()} />)
    expect(screen.getByText(/pdf only/i)).toBeInTheDocument()
    expect(screen.getByText(/20mb/i)).toBeInTheDocument()
  })

  it('calls onFilesSelected with valid PDF files', () => {
    const onFilesSelected = vi.fn()
    render(<UploadZone onFilesSelected={onFilesSelected} />)

    const input = document.querySelector('input[type="file"]') as HTMLInputElement
    const file = new File(['%PDF-1.4'], 'test.pdf', { type: 'application/pdf' })

    Object.defineProperty(input, 'files', { value: [file] })
    fireEvent.change(input)

    expect(onFilesSelected).toHaveBeenCalledWith([file])
  })

  it('shows error for non-PDF files', () => {
    render(<UploadZone onFilesSelected={vi.fn()} />)

    const input = document.querySelector('input[type="file"]') as HTMLInputElement
    const file = new File(['text'], 'test.txt', { type: 'text/plain' })

    Object.defineProperty(input, 'files', { value: [file] })
    fireEvent.change(input)

    expect(screen.getByText(/not a pdf/i)).toBeInTheDocument()
  })

  it('is disabled when disabled prop is true', () => {
    render(<UploadZone onFilesSelected={vi.fn()} disabled />)
    const input = document.querySelector('input[type="file"]') as HTMLInputElement
    expect(input).toBeDisabled()
  })
})
