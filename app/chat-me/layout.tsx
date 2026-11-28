import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'AI Assistant' })

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  return children
}
