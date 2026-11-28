import Link from '@/components/Link'
import { Button } from '@/components/components/ui/button'
import { ArrowLeft, Layers, BookOpen } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="relative flex min-h-[60vh] flex-col items-center justify-center text-center px-4 py-16 overflow-hidden">
      {/* Subtle ambient washes */}
      <div className="pointer-events-none absolute inset-0 -z-10 dark:hidden">
        <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-coral/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-sky-blue/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-lg space-y-6">
        <span className="inline-block rounded-pill border border-ash bg-parchment px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-lake-blue">
          Error 404
        </span>

        <h1 className="text-7xl font-serif font-normal tracking-tight text-off-black sm:text-8xl md:text-9xl">
          404
        </h1>

        <div className="space-y-2">
          <h2 className="text-2xl font-serif font-normal tracking-tight text-off-black sm:text-3xl">
            Page Not Found
          </h2>
          <p className="text-sm text-graphite leading-relaxed">
            Sorry, we couldn&apos;t find the page you were looking for. It might have been moved or removed.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Button asChild className="rounded-pill">
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft size={15} />
              <span>Back to Homepage</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="rounded-pill border-ash">
            <Link href="/projects" className="flex items-center gap-2">
              <Layers size={15} />
              <span>All Projects</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="rounded-pill border-ash">
            <Link href="/blog" className="flex items-center gap-2">
              <BookOpen size={15} />
              <span>DevOps Guides</span>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
