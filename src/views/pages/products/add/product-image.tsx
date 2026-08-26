'use client'

// Third-party Imports
import { RiUploadLine, RiCloseLine, RiErrorWarningLine } from '@remixicon/react'

// Hook Imports
import { useFileUpload, formatBytes } from '@/hooks/use-file-upload'

// Component Imports
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const ProductImage = () => {
  const maxSizeMB = 2
  const maxSize = maxSizeMB * 1024 * 1024
  const maxFiles = 6

  const [
    { files, isDragging, errors },
    { handleDragEnter, handleDragLeave, handleDragOver, handleDrop, openFileDialog, removeFile, getInputProps }
  ] = useFileUpload({
    maxSize,
    maxFiles,
    multiple: true,
    accept: 'image/*'
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Image</CardTitle>
      </CardHeader>
      <CardContent className='space-y-4'>
        <div
          role='button'
          tabIndex={0}
          onClick={openFileDialog}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          data-dragging={isDragging || undefined}
          className='border-input data-[dragging=true]:bg-accent/50 flex min-h-40 flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-6 text-center transition-colors'
        >
          <input {...getInputProps()} className='sr-only' aria-label='Upload product images' />
          <RiUploadLine className='text-muted-foreground size-8 stroke-1' />
          <div>
            <p className='font-medium'>Drag &amp; drop or click to upload</p>
            <p className='text-muted-foreground text-sm'>
              Max {maxFiles} images · Up to {maxSizeMB}MB each
            </p>
          </div>
        </div>

        {files.length > 0 && (
          <div className='grid grid-cols-3 gap-3'>
            {files.map(file => (
              <div key={file.id} className='bg-muted relative overflow-hidden rounded-md border'>
                <div className='aspect-square'>
                  <img src={file.preview} alt={file.file.name} className='size-full object-cover' />
                </div>
                <div className='border-t px-2 py-1.5'>
                  <p className='text-muted-foreground truncate text-xs'>{formatBytes(file.file.size as number)}</p>
                </div>
                <Button
                  type='button'
                  variant='secondary'
                  size='icon'
                  className='absolute top-1.5 right-1.5 size-6'
                  onClick={e => {
                    e.stopPropagation()
                    removeFile(file.id)
                  }}
                  aria-label={`Remove ${file.file.name}`}
                >
                  <RiCloseLine className='size-3' />
                </Button>
              </div>
            ))}
          </div>
        )}

        {errors.length > 0 && (
          <div className='text-destructive flex items-center gap-1 text-xs' role='alert'>
            <RiErrorWarningLine className='size-3 shrink-0' />
            <span>{errors[0]}</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default ProductImage
