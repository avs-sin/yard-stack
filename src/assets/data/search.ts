// React Imports
import type { ElementType } from 'react'

export type SearchData = {
  title: string
  data: {
    icon: ElementType
    name: string
    href: string
    shortcut?: string
    openInNewTab?: boolean
    tags?: string[]
  }[]
}
