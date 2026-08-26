'use client'

// React Imports
import { useState } from 'react'
import type { ReactElement } from 'react'

// Third-party Imports
import { RiComputerLine, RiMoonLine, RiSunLine } from '@remixicon/react'

// Component Imports
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

// Hook Imports
import { useSettings } from '@/hooks/use-settings'

// Type Imports
import type { Mode } from '@/contexts/settings-context'

// Props
type Props = {
  trigger?: ReactElement
  defaultOpen?: boolean
  align?: 'start' | 'center' | 'end'
}

// Vars
const themeItems: { value: Mode; label: string; icon: typeof RiSunLine }[] = [
  { value: 'light', label: 'Light', icon: RiSunLine },
  { value: 'dark', label: 'Dark', icon: RiMoonLine },
  { value: 'system', label: 'System', icon: RiComputerLine }
]

const ThemeDropdown = ({ trigger, defaultOpen, align = 'end' }: Props) => {
  // Hooks
  const { settings, updateSettings } = useSettings()

  // States
  const [open, setOpen] = useState(defaultOpen ?? false)

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        render={
          trigger ?? (
            <Button variant='outline' size='icon-sm'>
              <RiSunLine />
              <span className='sr-only'>Theme</span>
            </Button>
          )
        }
      />
      <DropdownMenuContent className='w-40' align={align}>
        <DropdownMenuRadioGroup
          value={settings.mode}
          onValueChange={value => {
            updateSettings({ mode: value as Mode })
            setOpen(false)
          }}
        >
          {themeItems.map(item => {
            const Icon = item.icon

            return (
              <DropdownMenuRadioItem key={item.value} value={item.value}>
                <Icon />
                {item.label}
              </DropdownMenuRadioItem>
            )
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default ThemeDropdown
