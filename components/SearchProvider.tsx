'use client';

import { useState, useEffect } from 'react';
import {
  KBarProvider,
  KBarPortal,
  KBarPositioner,
  KBarAnimator,
  KBarSearch,
  useMatches,
  KBarResults,
  useRegisterActions,
  Action,
} from 'kbar';
import { useRouter } from 'next/navigation';
import { Search, Compass, FileText } from 'lucide-react';
import { formatDate } from '../lib/utils';

interface CoreBlogItem {
  path: string;
  title: string;
  summary?: string;
  date: string;
}

interface SearchProviderProps {
  searchDocumentsPath?: string;
  children: React.ReactNode;
}

function RenderResults() {
  const { results } = useMatches();

  if (!results.length) {
    return (
      <div className="border-t border-ash px-4 py-10 text-center text-xs text-smoke">
        No matching guides or pages found.
      </div>
    );
  }

  return (
    <KBarResults
      items={results}
      onRender={({ item, active }) => (
        <div>
          {typeof item === 'string' ? (
            <div className="border-t border-ash px-4 pt-3 pb-1.5 text-[10px] font-medium uppercase tracking-wider text-lake-blue">
              {item}
            </div>
          ) : (
            <div
              className={`flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-sm transition-colors ${
                active
                  ? 'bg-lake-blue text-white'
                  : 'bg-transparent text-off-black hover:bg-periwinkle-mist/25'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className={`shrink-0 ${active ? 'text-white' : 'text-smoke'}`}>
                  {item.icon || <FileText className="size-4" />}
                </div>
                <div className="min-w-0">
                  {item.subtitle && (
                    <div
                      className={`text-[11px] truncate ${
                        active ? 'text-white/80' : 'text-smoke'
                      }`}
                    >
                      {item.subtitle}
                    </div>
                  )}
                  <div className="truncate font-medium">{item.name}</div>
                </div>
              </div>
              {item.shortcut?.length ? (
                <div aria-hidden="true" className="hidden sm:flex items-center gap-1 shrink-0">
                  {item.shortcut.map((sc) => (
                    <kbd
                      key={sc}
                      className={`inline-flex h-6 min-w-6 items-center justify-center rounded border px-1.5 text-[11px] font-mono ${
                        active
                          ? 'border-white/40 text-white'
                          : 'border-ash text-smoke'
                      }`}
                    >
                      {sc}
                    </kbd>
                  ))}
                </div>
              ) : null}
            </div>
          )}
        </div>
      )}
    />
  );
}

function SearchModal({
  actions,
  isLoading,
}: {
  actions: Action[];
  isLoading: boolean;
}) {
  useRegisterActions(actions, [actions]);

  return (
    <KBarPortal>
      <KBarPositioner className="z-50 bg-black/45 p-3 sm:p-4 backdrop-blur-md">
        <KBarAnimator className="w-full max-w-xl">
          <div className="overflow-hidden rounded-3xl border border-ash bg-parchment shadow-xl">
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-ash">
              <Search className="size-4 shrink-0 text-smoke" aria-hidden="true" />
              <KBarSearch
                defaultPlaceholder="Search guides or pages..."
                className="h-8 w-full border-0 bg-transparent p-0 text-sm text-off-black placeholder:text-smoke focus:outline-none focus:ring-0 focus-visible:outline-none"
              />
              <kbd className="inline-flex shrink-0 items-center rounded-pill border border-ash px-2 py-0.5 font-mono text-[10px] font-medium text-smoke">
                ESC
              </kbd>
            </div>
            <div className="max-h-[60vh] overflow-y-auto overscroll-contain">
              {isLoading ? (
                <div className="px-4 py-8 text-center text-xs text-smoke">
                  Loading guides...
                </div>
              ) : (
                <RenderResults />
              )}
            </div>
          </div>
        </KBarAnimator>
      </KBarPositioner>
    </KBarPortal>
  );
}

export default function SearchProvider({
  searchDocumentsPath = '/search.json',
  children,
}: SearchProviderProps) {
  const router = useRouter();
  const [searchActions, setSearchActions] = useState<Action[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const defaultActions: Action[] = [
    {
      id: 'nav-home',
      name: 'Home',
      section: 'Navigation',
      icon: <Compass className="size-4" />,
      perform: () => router.push('/'),
    },
    {
      id: 'nav-projects',
      name: 'Projects Showcase',
      section: 'Navigation',
      icon: <Compass className="size-4" />,
      perform: () => router.push('/projects'),
    },
    {
      id: 'nav-blog',
      name: 'DevOps Guides & Articles',
      section: 'Navigation',
      icon: <Compass className="size-4" />,
      perform: () => router.push('/blog'),
    },
    {
      id: 'nav-about',
      name: 'About ProDevOpsGuy',
      section: 'Navigation',
      icon: <Compass className="size-4" />,
      perform: () => router.push('/about'),
    },
    {
      id: 'nav-chat',
      name: 'DevOps AI Assistant',
      section: 'Navigation',
      icon: <Compass className="size-4" />,
      perform: () => router.push('/chat-me'),
    },
    {
      id: 'nav-contact',
      name: 'Contact',
      section: 'Navigation',
      icon: <Compass className="size-4" />,
      perform: () => router.push('/contact'),
    },
  ];

  useEffect(() => {
    let active = true;
    async function fetchDocuments() {
      try {
        const res = await fetch(searchDocumentsPath);
        if (!res.ok) return;
        const posts: CoreBlogItem[] = await res.json();
        if (!active) return;

        const mapped: Action[] = posts.map((post) => ({
          id: post.path,
          name: post.title,
          keywords: post.summary || '',
          section: 'Guides',
          subtitle: formatDate(post.date),
          icon: <FileText className="size-4" />,
          perform: () => router.push(`/${post.path}`),
        }));

        setSearchActions(mapped);
      } catch {
        // Ignore search index fetch failures cleanly
      } finally {
        if (active) setIsLoading(false);
      }
    }

    fetchDocuments();
    return () => {
      active = false;
    };
  }, [router, searchDocumentsPath]);

  return (
    <KBarProvider actions={defaultActions}>
      <SearchModal actions={searchActions} isLoading={isLoading} />
      {children}
    </KBarProvider>
  );
}
