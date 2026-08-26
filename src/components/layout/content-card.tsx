// React Imports
import React from 'react'

// Component Imports
import { Card, CardContent } from '@/components/ui/card'

// Util Imports
import { cn } from '@/lib/utils'

function ContentCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <Card>
      <CardContent className={cn(className)}>{children}</CardContent>
    </Card>
  )
}

export default ContentCard
