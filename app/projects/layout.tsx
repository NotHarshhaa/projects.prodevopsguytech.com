import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Projects' })

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children
}
