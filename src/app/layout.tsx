import { ReduxProvider } from './ReduxProvider'

export const metadata = {
  title: 'Next.js Chat with Redux',
  description: 'AI Chat Application',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  )
}