// React Imports
import type { ReactNode } from 'react'

// Next Imports
import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { Noto_Sans } from 'next/font/google'

// Third-party Imports
import { NuqsAdapter } from 'nuqs/adapters/next/app'

// Component Imports
import { ConvexClientProvider } from '@/app/convex-client-provider'
import { ThemeProvider } from '@/components/theme-provider'
import { TooltipProvider } from '@/components/ui/tooltip'

// Context Imports
import { SettingsProvider } from '@/contexts/settings-context'
import type { Settings } from '@/contexts/settings-context'

// Config Imports
import themeConfig from '@/configs/theme-config'

// Util Imports
import { cn } from '@/lib/utils'
import { allFonts, fontGeist } from '@/utils/fonts'

// Style Imports
import './globals.css'

const notoSansHeading = Noto_Sans({ subsets: ['latin'], variable: '--font-heading' })

export const metadata: Metadata = {
  title: {
    default: `${themeConfig.templateName} — Next Wave Beverage`,
    template: `%s | ${themeConfig.templateName}`
  },
  description:
    'Ghost Energy catalog, purchase orders, and Tuscan Cove restaurant restocks across the Next Wave Beverage, Tuscan Cove, and Ghost Energy portals.',
  keywords: ['Ghost Energy', 'Next Wave Beverage', 'Tuscan Cove', 'energy drinks', 'purchase orders'],
  metadataBase: new URL('https://yard-stack-lyonx.vercel.app'),
  openGraph: {
    title: `${themeConfig.templateName} — Next Wave Beverage`,
    description:
      'Ghost Energy catalog, purchase orders, and Tuscan Cove restaurant restocks across the Next Wave Beverage, Tuscan Cove, and Ghost Energy portals.',
    url: 'https://yard-stack-lyonx.vercel.app',
    siteName: themeConfig.templateName,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${themeConfig.templateName} portals` }],
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: `${themeConfig.templateName} — Next Wave Beverage`,
    description:
      'Ghost Energy catalog, purchase orders, and Tuscan Cove restaurant restocks across the Next Wave Beverage, Tuscan Cove, and Ghost Energy portals.',
    images: ['/og-image.png']
  }
}

const RootLayout = async ({ children }: Readonly<{ children: ReactNode }>) => {
  const cookieStore = await cookies()
  const settingsCookie = cookieStore.get(themeConfig.settingsCookieName)

  let settingsData: Settings | undefined

  if (settingsCookie) {
    try {
      settingsData = JSON.parse(settingsCookie.value)
    } catch {}
  }

  const defaultTheme = settingsData?.mode ?? themeConfig.mode

  return (
    <html
      lang='en'
      className={cn(
        ...allFonts.map(f => f.variable),
        fontGeist.variable,
        notoSansHeading.variable,
        'flex min-h-full w-full antialiased',
        'font-sans'
      )}
      suppressHydrationWarning
    >
      <body className='flex min-h-full w-full flex-auto flex-col' suppressHydrationWarning>
        <ThemeProvider attribute='class' defaultTheme={defaultTheme} enableSystem disableTransitionOnChange>
          <ConvexClientProvider>
            <TooltipProvider>
              <SettingsProvider settingsCookie={settingsData}>
                <NuqsAdapter>{children}</NuqsAdapter>
              </SettingsProvider>
            </TooltipProvider>
          </ConvexClientProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

export default RootLayout
