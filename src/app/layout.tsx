import type { Metadata } from 'next'
import './globals.css'
import { Header, FloatingButtons } from '../components/Header'
import { Footer } from '../components/Footer'
import Cursor from '../components/animatons/Cursor'
import { MotionProvider } from '../components/animatons/MotionPrimitives'

export const metadata: Metadata = {
  title: 'UNKNWN DISCO — Cultural Archive & Independent Collective',
  description:
    'An independent creative collective, music zine, and exhibition space amplifying musicians, visual artists, writers, and performers.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans bg-un-bg text-white relative min-h-screen">
        <MotionProvider>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[60] bg-noise opacity-60"
          />
          <Cursor />
          <Header />
          <main className="relative z-10">{children}</main>
          <Footer />
          <FloatingButtons />
        </MotionProvider>
      </body>
    </html>
  )
}
