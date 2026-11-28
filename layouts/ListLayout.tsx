'use client';

import { useState, useMemo } from 'react';
import { usePathname } from 'next/navigation';
import { formatDate } from 'pliny/utils/formatDate';
import { CoreContent } from 'pliny/utils/contentlayer';
import type { Blog } from 'contentlayer/generated';
import Link from '@/components/Link';
import Tag from '@/components/Tag';
import siteMetadata from '@/data/siteMetadata';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  Calendar,
  ArrowRight,
  LayoutGrid,
  List,
  Sparkles,
  RotateCcw,
  Clock,
  ChevronLeft,
  ChevronRight,
  Share2,
  Check,
  BookOpen
} from 'lucide-react';
import { Badge } from '@/components/components/ui/badge';
import { Button } from '@/components/components/ui/button';

interface PaginationProps {
  totalPages: number;
  currentPage: number;
}

interface ListLayoutProps {
  posts: CoreContent<Blog>[];
  title?: string;
  initialDisplayPosts?: CoreContent<Blog>[];
  pagination?: PaginationProps;
}

const POPULAR_BLOG_TOPICS = [
  'All',
  'DevOps',
  'Terraform',
  'Kubernetes',
  'AWS',
  'Docker',
  'CI/CD',
  'Security',
];

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = usePathname();
  const basePath = pathname
    .replace(/^\//, '')
    .replace(/\/page\/\d+$/, '');
  const prevPage = currentPage - 1 > 0;
  const nextPage = currentPage + 1 <= totalPages;

  return (
    <div className="pt-8 pb-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-ash">
      {prevPage ? (
        <Button
          asChild
          variant="outline"
          size="sm"
          className="rounded-pill border-ash bg-transparent text-off-black hover:bg-periwinkle-mist/30 uppercase tracking-tight"
        >
          <Link
            href={currentPage - 1 === 1 ? `/${basePath}` : `/${basePath}/page/${currentPage - 1}`}
            rel="prev"
            className="flex items-center gap-1.5 text-xs font-medium"
          >
            <ChevronLeft size={15} />
            <span>Previous Page</span>
          </Link>
        </Button>
      ) : (
        <Button variant="outline" size="sm" disabled className="rounded-pill opacity-40 cursor-not-allowed text-xs">
          <ChevronLeft size={15} className="mr-1" />
          <span>Previous Page</span>
        </Button>
      )}

      <div className="flex items-center gap-2">
        <span className="text-xs text-smoke font-medium">
          Page <strong className="text-off-black">{currentPage}</strong> of{' '}
          <strong className="text-off-black">{totalPages}</strong>
        </span>
      </div>

      {nextPage ? (
        <Button
          asChild
          variant="outline"
          size="sm"
          className="rounded-pill border-ash bg-transparent text-off-black hover:bg-periwinkle-mist/30 uppercase tracking-tight"
        >
          <Link
            href={`/${basePath}/page/${currentPage + 1}`}
            rel="next"
            className="flex items-center gap-1.5 text-xs font-medium"
          >
            <span>Next Page</span>
            <ChevronRight size={15} className="ml-1" />
          </Link>
        </Button>
      ) : (
        <Button variant="outline" size="sm" disabled className="rounded-pill opacity-40 cursor-not-allowed text-xs">
          <span>Next Page</span>
          <ChevronRight size={15} className="ml-1" />
        </Button>
      )}
    </div>
  );
}

export default function ListLayout({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const [searchValue, setSearchValue] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const handleCopyLink = async (path: string) => {
    const fullUrl = `${window.location.origin}/${path}`;
    try {
      await navigator.clipboard?.writeText(fullUrl);
      setCopiedSlug(path);
      setTimeout(() => setCopiedSlug(null), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const filteredBlogPosts = useMemo(() => {
    let result = posts;

    if (selectedTopic !== 'All') {
      result = result.filter((post) =>
        post.tags?.some((t) => t.toLowerCase() === selectedTopic.toLowerCase())
      );
    }

    if (searchValue.trim() !== '') {
      const q = searchValue.toLowerCase().trim();
      result = result.filter((post) => {
        const searchContent = (post.title || '') + (post.summary || '') + (post.tags?.join(' ') || '');
        return searchContent.toLowerCase().includes(q);
      });
    }

    return result;
  }, [posts, searchValue, selectedTopic]);

  const isFiltered = searchValue.trim() !== '' || selectedTopic !== 'All';

  const displayPosts =
    initialDisplayPosts.length > 0 && !isFiltered ? initialDisplayPosts : filteredBlogPosts;

  const handleResetFilters = () => {
    setSearchValue('');
    setSelectedTopic('All');
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Optional Title */}
      {title && (
        <div className="pb-4 border-t border-ash pt-8">
          <h1 className="text-3xl sm:text-4xl font-serif font-normal tracking-tight text-off-black">
            {title}
          </h1>
        </div>
      )}

      {/* Search & Topic Toolbar */}
      <div className="relative rounded-3xl border border-ash bg-parchment p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-smoke size-4" />
            <input
              aria-label="Search articles"
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search guides, tutorials, Terraform, Kubernetes, AWS..."
              className="w-full rounded-3xl border border-ash bg-background/50 pl-10 pr-9 py-2.5 text-sm text-off-black placeholder:text-smoke focus:outline-none focus:ring-2 focus:ring-lake-blue/30 transition-all"
            />
            {searchValue && (
              <button
                type="button"
                onClick={() => setSearchValue('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-smoke hover:text-off-black transition-colors p-1"
                title="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* View Switcher: List vs Grid */}
          <div className="inline-flex items-center rounded-3xl border border-ash bg-periwinkle-mist/20 p-1 gap-1 shrink-0 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              title="List View"
              className={`inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 text-xs font-medium uppercase tracking-tight transition-all ${
                viewMode === 'list'
                  ? 'bg-background text-lake-blue shadow-sm'
                  : 'text-smoke hover:text-off-black'
              }`}
            >
              <List size={14} />
              <span>List</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              title="Grid View"
              className={`inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 text-xs font-medium uppercase tracking-tight transition-all ${
                viewMode === 'grid'
                  ? 'bg-background text-lake-blue shadow-sm'
                  : 'text-smoke hover:text-off-black'
              }`}
            >
              <LayoutGrid size={14} />
              <span>Grid</span>
            </button>
          </div>
        </div>

        {/* Popular Topic Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] font-medium uppercase tracking-wider text-smoke mr-1 flex items-center gap-1">
            <Sparkles size={11} className="text-lake-blue" />
            Topics:
          </span>
          {POPULAR_BLOG_TOPICS.map((topic) => {
            const isSelected = selectedTopic.toLowerCase() === topic.toLowerCase();
            return (
              <button
                type="button"
                key={topic}
                onClick={() => setSelectedTopic(topic)}
                className={`rounded-pill px-3 py-1 text-xs font-medium uppercase tracking-tight transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-lake-blue text-white shadow-sm shadow-lake-blue/20'
                    : 'border border-ash bg-background/50 text-graphite hover:bg-periwinkle-mist/30'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>

        {/* Result Counter & Reset Button */}
        <div className="flex items-center justify-between text-xs text-smoke pt-2 border-t border-ash">
          <span>
            Showing <strong className="text-off-black">{filteredBlogPosts.length}</strong> of{' '}
            <strong className="text-off-black">{posts.length}</strong> guides
          </span>

          {isFiltered && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 text-lake-blue hover:underline font-medium cursor-pointer uppercase tracking-tight"
            >
              <RotateCcw size={12} />
              <span>Reset filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Articles Presentation */}
      <AnimatePresence mode="wait">
        {filteredBlogPosts.length === 0 ? (
          /* Empty State */
          <motion.div
            key="empty-state"
            initial={{ opacity: 0, y: 11 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -11 }}
            className="rounded-3xl border border-dashed border-ash p-8 sm:p-12 text-center bg-parchment/50"
          >
            <div className="mx-auto size-12 rounded-3xl bg-lake-blue/10 text-lake-blue flex items-center justify-center mb-3">
              <BookOpen size={22} />
            </div>
            <h3 className="text-lg font-serif font-normal text-off-black mb-1">No articles found</h3>
            <p className="text-sm text-graphite max-w-md mx-auto mb-4 leading-relaxed">
              We couldn't find any guides matching your search criteria. Try a different term or clear the filter.
            </p>
            <Button
              onClick={handleResetFilters}
              className="rounded-pill font-medium text-xs uppercase tracking-tight inline-flex items-center gap-1.5"
            >
              <RotateCcw size={13} />
              <span>Clear all filters</span>
            </Button>
          </motion.div>
        ) : viewMode === 'list' ? (
          /* Detailed List View */
          <motion.div
            key="list-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-4 sm:space-y-5"
          >
            {displayPosts.map((post, index) => {
              const { path, date, title: postTitle, summary, tags, readingTime } = post;
              const isCopied = copiedSlug === path;

              return (
                <motion.article
                  key={path}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.25) }}
                  whileHover={{ x: 3 }}
                  className="group relative rounded-3xl border border-ash bg-parchment p-5 sm:p-7 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-2.5 flex-1">
                      {/* Meta: Date & Reading Time */}
                      <div className="flex items-center gap-3 text-xs text-smoke">
                        <time dateTime={date} className="inline-flex items-center gap-1.5 font-medium">
                          <Calendar size={13} className="text-lake-blue" />
                          <span>{formatDate(date, siteMetadata.locale)}</span>
                        </time>
                        {readingTime && (
                          <span className="inline-flex items-center gap-1.5">
                            <span className="text-ash">•</span>
                            <Clock size={13} className="text-amber-600 dark:text-gold" />
                            <span>{readingTime.text}</span>
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <Link href={`/${path}`} className="block group/title">
                        <h3 className="text-xl sm:text-2xl font-serif font-normal text-off-black group-hover/title:text-lake-blue transition-colors">
                          {postTitle}
                        </h3>
                      </Link>

                      {/* Summary */}
                      {summary && (
                        <p className="text-xs text-graphite line-clamp-2 leading-relaxed">
                          {summary}
                        </p>
                      )}

                      {/* Tags */}
                      {tags && tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {tags.map((tag) => (
                            <Tag key={tag} text={tag} />
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 shrink-0 self-start md:self-center">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => handleCopyLink(path)}
                        className="rounded-pill size-10 border border-ash bg-transparent text-smoke hover:bg-periwinkle-mist/30 hover:text-off-black"
                        title="Copy article link"
                      >
                        {isCopied ? (
                          <Check size={14} className="text-emerald-700 dark:text-mint" />
                        ) : (
                          <Share2 size={13} />
                        )}
                      </Button>

                      <Button asChild size="sm" className="rounded-pill px-4 text-xs font-medium uppercase tracking-tight">
                        <Link href={`/${path}`} className="flex items-center gap-1.5">
                          <span>Read Guide</span>
                          <ArrowRight size={13} />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        ) : (
          /* Grid View */
          <motion.div
            key="grid-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {displayPosts.map((post, index) => {
              const { path, date, title: postTitle, summary, tags, readingTime } = post;
              const isCopied = copiedSlug === path;

              return (
                <motion.article
                  key={path}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.25) }}
                  whileHover={{ y: -4 }}
                  className="group relative flex flex-col justify-between rounded-3xl border border-ash bg-parchment p-5 sm:p-6 transition-all duration-300 overflow-hidden h-full"
                >
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-lake-blue opacity-60 group-hover:opacity-100 transition-opacity" />

                  <div className="flex flex-col flex-1">
                    <div className="flex items-center justify-between text-xs text-smoke mb-3">
                      <time dateTime={date} className="inline-flex items-center gap-1.5 font-medium">
                        <Calendar size={13} className="text-lake-blue" />
                        <span>{formatDate(date, siteMetadata.locale)}</span>
                      </time>
                      {readingTime && (
                        <span className="text-[11px] opacity-70">
                          {readingTime.text}
                        </span>
                      )}
                    </div>

                    <Link href={`/${path}`} className="block group/title mb-2.5">
                      <h3 className="text-lg font-serif font-normal text-off-black group-hover/title:text-lake-blue transition-colors line-clamp-2">
                        {postTitle}
                      </h3>
                    </Link>

                    {summary && (
                      <p className="text-xs text-graphite line-clamp-3 leading-relaxed mb-4 flex-1">
                        {summary}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {tags?.slice(0, 3).map((tag) => (
                        <Tag key={tag} text={tag} />
                      ))}
                      {tags && tags.length > 3 && (
                        <Badge variant="secondary" className="rounded-pill px-2 py-0.5 text-[10px]">
                          +{tags.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-ash flex items-center justify-between">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopyLink(path)}
                      className="h-9 px-3 rounded-pill text-xs text-smoke hover:text-off-black"
                    >
                      {isCopied ? (
                        <span className="flex items-center gap-1 text-emerald-700 dark:text-mint text-[11px]">
                          <Check size={12} /> Copied
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-[11px]">
                          <Share2 size={12} /> Share
                        </span>
                      )}
                    </Button>

                    <Link
                      href={`/${path}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-lake-blue uppercase tracking-tight group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Read Guide</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pagination Bar (when not filtered) */}
      {pagination && pagination.totalPages > 1 && !isFiltered && (
        <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
      )}
    </div>
  );
}