'use client';

import Link from './Link';
import siteMetadata from '@/data/siteMetadata';
import SocialIcon from '@/components/social-icons';
import { motion } from 'framer-motion';
import { Terminal, Heart, ArrowUpRight } from 'lucide-react';

type SocialIconKind = 'mail' | 'github' | 'youtube' | 'linkedin' | 'instagram' | 'threads' | 'medium' | 'x' | 'facebook' | 'twitter' | 'mastodon' | 'bluesky';

const FOOTER_NAV_LINKS = [
  { href: '/', title: 'Home' },
  { href: '/projects', title: 'Projects' },
  { href: '/blog', title: 'Guides' },
  { href: '/about', title: 'About' },
  { href: '/books', title: 'Books' },
];

const FEATURED_RESOURCES = [
  { href: 'https://github.com/NotHarshhaa/AWS-Terraform-Workshop', title: 'AWS Terraform Workshop' },
  { href: 'https://github.com/NotHarshhaa/eks-cluster-terraform', title: 'EKS Cluster Terraform' },
  { href: 'https://github.com/NotHarshhaa/CI-CD_EKS-GitHub_Actions', title: 'CI/CD EKS GitHub Actions' },
  { href: 'https://github.com/NotHarshhaa/DevOps-Interview-Questions', title: 'DevOps Interview 550+ Q&A' },
  { href: 'https://github.com/NotHarshhaa/kubernetes-dashboard', title: 'Kubernetes Dashboard' },
];

const COMMUNITY_LINKS = [
  { href: siteMetadata.github || 'https://github.com/NotHarshhaa', title: 'GitHub', isExternal: true },
  { href: siteMetadata.linkedin || 'https://www.linkedin.com', title: 'LinkedIn', isExternal: true },
  { href: '/feed.xml', title: 'RSS Feed', isExternal: false },
  { href: '/chat-me', title: 'AI Assistant', isExternal: false },
  { href: '/contact', title: 'Contact', isExternal: false },
];

export default function Footer() {
  const socialIconsConfig = [
    { kind: 'github' as SocialIconKind, href: siteMetadata.github || '' },
    { kind: 'linkedin' as SocialIconKind, href: siteMetadata.linkedin || '' },
    { kind: 'youtube' as SocialIconKind, href: siteMetadata.youtube || '' },
    { kind: 'x' as SocialIconKind, href: siteMetadata.twitter || '' },
    { kind: 'mail' as SocialIconKind, href: siteMetadata.email ? `mailto:${siteMetadata.email}` : '' },
  ];

  const socialIcons = socialIconsConfig.filter((icon) => icon.href !== '');

  return (
    <footer className="mt-16 sm:mt-24 border-t border-ash dark:border-[#3d3a38] bg-parchment dark:bg-[#1a1918]">
      <div className="max-w-page mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10">
          {/* Column 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="size-8 rounded-pill bg-off-black dark:bg-[#5a7fe8] text-parchment flex items-center justify-center">
                <Terminal size={16} />
              </div>
              <span className="text-lg font-medium tracking-tight text-off-black dark:text-[#e8e4e2]">
                ProDevOpsGuy Tech
              </span>
            </Link>

            <p className="text-xs text-graphite dark:text-[#a09a96] leading-relaxed max-w-sm">
              An open-source developer hub dedicated to real-world cloud infrastructure, production Kubernetes, automated CI/CD pipelines, and DevOps mastery.
            </p>

            {/* Social Icons */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {socialIcons.map((social) => (
                <motion.div
                  key={social.kind}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-tag border border-ash dark:border-[#3d3a38] bg-parchment dark:bg-[#242220] p-2 text-off-black dark:text-[#e8e4e2] hover:bg-periwinkle-mist dark:hover:bg-[#2c3a5e] transition-colors"
                >
                  <SocialIcon kind={social.kind} href={social.href} size={4} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-medium uppercase tracking-wider text-off-black dark:text-[#e8e4e2]">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {FOOTER_NAV_LINKS.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="text-graphite dark:text-[#a09a96] hover:text-off-black dark:hover:text-[#e8e4e2] transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Top Resources (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-medium uppercase tracking-wider text-off-black dark:text-[#e8e4e2]">
              Top Projects
            </h4>
            <ul className="space-y-2 text-xs">
              {FEATURED_RESOURCES.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-graphite dark:text-[#a09a96] hover:text-off-black dark:hover:text-[#e8e4e2] transition-colors"
                  >
                    <span className="line-clamp-1">{item.title}</span>
                    <ArrowUpRight size={11} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Community & Connect (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-medium uppercase tracking-wider text-off-black dark:text-[#e8e4e2]">
              Community
            </h4>
            <ul className="space-y-2 text-xs">
              {COMMUNITY_LINKS.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    target={item.isExternal ? '_blank' : undefined}
                    rel={item.isExternal ? 'noopener noreferrer' : undefined}
                    className="group inline-flex items-center gap-1 text-graphite dark:text-[#a09a96] hover:text-off-black dark:hover:text-[#e8e4e2] transition-colors"
                  >
                    <span>{item.title}</span>
                    {item.isExternal && <ArrowUpRight size={11} className="opacity-60 group-hover:opacity-100 transition-opacity" />}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-ash dark:border-[#3d3a38] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-graphite dark:text-[#a09a96]">
          {/* Copyright */}
          <div>
            © {new Date().getFullYear()}{" "}
            <Link href="/" className="font-medium text-off-black dark:text-[#e8e4e2] hover:text-lake-blue transition-colors">
              {siteMetadata.author || 'ProDevOpsGuy'}
            </Link>
            . All rights reserved.
          </div>

          {/* Status Badge */}
          <div className="inline-flex items-center gap-1.5 rounded-tag border border-mint/30 bg-mint/20 px-3 py-1 text-[11px] font-medium uppercase tracking-tight text-off-black dark:text-mint">
            <span className="size-1.5 rounded-full bg-mint animate-pulse" />
            <span>Operational</span>
          </div>

          {/* Crafted By */}
          <div className="inline-flex items-center gap-1">
            <span>Crafted with</span>
            <motion.span
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, repeatType: "reverse" }}
              className="text-coral inline-block"
            >
              ❤
            </motion.span>
            <span>by</span>
            <Link
              href="https://github.com/NotHarshhaa"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-off-black dark:text-[#e8e4e2] hover:text-lake-blue transition-colors"
            >
              NotHarshhaa
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
