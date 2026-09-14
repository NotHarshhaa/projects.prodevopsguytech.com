'use client';

import siteMetadata from '@/data/siteMetadata';
import headerNavLinks from '@/data/headerNavLinks';
import Link from './Link';
import ThemeSwitch from './ThemeSwitch';
import SearchButton from './SearchButton';
import MobileDropdownNav from './DrawerNav';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { Terminal, Github, Star } from 'lucide-react';

const Header = () => {
  const pathname = usePathname();

  return (
    <div className="sticky top-2 sm:top-3 z-50 px-3 sm:px-6 py-1 max-w-page mx-auto w-full">
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 280,
          damping: 24,
        }}
        className="flex items-center justify-between w-full py-2.5 px-4 sm:px-6 rounded-pill border border-ash bg-parchment/95 dark:bg-[#242220]/95 dark:border-[#3d3a38] backdrop-blur-sm"
      >
        {/* Brand Logo & Title */}
        <Link href="/" aria-label={siteMetadata.headerTitle} className="group flex items-center gap-2.5">
          <div className="relative size-8 rounded-pill bg-off-black dark:bg-[#5a7fe8] text-parchment flex items-center justify-center">
            <Terminal size={16} className="text-parchment dark:text-parchment" />
          </div>

          <div className="flex items-baseline gap-1">
            <span className="text-base sm:text-lg font-medium tracking-tight text-off-black dark:text-[#e8e4e2]">
              ProDevOpsGuy
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-smoke dark:text-[#a09a96] hidden xs:inline sm:inline">
              Tech
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden sm:flex items-center space-x-1">
          {headerNavLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.title}
                href={link.href}
                className={`relative px-4 py-2 rounded-tag text-xs uppercase tracking-tight font-medium transition-all duration-200 ${
                  isActive
                    ? 'text-lake-blue dark:text-[#5a7fe8]'
                    : 'text-smoke dark:text-[#a09a96] hover:text-off-black dark:hover:text-[#e8e4e2]'
                }`}
              >
                {link.title}
                {isActive && (
                  <motion.div
                    layoutId="activeHeaderTab"
                    className="absolute inset-0 rounded-tag bg-lake-blue/10 dark:bg-[#5a7fe8]/10 -z-10"
                    transition={{
                      type: "spring",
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
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Direct GitHub Star Button */}
          {siteMetadata.github && (
            <Link
              href={siteMetadata.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 rounded-tag border border-ash dark:border-[#3d3a38] bg-parchment dark:bg-[#242220] px-3 py-1.5 text-xs font-medium text-off-black dark:text-[#e8e4e2] hover:bg-periwinkle-mist dark:hover:bg-[#2c3a5e] transition-all"
              title="Star on GitHub"
            >
              <Github size={13} />
              <span className="uppercase tracking-tight">Star</span>
              <Star size={11} className="text-gold fill-gold" />
            </Link>
          )}

          {/* Search Button */}
          <div className="rounded-tag hover:bg-ash/30 dark:hover:bg-[#3d3a38]/30 transition-colors">
            <SearchButton />
          </div>

          {/* Theme Toggle */}
          <div className="rounded-tag hover:bg-ash/30 dark:hover:bg-[#3d3a38]/30 transition-colors">
            <ThemeSwitch />
          </div>

          {/* Mobile Dropdown Navigation */}
          <div className="sm:hidden">
            <MobileDropdownNav />
          </div>
        </div>
      </motion.header>
    </div>
  );
};

export default Header;
