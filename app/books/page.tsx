import { genPageMetadata } from 'app/seo'
import ProjectTabs from '@/components/ProjectTabs'
import { Badge } from '@/components/components/ui/badge'
import { BookOpen } from 'lucide-react'

export const metadata = genPageMetadata({ title: 'Projects & Resources' })

export default function ProjectsAndResourcesPage() {
  return (
    <div className="space-y-8 py-4 sm:py-6">
      <div className="border-t border-ash pt-8 pb-6 space-y-3">
        <Badge variant="accent" className="rounded-pill px-4 py-1 text-xs uppercase tracking-tight inline-flex items-center gap-1.5">
          <BookOpen size={12} />
          Curated Repository
        </Badge>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal tracking-tight text-off-black">
          Projects &amp; <span className="text-lake-blue">Resources</span>
        </h1>
        <p className="text-sm text-graphite leading-relaxed max-w-2xl">
          Explore our curated repository of DevOps workshops, infrastructure automation templates, and hands-on guides. All these projects are live and open-sourced for you to explore and build upon.
        </p>
      </div>
      <ProjectTabs />
    </div>
  )
}
