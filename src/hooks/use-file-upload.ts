'use client'

// React Imports
import { useState, useCallback, useRef } from 'react'

export interface FileMetadata {
  name: string
  size: number
  type: string
  url: string
}

export interface FileWithPreview {
  id: string
  file: File | FileMetadata
  preview?: string
}

interface UseFileUploadOptions {
  maxFiles?: number
  maxSize?: number
  accept?: string
  multiple?: boolean
  initialFiles?: FileMetadata[]
  onFilesChange?: (files: FileWithPreview[]) => void
  onFilesAdded?: (addedFiles: FileWithPreview[]) => void
}

export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`
}

export function useFileUpload(options: UseFileUploadOptions = {}) {
  const { maxFiles = 10, maxSize, accept, multiple = false, initialFiles = [], onFilesChange, onFilesAdded } = options

  // Refs
  const inputRef = useRef<HTMLInputElement>(null)

  // States
  const [isDragging, setIsDragging] = useState(false)
  const [errors, setErrors] = useState<string[]>([])

  const [files, setFiles] = useState<FileWithPreview[]>(() =>
    initialFiles.map(f => ({ id: crypto.randomUUID(), file: f, preview: f.url }))
  )

  const addFiles = useCallback(
    (incoming: File[]) => {
      const newErrors: string[] = []
      const added: FileWithPreview[] = []

      for (const file of incoming) {
        if (maxSize && file.size > maxSize) {
          newErrors.push(`"${file.name}" exceeds the ${formatBytes(maxSize)} size limit.`)
          continue
        }

        added.push({
          id: crypto.randomUUID(),
          file,
          preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined
        })
      }

      setFiles(prev => {
        const merged = multiple ? [...prev, ...added] : added.slice(0, 1)
        const limited = merged.slice(0, maxFiles)

        if (merged.length > maxFiles) newErrors.push(`Maximum ${maxFiles} file(s) allowed.`)
        onFilesChange?.(limited)

        return limited
      })

      if (added.length > 0) onFilesAdded?.(added)
      if (newErrors.length > 0) setErrors(newErrors)
    },
    [maxFiles, maxSize, multiple, onFilesChange, onFilesAdded]
  )

  const removeFile = useCallback(
    (id: string) => {
      setFiles(prev => {
        const next = prev.filter(f => f.id !== id)

        onFilesChange?.(next)

        return next
      })
    },
    [onFilesChange]
  )

  const clearFiles = useCallback(() => {
    setFiles([])
    onFilesChange?.([])
  }, [onFilesChange])

  const clearErrors = useCallback(() => setErrors([]), [])

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      addFiles(Array.from(e.dataTransfer.files))
    },
    [addFiles]
  )

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) addFiles(Array.from(e.target.files))
      e.target.value = ''
    },
    [addFiles]
  )

  const openFileDialog = useCallback(() => inputRef.current?.click(), [])

  const getInputProps = useCallback(
    () => ({
      ref: inputRef,
      type: 'file' as const,
      accept,
      multiple,
      onChange: handleFileChange,
      style: { display: 'none' }
    }),
    [accept, multiple, handleFileChange]
  )

  return [
    { files, isDragging, errors },
    {
      addFiles,
      removeFile,
      clearFiles,
      clearErrors,
      handleDragEnter,
      handleDragLeave,
      handleDragOver,
      handleDrop,
      handleFileChange,
      openFileDialog,
      getInputProps
    }
  ] as const
}
