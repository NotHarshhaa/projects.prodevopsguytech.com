import { ReactNode } from 'react';
import { CoreContent } from 'pliny/utils/contentlayer';
import type { Blog, Authors } from 'contentlayer/generated';
import Link from '@/components/Link';
import Image from '@/components/Image';
import Tag from '@/components/Tag';
import Comments from '@/components/Comments';
import siteMetadata from '@/data/siteMetadata';
import ScrollTopAndComment from '@/components/ScrollTopAndComment';
import {
  Calendar,
  Clock,
  ChevronLeft,
  ChevronRight,
  Github,
  BookOpen,
  ArrowLeft,
} from 'lucide-react';
import { Badge } from '@/components/components/ui/badge';
import { Button } from '@/components/components/ui/button';

const postDateTemplate: Intl.DateTimeFormatOptions = {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
};

interface LayoutProps {
  content: CoreContent<Blog>;
  authorDetails: CoreContent<Authors>[];
  next?: { path: string; title: string };
  prev?: { path: string; title: string };
  children: ReactNode;
}

export default function PostLayout({ content, authorDetails, next, prev, children }: LayoutProps) {
  const { slug, date, title, tags, summary, readingTime, toc } = content;

  return (
    <>
      <ScrollTopAndComment />

      <article className="mx-auto w-full py-4 sm:py-6">
        {/* Navigation Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-t border-ash pt-8 text-xs text-smoke">
          <nav className="flex items-center gap-1.5 font-medium">
            <Link href="/" className="hover:text-off-black transition-colors">
              Home
            </Link>
            <ChevronRight size={13} className="opacity-50" />
            <Link href="/blog" className="hover:text-off-black transition-colors">
              DevOps Guides
            </Link>
            <ChevronRight size={13} className="opacity-50" />
            <span className="text-off-black font-medium line-clamp-1 max-w-[200px] sm:max-w-xs">
              {title}
            </span>
          </nav>

          <Button asChild variant="ghost" size="sm" className="h-8 px-2.5 rounded-pill text-xs uppercase tracking-tight hover:bg-periwinkle-mist/30">
            <Link href="/blog" className="flex items-center gap-1.5">
              <ArrowLeft size={13} />
              <span>All Guides</span>
            </Link>
          </Button>
        </div>

        {/* Article Hero Header */}
        <header className="relative pt-8 pb-8 sm:pb-10 border-b border-ash">
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden dark:hidden">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-coral/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-sky-blue/10 rounded-full blur-3xl" />
          </div>

          <div className="space-y-4 max-w-4xl xl:max-w-5xl">
            {/* Tag Pills */}
            {tags && tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {tags.slice(0, 4).map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="rounded-pill text-xs font-medium px-2.5 py-0.5 bg-periwinkle-mist/30 text-lake-blue border-ash"
                  >
                    #{tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* Main Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal tracking-tight text-off-black leading-[1.15]">
              {title}
            </h1>

            {/* Summary / Subheading */}
            {summary && (
              <p className="text-base text-graphite leading-relaxed">
                {summary}
              </p>
            )}

            {/* Meta Row: Date, Reading Time, Author */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-smoke">
              <div className="flex items-center gap-1.5">
                <Calendar size={14} className="text-lake-blue" />
                <time dateTime={date}>
                  {new Date(date).toLocaleDateString(siteMetadata.locale, postDateTemplate)}
                </time>
              </div>

              {readingTime && (
                <div className="flex items-center gap-1.5">
                  <span className="text-ash">•</span>
                  <Clock size={14} className="text-amber-600 dark:text-gold" />
                  <span>{readingTime.text}</span>
                </div>
              )}

              {authorDetails && authorDetails.length > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-ash">•</span>
                  <span className="font-medium text-off-black">By {authorDetails[0].name}</span>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content Layout Grid (Main Article + Sticky Sidebar) */}
        <div className="pt-8 pb-12 grid grid-cols-1 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Main Article Prose */}
          <div className="lg:col-span-8 xl:col-span-9 min-w-0">
            <div className="prose prose-sm sm:prose-base dark:prose-invert max-w-none prose-headings:font-serif prose-headings:font-normal prose-headings:tracking-tight prose-headings:text-off-black prose-p:text-graphite prose-li:text-graphite prose-strong:text-off-black prose-a:text-lake-blue prose-a:no-underline prose-a:underline-offset-4 hover:prose-a:underline prose-pre:bg-[#141418] prose-pre:border prose-pre:border-[#2d2d38] prose-pre:rounded-2xl prose-img:rounded-2xl">
              {children}
            </div>

            {/* Post Tags Footer */}
            {tags && tags.length > 0 && (
              <div className="mt-12 pt-6 border-t border-ash">
                <span className="text-xs font-medium uppercase tracking-wider text-smoke block mb-3">
                  Categorized Under
                </span>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Tag key={tag} text={tag} />
                  ))}
                </div>
              </div>
            )}

            {/* Comments */}
            {siteMetadata.comments && (
              <div className="mt-8 pt-6 pb-6 text-center text-smoke border-t border-ash" id="comment">
                <Comments slug={slug} />
              </div>
            )}

            {/* Next / Previous Navigation Cards */}
            {(next || prev) && (
              <div className="mt-8 pt-6 border-t border-ash grid grid-cols-1 sm:grid-cols-2 gap-4">
                {prev && prev.path ? (
                  <Link
                    href={`/${prev.path}`}
                    className="group flex flex-col justify-between p-4 rounded-3xl border border-ash bg-parchment hover:bg-periwinkle-mist/30 hover:border-lake-blue/30 transition-all"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-smoke group-hover:text-lake-blue mb-1">
                      <ChevronLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
                      <span>Previous Guide</span>
                    </div>
                    <span className="text-sm font-medium text-off-black line-clamp-2">
                      {prev.title}
                    </span>
                  </Link>
                ) : <div />}

                {next && next.path ? (
                  <Link
                    href={`/${next.path}`}
                    className="group flex flex-col justify-between p-4 rounded-3xl border border-ash bg-parchment hover:bg-periwinkle-mist/30 hover:border-lake-blue/30 transition-all text-right"
                  >
                    <div className="flex items-center justify-end gap-1.5 text-xs font-medium uppercase tracking-wider text-smoke group-hover:text-lake-blue mb-1">
                      <span>Next Guide</span>
                      <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </div>
                    <span className="text-sm font-medium text-off-black line-clamp-2">
                      {next.title}
                    </span>
                  </Link>
                ) : <div />}
              </div>
            )}
          </div>

          {/* Sticky Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 space-y-6">
            <div className="sticky top-24 space-y-6">
              {/* Author Card */}
              {authorDetails && authorDetails.length > 0 && (
                <div className="rounded-3xl border border-ash bg-parchment p-4 space-y-3">
                  <span className="text-[10px] font-medium uppercase tracking-wider text-smoke">
                    Written By
                  </span>

                  <div className="flex items-center gap-3">
                    {authorDetails[0].avatar && (
                      <Image
                        src={authorDetails[0].avatar}
                        width={42}
                        height={42}
                        alt={authorDetails[0].name}
                        className="rounded-full ring-2 ring-lake-blue/20 shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <h4 className="text-sm font-medium text-off-black truncate">
                        {authorDetails[0].name}
                      </h4>
                      {authorDetails[0].occupation && (
                        <p className="text-[11px] text-smoke truncate">
                          {authorDetails[0].occupation}
                        </p>
                      )}
                    </div>
                  </div>

                  {authorDetails[0].github && (
                    <Link
                      href={authorDetails[0].github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between w-full py-1.5 px-2.5 rounded-pill border border-ash bg-parchment hover:bg-periwinkle-mist/30 text-xs font-medium text-off-black transition-all"
                    >
                      <div className="flex items-center gap-2">
                        <Github size={13} />
                        <span>GitHub Profile</span>
                      </div>
                      <ChevronRight size={12} className="text-smoke" />
                    </Link>
                  )}
                </div>
              )}

              {/* Table of Contents (if available) */}
              {toc && Array.isArray(toc) && toc.length > 0 && (
                <div className="rounded-3xl border border-ash bg-parchment p-4 space-y-2">
                  <span className="text-[10px] font-medium uppercase tracking-wider text-smoke flex items-center gap-1.5">
                    <BookOpen size={12} className="text-lake-blue" />
                    Table of Contents
                  </span>
                  <nav className="space-y-1 max-h-[300px] overflow-y-auto text-xs pr-1">
                    {toc.map((heading: { url: string; value: string; depth: number }) => (
                      <a
                        key={heading.url}
                        href={heading.url}
                        className={`block py-1 hover:text-lake-blue transition-colors text-graphite line-clamp-1 ${
                          heading.depth === 3 ? 'pl-3 text-[11px]' : 'font-medium'
                        }`}
                      >
                        {heading.value}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {/* Quick Action Button */}
              <Button asChild variant="outline" className="w-full rounded-pill border-ash text-xs font-medium uppercase tracking-tight">
                <Link href="/blog" className="flex items-center justify-center gap-2">
                  <ArrowLeft size={13} />
                  <span>Back to All Guides</span>
                </Link>
              </Button>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
