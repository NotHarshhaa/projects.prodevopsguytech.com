import { ReactNode } from 'react';
import Image from '@/components/Image';
import Bleed from 'pliny/ui/Bleed';
import { CoreContent } from 'pliny/utils/contentlayer';
import type { Blog } from 'contentlayer/generated';
import Comments from '@/components/Comments';
import Link from '@/components/Link';
import SectionContainer from '@/components/SectionContainer';
import siteMetadata from '@/data/siteMetadata';
import ScrollTopAndComment from '@/components/ScrollTopAndComment';
import { Calendar, Clock, ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/components/ui/button';
import { Badge } from '@/components/components/ui/badge';
import { formatDate } from 'pliny/utils/formatDate';

interface LayoutProps {
  content: CoreContent<Blog>;
  children: ReactNode;
  next?: { path: string; title: string };
  prev?: { path: string; title: string };
}

export default function PostBanner({ content, next, prev, children }: LayoutProps) {
  const { slug, title, images, date, readingTime } = content;
  const displayImage =
    images && images.length > 0 ? images[0] : 'https://picsum.photos/seed/picsum/1200/600';

  return (
    <SectionContainer>
      <ScrollTopAndComment />
      <article className="mx-auto w-full max-w-4xl xl:max-w-6xl 2xl:max-w-7xl py-4 sm:py-6">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center justify-between pb-6 border-t border-ash pt-8 text-xs text-smoke">
          <nav className="flex items-center gap-1.5">
            <Link href="/" className="hover:text-off-black">Home</Link>
            <ChevronRight size={13} className="opacity-50" />
            <Link href="/blog" className="hover:text-off-black">Guides</Link>
            <ChevronRight size={13} className="opacity-50" />
            <span className="text-off-black font-medium line-clamp-1 max-w-[200px]">{title}</span>
          </nav>
          <Button asChild variant="ghost" size="sm" className="h-8 px-2.5 rounded-pill text-xs uppercase tracking-tight">
            <Link href="/blog" className="flex items-center gap-1.5">
              <ArrowLeft size={13} />
              <span>All Guides</span>
            </Link>
          </Button>
        </div>

        {/* Banner Hero */}
        <div className="py-6 space-y-4">
          <div className="w-full overflow-hidden rounded-3xl border border-ash">
            <div className="relative aspect-[2/1] w-full">
              <Image src={displayImage} alt={title} fill className="object-cover" />
            </div>
          </div>

          <div className="pt-4 space-y-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal tracking-tight text-off-black">
              {title}
            </h1>

            <div className="flex items-center gap-4 text-xs text-smoke">
              <div className="flex items-center gap-1.5">
                <Calendar size={14} className="text-lake-blue" />
                <time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>
              </div>
              {readingTime && (
                <div className="flex items-center gap-1.5">
                  <span className="text-ash">•</span>
                  <Clock size={14} className="text-gold" />
                  <span>{readingTime.text}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Prose Content */}
        <div className="py-8 prose prose-sm dark:prose-invert max-w-none prose-headings:font-serif prose-headings:font-normal prose-headings:text-off-black prose-p:text-graphite prose-p:text-sm prose-a:text-lake-blue prose-a:no-underline prose-a:underline-offset-4 hover:prose-a:underline prose-pre:bg-periwinkle-mist/30 prose-pre:border prose-pre:border-ash prose-pre:rounded-3xl prose-img:rounded-3xl">
          {children}
        </div>

        {/* Comments */}
        {siteMetadata.comments && (
          <div className="pt-6 pb-6 text-center text-smoke border-t border-ash" id="comment">
            <Comments slug={slug} />
          </div>
        )}

        {/* Next / Previous Navigation */}
        {(next || prev) && (
          <footer className="mt-8 pt-6 border-t border-ash grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prev && prev.path ? (
              <Link
                href={`/${prev.path}`}
                className="p-4 rounded-3xl border border-ash bg-parchment hover:bg-periwinkle-mist/30 transition-all"
              >
                <div className="text-xs font-medium uppercase tracking-wider text-smoke flex items-center gap-1 mb-1">
                  <ChevronLeft size={13} />
                  <span>Previous Guide</span>
                </div>
                <span className="text-sm font-medium text-off-black line-clamp-2">{prev.title}</span>
              </Link>
            ) : <div />}

            {next && next.path ? (
              <Link
                href={`/${next.path}`}
                className="p-4 rounded-3xl border border-ash bg-parchment hover:bg-periwinkle-mist/30 transition-all text-right"
              >
                <div className="text-xs font-medium uppercase tracking-wider text-smoke flex items-center justify-end gap-1 mb-1">
                  <span>Next Guide</span>
                  <ChevronRight size={13} />
                </div>
                <span className="text-sm font-medium text-off-black line-clamp-2">{next.title}</span>
              </Link>
            ) : <div />}
          </footer>
        )}
      </article>
    </SectionContainer>
  );
}