'use client';

import siteMetadata from '@/data/siteMetadata';
import headerNavLinks from '@/data/headerNavLinks';
import Link from './Link';
import Image from 'next/image';
import ThemeSwitch from './ThemeSwitch';
import SearchButton from './SearchButton';
import MobileDropdownNav from './DrawerNav';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { Github, Star } from 'lucide-react';

const Header = () => {
  const pathname = usePathname();

  return (
    <div className="sticky top-2 sm:top-3 z-50 py-2 w-full">
      <header className="flex items-center justify-between gap-2 w-full py-2 px-3.5 sm:px-5 lg:px-6 rounded-pill border border-ash bg-parchment/95 backdrop-blur-md shadow-sm">
        {/* Brand Logo & Title */}
        <Link
          href="/"
          aria-label={siteMetadata.headerTitle}
          className="group flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0"
        >
          <div className="relative size-8 sm:size-9 rounded-xl bg-off-black dark:bg-[#201f1e] p-1 flex items-center justify-center shrink-0 border border-ash/80 shadow-sm group-hover:scale-105 transition-transform duration-200">
            <Image
              src="/avatar-us.png"
              alt="ProDevOpsGuy Logo"
              width={36}
              height={36}
              className="h-full w-auto object-contain"
              priority
            />
          </div>

          <div className="flex items-baseline gap-1.5 min-w-0">
            <span className="text-sm sm:text-lg lg:text-xl font-serif font-normal tracking-tight text-off-black group-hover:text-lake-blue transition-colors truncate">
              ProDevOpsGuy
            </span>
            <span className="text-[10px] font-mono font-medium uppercase tracking-wider text-lake-blue hidden lg:inline">
              Tech
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden sm:flex items-center gap-0.5 md:gap-1" aria-label="Main navigation">
          {headerNavLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.title}
                href={link.href}
                className={`relative px-2.5 md:px-3.5 py-2 rounded-tag text-xs uppercase tracking-tight font-medium whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? 'text-lake-blue'
                    : 'text-smoke hover:text-off-black'
                }`}
              >
                {link.title}
                {isActive && (
                  <motion.div
                    layoutId="activeHeaderTab"
                    className="absolute inset-0 rounded-tag bg-lake-blue/10 -z-10"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {siteMetadata.github && (
            <Link
              href={siteMetadata.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1.5 rounded-tag border border-ash bg-parchment px-3 py-1.5 text-xs font-medium text-off-black hover:bg-periwinkle-mist/40 transition-colors"
              title="Star on GitHub"
            >
              <Github size={13} />
              <span className="uppercase tracking-tight">Star</span>
              <Star size={11} className="text-amber-500 fill-amber-400" />
            </Link>
          )}

          <SearchButton />
          <ThemeSwitch />

          <div className="sm:hidden">
            <MobileDropdownNav />
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
