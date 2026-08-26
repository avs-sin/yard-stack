// React Imports
import type { ReactNode } from 'react'

// Next Imports
import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { Noto_Sans } from 'next/font/google'

// Third-party Imports
import { NuqsAdapter } from 'nuqs/adapters/next/app'

// Component Imports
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
    default: `${themeConfig.templateName} - Shadcn UI eCommerce Admin Dashboard Template`,
    template: `%s | ${themeConfig.templateName}`
  },
  description:
    'Manage products, orders, customers, and analytics effortlessly with our Shadcn eCommerce Admin Dashboard Template built for modern stores.',
  keywords: ['shadcn ecommerce dashboard', 'shadcn ecommerce admin dashboard', 'shadcn ecommerce dashboard template'],
  metadataBase: new URL('https://shadcn-nextjs-commerceo-admin-template.vercel.app/'),
  openGraph: {
    title: `${themeConfig.templateName} - Shadcn UI eCommerce Admin Dashboard Template`,
    description:
      'Manage products, orders, customers, and analytics effortlessly with our Shadcn eCommerce Admin Dashboard Template built for modern stores.',
    url: 'https://shadcn-nextjs-commerceo-admin-template.vercel.app/',
    siteName: themeConfig.templateName,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${themeConfig.templateName} Dashboard` }],
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: `${themeConfig.templateName} - Shadcn UI eCommerce Admin Dashboard Template`,
    description:
      'Manage products, orders, customers, and analytics effortlessly with our Shadcn eCommerce Admin Dashboard Template built for modern stores.',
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
          <TooltipProvider>
            <SettingsProvider settingsCookie={settingsData}>
              <NuqsAdapter>{children}</NuqsAdapter>
            </SettingsProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

export default RootLayout
