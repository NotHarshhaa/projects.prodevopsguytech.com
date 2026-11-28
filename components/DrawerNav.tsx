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
    desc: 'Main portal & stack overview',
    accent: 'lake-blue',
  },
  Projects: {
    icon: Layers,
    desc: `${allProjects.length}+ Production DevOps repos`,
    badge: `${allProjects.length}+`,
    accent: 'periwinkle-mist',
  },
  Guides: {
    icon: BookOpen,
    desc: 'Technical tutorials & articles',
    badge: 'New',
    accent: 'gold',
  },
  About: {
    icon: User,
    desc: 'Experience, skills & career timeline',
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
        variant="ghost"
        size="icon"
        onClick={() => setOpen((prev) => !prev)}
        className={`sm:hidden size-9 rounded-pill border transition-all duration-300 ${open
            ? 'bg-periwinkle-mist/30 border-ash text-lake-blue'
            : 'border-ash bg-parchment hover:bg-periwinkle-mist/30 text-off-black'
          }`}
        aria-label={open ? 'Close Mobile Menu' : 'Open Mobile Menu'}
        aria-expanded={open}
      >
        <motion.div
          animate={{ rotate: open ? 90 : 0 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </motion.div>
      </Button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-off-black/20 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Dropdown Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.98 }}
              transition={{
                duration: 0.24,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="fixed inset-x-3 top-[58px] z-50 max-w-lg mx-auto rounded-3xl border border-ash bg-parchment/95 backdrop-blur-xl shadow-md p-4 sm:p-5 max-h-[calc(100vh-76px)] overflow-y-auto flex flex-col gap-4"
            >
              {/* Dropdown Top Bar */}
              <div className="flex items-center justify-between pb-3 border-b border-ash">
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
                    <span className="font-serif font-bold text-sm tracking-tight text-off-black">
                      ProDevOpsGuy
                    </span>
                    <span className="ml-1 text-[10px] font-mono font-semibold uppercase tracking-wider text-lake-blue">
                      Tech
                    </span>
                  </div>
                </div>

                {/* Live System Status Pill */}
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill text-[10px] font-medium bg-mint/30 text-off-black border border-mint/40 uppercase tracking-tight">
                    <span className="size-1.5 rounded-full bg-emerald-600 dark:bg-mint animate-pulse" />
                    <span>Live</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="p-1 rounded-pill text-smoke hover:text-off-black transition-colors"
                    aria-label="Close menu"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Main Navigation 2x2 Interactive Grid */}
              <div>
                <div className="flex items-center justify-between px-1 mb-2">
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
                        className={`group relative flex flex-col p-3 rounded-2xl border transition-all duration-200 ${isActive
                            ? 'bg-lake-blue/10 border-lake-blue/30 shadow-sm'
                            : 'border-ash bg-transparent hover:bg-periwinkle-mist/20 hover:border-ash'
                          }`}
                      >
                        <div className="flex items-start justify-between w-full mb-2">
                          <div
                            className={`size-8 rounded-xl ${colors} flex items-center justify-center transition-transform group-hover:scale-110`}
                          >
                            <Icon size={16} />
                          </div>
                          {details.badge && (
                            <span className="px-1.5 py-0.5 rounded-pill text-[9px] font-medium bg-periwinkle-mist/50 text-off-black border border-ash">
                              {details.badge}
                            </span>
                          )}
                          {isActive && (
                            <span className="size-2 rounded-full bg-lake-blue" />
                          )}
                        </div>

                        <div className="flex items-center justify-between">
                          <span
                            className={`text-sm font-medium ${isActive
                                ? 'text-lake-blue'
                                : 'text-off-black group-hover:text-lake-blue'
                              }`}
                          >
                            {link.title}
                          </span>
                          <ChevronRight
                            size={14}
                            className={`transition-transform group-hover:translate-x-0.5 ${isActive
                                ? 'text-lake-blue'
                                : 'text-smoke group-hover:text-off-black'
                              }`}
                          />
                        </div>

                        <span className="text-[11px] text-smoke line-clamp-1 mt-0.5">
                          {details.desc}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Quick Tools & Knowledge Hub */}
              <div className="pt-1">
                <div className="flex items-center justify-between px-1 mb-2">
                  <span className="text-[10px] font-medium uppercase tracking-wider text-smoke flex items-center gap-1">
                    <Sparkles size={11} className="text-lake-blue" />
                    Tools & Resources
                  </span>
                  <span className="text-[10px] text-smoke">Interactive</span>
                </div>

                <div className="space-y-1.5">
                  <Link
                    href="/chat-me"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between p-2.5 rounded-2xl border border-ash hover:bg-periwinkle-mist/20 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-xl bg-periwinkle-mist/40 text-off-black flex items-center justify-center">
                        <Bot size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-medium text-off-black group-hover:text-lake-blue flex items-center gap-1.5">
                          DevOps AI Assistant
                          <span className="px-1.5 py-0.5 rounded-pill text-[9px] font-medium bg-periwinkle-mist/50 text-off-black border border-ash uppercase tracking-tight">
                            Groq AI
                          </span>
                        </div>
                        <p className="text-[11px] text-smoke">
                          Ask cloud architecture & troubleshooting questions
                        </p>
                      </div>
                    </div>
                    <ChevronRight
                      size={14}
                      className="text-smoke group-hover:translate-x-0.5 transition-transform"
                    />
                  </Link>

                  <Link
                    href="/books"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between p-2.5 rounded-2xl border border-ash hover:bg-periwinkle-mist/20 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-xl bg-gold/20 text-off-black flex items-center justify-center">
                        <Library size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-medium text-off-black group-hover:text-lake-blue">
                          Architecture Notes & Books
                        </div>
                        <p className="text-[11px] text-smoke">
                          System blueprints, Kubernetes, & cloud guides
                        </p>
                      </div>
                    </div>
                    <ChevronRight
                      size={14}
                      className="text-smoke group-hover:translate-x-0.5 transition-transform"
                    />
                  </Link>

                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between p-2.5 rounded-2xl border border-ash hover:bg-periwinkle-mist/20 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-xl bg-mint/30 text-off-black flex items-center justify-center">
                        <Mail size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-medium text-off-black group-hover:text-lake-blue">
                          Hire & Collaborate
                        </div>
                        <p className="text-[11px] text-smoke">
                          Get in touch with Harshhaa directly
                        </p>
                      </div>
                    </div>
                    <ChevronRight
                      size={14}
                      className="text-smoke group-hover:translate-x-0.5 transition-transform"
                    />
                  </Link>
                </div>
              </div>

              {/* Social & GitHub Star Bar */}
              <div className="pt-1 flex items-center gap-2">
                {siteMetadata.siteRepo && (
                  <Link
                    href={siteMetadata.siteRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-pill border border-ash bg-periwinkle-mist/20 hover:bg-periwinkle-mist/40 text-xs font-medium text-off-black transition-all uppercase tracking-tight"
                  >
                    <Github size={14} />
                    <span>Star on GitHub</span>
                    <Star size={12} className="text-gold fill-gold" />
                  </Link>
                )}

                {siteMetadata.linkedin && (
                  <Link
                    href={siteMetadata.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center size-9 rounded-pill border border-ash bg-periwinkle-mist/20 hover:bg-periwinkle-mist/40 text-lake-blue transition-all"
                    title="LinkedIn"
                  >
                    <Linkedin size={15} />
                  </Link>
                )}
              </div>

              {/* Embedded Focus Music Player Widget */}
              <div className="pt-2 border-t border-ash">
                <div className="flex items-center gap-1.5 px-1 mb-2">
                  <Radio size={12} className="text-coral animate-pulse" />
                  <span className="text-[10px] font-medium uppercase tracking-wider text-smoke">
                    Focus Lo-Fi Player
                  </span>
                </div>
                <div className="rounded-2xl border border-ash bg-periwinkle-mist/20 p-2">
                  <MusicPlayer compact={true} />
                </div>
              </div>

              {/* Dropdown Menu Footer Note */}
              <div className="text-center pt-1">
                <span className="text-[10px] text-smoke">
                  ProDevOpsGuy Tech • Built with Next.js & Tailwind
                </span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}