import './globals.css'

export const metadata = {
  title: 'Escape From Horiz0N',
  description: 'Survival horror aboard an abandoned space station. Escape the horiz0N. At least try.',
  openGraph: {
    title: 'Escape From Horiz0N',
    description: 'Survival horror aboard an abandoned space station.',
    images: ['/og-image.jpg'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <div className="fixed top-0 left-0 w-full h-1 bg-emergency z-[1000] animate-pulse opacity-50 pointer-events-none" />
      </body>
    </html>
  )
}