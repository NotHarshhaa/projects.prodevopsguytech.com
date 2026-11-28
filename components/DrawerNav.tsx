'use client';

import Link from './Link';
import Image from 'next/image';
import headerNavLinks from '@/data/headerNavLinks';
import siteMetadata from '@/data/siteMetadata';
import allProjects from '@/data/project.json';
import {
  Menu,
  X,
  ChevronRight,
  Home,
  Layers,
  BookOpen,
  User,
  Github,
  Bot,
  Mail,
  Library,
  Sparkles,
  Star,
  Radio,
  Linkedin
} from 'lucide-react';
import { Button } from './components/ui/button';
import MusicPlayer from './music-player';
import { motion, AnimatePresence } from 'framer-motion';
import * as React from 'react';
import { usePathname } from 'next/navigation';

interface NavItemMeta {
  icon: any;
  desc: string;
  badge?: string;
  accent: string;
}

const NAV_DETAILS: Record<string, NavItemMeta> = {
  Home: {
    icon: Home,
    desc: 'Overview & stack',
    accent: 'lake-blue',
  },
  Projects: {
    icon: Layers,
    desc: `${allProjects.length}+ DevOps repos`,
    badge: `${allProjects.length}+`,
    accent: 'periwinkle-mist',
  },
  Guides: {
    icon: BookOpen,
    desc: 'Guides & tutorials',
    badge: 'New',
    accent: 'gold',
  },
  About: {
    icon: User,
    desc: 'Skills & timeline',
    accent: 'mint',
  },
};

const accentColors = {
  'lake-blue': 'bg-lake-blue/10 text-lake-blue',
  'periwinkle-mist': 'bg-periwinkle-mist/40 text-off-black',
  'gold': 'bg-gold/20 text-off-black',
  'mint': 'bg-mint/30 text-off-black',
};

export default function MobileDropdownNav() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="relative">
      {/* Mobile Menu Toggle Trigger */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => setOpen((prev) => !prev)}
        className={`sm:hidden size-9 rounded-pill border transition-colors duration-200 ${
          open
            ? 'bg-periwinkle-mist/40 border-lake-blue/40 text-lake-blue'
            : 'border-ash bg-parchment hover:bg-periwinkle-mist/30 text-off-black'
        }`}
        aria-label={open ? 'Close Mobile Menu' : 'Open Mobile Menu'}
        aria-expanded={open}
      >
        {open ? <X className="size-4" /> : <Menu className="size-4" />}
      </Button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-md"
              aria-hidden="true"
            />

            {/* Dropdown Menu Panel */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-3 top-16 z-50 max-w-lg mx-auto rounded-3xl border border-ash bg-parchment shadow-xl p-4 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain flex flex-col gap-3"
            >
              {/* Dropdown Top Bar */}
              <div className="flex items-center justify-between pb-2.5 border-b border-ash">
                <div className="flex items-center gap-2.5">
                  <div className="relative size-8 rounded-xl bg-off-black dark:bg-[#201f1e] p-1 flex items-center justify-center shrink-0 border border-ash/80">
                    <Image
                      src="/avatar-us.png"
                      alt="ProDevOpsGuy Logo"
                      width={32}
                      height={32}
                      className="h-full w-auto object-contain"
                    />
                  </div>
                  <div>
                    <span className="font-serif font-normal text-sm tracking-tight text-off-black">
                      ProDevOpsGuy
                    </span>
                    <span className="ml-1 text-[10px] font-mono font-medium uppercase tracking-wider text-lake-blue">
                      Tech
                    </span>
                  </div>
                </div>

                {/* Live System Status Pill */}
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-pill text-[10px] font-medium bg-mint/30 text-off-black border border-mint/40 uppercase tracking-tight">
                    <span className="size-1.5 rounded-full bg-emerald-600 dark:bg-mint animate-pulse" />
                    <span>Live</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="p-1.5 rounded-pill text-smoke hover:text-off-black transition-colors"
                    aria-label="Close menu"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Main Navigation 2x2 Interactive Grid */}
              <div>
                <div className="flex items-center justify-between px-1 mb-1.5">
                  <span className="text-[10px] font-medium uppercase tracking-wider text-smoke">
                    Navigation
                  </span>
                  <span className="text-[10px] text-smoke">Tap to explore</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {headerNavLinks.map((link) => {
                    const isActive =
                      link.href === '/'
                        ? pathname === '/'
                        : pathname === link.href || pathname.startsWith(`${link.href}/`);
                    const details = NAV_DETAILS[link.title] || {
                      icon: Layers,
                      desc: 'Explore section',
                      accent: 'lake-blue',
                    };
                    const Icon = details.icon;
                    const colors = accentColors[details.accent as keyof typeof accentColors];

                    return (
                      <Link
                        key={link.title}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={`group relative flex flex-col p-2.5 rounded-2xl border transition-colors duration-150 ${
                          isActive
                            ? 'bg-lake-blue/10 border-lake-blue/30'
                            : 'border-ash bg-background/60 hover:bg-periwinkle-mist/25'
                        }`}
                      >
                        <div className="flex items-start justify-between w-full mb-1.5">
                          <div className={`size-7 rounded-lg ${colors} flex items-center justify-center`}>
                            <Icon size={15} />
                          </div>
                          {details.badge && (
                            <span className="px-1.5 py-0.5 rounded-pill text-[9px] font-medium bg-periwinkle-mist/50 text-off-black border border-ash">
                              {details.badge}
                            </span>
                          )}
                          {isActive && !details.badge && (
                            <span className="size-2 rounded-full bg-lake-blue" />
                          )}
                        </div>

                        <div className="flex items-center justify-between">
                          <span
                            className={`text-sm font-medium ${
                              isActive
                                ? 'text-lake-blue'
                                : 'text-off-black group-hover:text-lake-blue'
                            }`}
                          >
                            {link.title}
                          </span>
                          <ChevronRight
                            size={14}
                            className={isActive ? 'text-lake-blue' : 'text-smoke'}
                          />
                        </div>

                        <span className="text-[11px] text-smoke leading-snug mt-0.5">
                          {details.desc}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Quick Tools & Knowledge Hub */}
              <div>
                <div className="flex items-center justify-between px-1 mb-1.5">
                  <span className="text-[10px] font-medium uppercase tracking-wider text-smoke flex items-center gap-1">
                    <Sparkles size={11} className="text-lake-blue" />
                    Tools &amp; Resources
                  </span>
                </div>

                <div className="space-y-1.5">
                  <Link
                    href="/chat-me"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between p-2 rounded-2xl border border-ash bg-background/50 hover:bg-periwinkle-mist/20 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="size-7 rounded-lg bg-periwinkle-mist/40 text-off-black flex items-center justify-center shrink-0">
                        <Bot size={15} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-off-black group-hover:text-lake-blue flex items-center gap-1.5">
                          <span>DevOps AI Assistant</span>
                          <span className="px-1.5 py-0.5 rounded-pill text-[9px] font-medium bg-periwinkle-mist/50 text-off-black border border-ash uppercase tracking-tight">
                            Groq AI
                          </span>
                        </div>
                        <p className="text-[11px] text-smoke truncate">
                          Cloud architecture &amp; troubleshooting Q&amp;A
                        </p>
                      </div>
                    </div>
                    <ChevronRight size={14} className="text-smoke shrink-0" />
                  </Link>

                  <Link
                    href="/books"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between p-2 rounded-2xl border border-ash bg-background/50 hover:bg-periwinkle-mist/20 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="size-7 rounded-lg bg-gold/20 text-off-black flex items-center justify-center shrink-0">
                        <Library size={15} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-off-black group-hover:text-lake-blue">
                          Architecture Notes &amp; Books
                        </div>
                        <p className="text-[11px] text-smoke truncate">
                          Blueprints, Kubernetes &amp; cloud guides
                        </p>
                      </div>
                    </div>
                    <ChevronRight size={14} className="text-smoke shrink-0" />
                  </Link>

                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between p-2 rounded-2xl border border-ash bg-background/50 hover:bg-periwinkle-mist/20 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="size-7 rounded-lg bg-mint/30 text-off-black flex items-center justify-center shrink-0">
                        <Mail size={15} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-off-black group-hover:text-lake-blue">
                          Hire &amp; Collaborate
                        </div>
                        <p className="text-[11px] text-smoke truncate">
                          Get in touch with Harshhaa directly
                        </p>
                      </div>
                    </div>
                    <ChevronRight size={14} className="text-smoke shrink-0" />
                  </Link>
                </div>
              </div>

              {/* Social & GitHub Star Bar */}
              <div className="flex items-center gap-2">
                {siteMetadata.siteRepo && (
                  <Link
                    href={siteMetadata.siteRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-pill border border-ash bg-periwinkle-mist/20 hover:bg-periwinkle-mist/40 text-xs font-medium text-off-black transition-colors uppercase tracking-tight"
                  >
                    <Github size={14} />
                    <span>Star on GitHub</span>
                    <Star size={12} className="text-amber-500 fill-amber-400" />
                  </Link>
                )}

                {siteMetadata.linkedin && (
                  <Link
                    href={siteMetadata.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center size-9 rounded-pill border border-ash bg-periwinkle-mist/20 hover:bg-periwinkle-mist/40 text-lake-blue transition-colors"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                  >
                    <Linkedin size={15} />
                  </Link>
                )}
              </div>

              {/* Embedded Focus Music Player Widget */}
              <div className="pt-2 border-t border-ash">
                <div className="flex items-center gap-1.5 px-1 mb-1.5">
                  <Radio size={12} className="text-coral animate-pulse" />
                  <span className="text-[10px] font-medium uppercase tracking-wider text-smoke">
                    Focus Lo-Fi Player
                  </span>
                </div>
                <MusicPlayer compact={true} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
