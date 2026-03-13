import type { Metadata } from 'next'
import './globals.css'
import { LiquidBackground } from '@/components/LiquidBackground'

export const metadata: Metadata = {
  title: 'Qutfa',
  description: 'AI-powered code snippet manager with Apple Liquid Glass UI',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="bg-[#050505] text-white antialiased selection:bg-white/20 min-h-screen">
        <LiquidBackground />
        {children}
      </body>
    </html>
  )
}
