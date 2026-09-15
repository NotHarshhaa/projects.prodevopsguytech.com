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
    <div className="sticky top-2 sm:top-3 z-50 px-3 sm:px-6 py-1 max-w-page mx-auto w-full">
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 280,
          damping: 24,
        }}
        className="flex items-center justify-between w-full py-2.5 px-4 sm:px-6 rounded-pill border border-ash bg-parchment/95 backdrop-blur-sm shadow-xs"
      >
        {/* Brand Logo & Title */}
        <Link href="/" aria-label={siteMetadata.headerTitle} className="group flex items-center gap-3">
          <div className="relative size-9 sm:size-10 rounded-xl bg-off-black dark:bg-[#201f1e] p-1.5 flex items-center justify-center shrink-0 border border-ash/80 shadow-xs group-hover:scale-105 transition-transform duration-200">
            <Image
              src="/static/images/logo.png"
              alt="ProDevOpsGuy Logo"
              width={40}
              height={40}
              className="h-full w-auto object-contain"
              priority
            />
          </div>

          <div className="flex items-baseline gap-1.5">
            <span className="text-base sm:text-xl font-serif font-bold tracking-tight text-off-black group-hover:text-lake-blue transition-colors">
              ProDevOpsGuy
            </span>
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-lake-blue hidden xs:inline sm:inline">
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
              className="hidden md:inline-flex items-center gap-1.5 rounded-tag border border-ash bg-parchment px-3 py-1.5 text-xs font-medium text-off-black hover:bg-periwinkle-mist/40 transition-all"
              title="Star on GitHub"
            >
              <Github size={13} />
              <span className="uppercase tracking-tight">Star</span>
              <Star size={11} className="text-gold fill-gold" />
            </Link>
          )}

          {/* Search Button */}
          <div className="rounded-tag hover:bg-ash/20 transition-colors">
            <SearchButton />
          </div>

          {/* Theme Toggle */}
          <div className="rounded-tag hover:bg-ash/20 transition-colors">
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
