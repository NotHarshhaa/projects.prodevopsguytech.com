'use client';

import { ReactNode, useState } from 'react';
import type { Authors } from 'contentlayer/generated';
import SocialIcon from '@/components/social-icons';
import Image from '@/components/Image';
import { Button } from '@/components/components/ui/button';
import { Badge } from '@/components/components/ui/badge';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Github,
  ExternalLink,
  Sparkles,
  Building,
  Briefcase,
  Copy,
  Check,
  Send,
  Cpu
} from 'lucide-react';
import siteMetadata from '@/data/siteMetadata';

interface Props {
  children: ReactNode;
  content: Omit<Authors, '_id' | '_raw' | 'body'>;
}

const CORE_EXPERTISE = [
  'AWS Architecture',
  'Kubernetes & EKS',
  'Terraform / IaC',
  'GitHub Actions CI/CD',
  'GitOps & ArgoCD',
  'DevSecOps & Trivy',
];

export default function AuthorLayout({ children, content }: Props) {
  const { name, avatar, occupation, company, email, twitter, linkedin, github } = content;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeEmail = email || siteMetadata.email;
  const activeGithub = github || siteMetadata.github;
  const activeLinkedin = linkedin || siteMetadata.linkedin;
  const activeTwitter = twitter || siteMetadata.twitter;

  const handleCopyEmail = async () => {
    if (!activeEmail) return;
    try {
      await navigator.clipboard?.writeText(activeEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="max-w-page mx-auto space-y-10 sm:space-y-14">
      {/* Header Section */}
      <div className="relative overflow-hidden pt-4 sm:pt-6 pb-6 border-t border-ash">
        {/* Ambient washes (hidden in dark mode for clean contrast) */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden dark:hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-coral/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-blue/10 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-3"
        >
          <Badge
            variant="accent"
            className="rounded-pill px-4 py-1 text-xs uppercase tracking-tight inline-flex items-center gap-1.5 font-mono"
          >
            <Sparkles size={12} />
            Engineer, Architect & Mentor
          </Badge>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal tracking-tight text-off-black">
            About{' '}
            <span className="text-lake-blue">
              {name || 'ProDevOpsGuy'}
            </span>
          </h1>
          <p className="text-sm text-graphite leading-relaxed max-w-3xl">
            Building reliable cloud infrastructure, automating production deployments, and empowering the global DevOps community with real-world engineering guides.
          </p>
        </motion.div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
        {/* Author Profile Sidebar Card (4 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-4 sticky top-24 space-y-5"
        >
          <div className="relative group rounded-2xl border border-ash/80 bg-card/60 dark:bg-card/40 backdrop-blur-sm p-6 sm:p-8 transition-all duration-300 overflow-hidden text-center shadow-sm hover:border-lake-blue/40">
            <div className="relative z-10 flex flex-col items-center">
              {/* Brand Logo / Avatar Badge */}
              {avatar && (
                <div className="relative mb-5">
                  <div className="relative size-28 sm:size-32 rounded-2xl p-2.5 bg-off-black dark:bg-[#201f1e] border border-ash/80 shadow-md flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
                    <Image
                      src={avatar}
                      alt={name || 'ProDevOpsGuy'}
                      width={120}
                      height={120}
                      className="size-full object-contain"
                      priority
                    />
                  </div>
                </div>
              )}

              {/* Name & Title */}
              <h2 className="text-2xl font-serif font-normal text-off-black mb-1">
                {name || 'ProDevOpsGuy'}
              </h2>

              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-lake-blue mb-1">
                <Briefcase size={13} />
                <span>{occupation || 'Cloud & DevOps Architect'}</span>
              </div>

              {company && (
                <div className="inline-flex items-center gap-1 text-xs font-mono text-smoke mb-4">
                  <Building size={12} />
                  <span>{company}</span>
                </div>
              )}

              {/* Status Badge */}
              <div className="inline-flex items-center gap-1.5 rounded-pill border border-mint/40 bg-mint/15 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-off-black mb-5">
                <span className="size-2 rounded-full bg-emerald-600 dark:bg-mint animate-pulse" />
                <span>Open for Collaboration</span>
              </div>

              {/* Social Icons Strip */}
              <div className="flex flex-wrap justify-center gap-2 mb-5 w-full">
                {activeGithub && <SocialIcon kind="github" href={activeGithub} size={4} />}
                {activeLinkedin && <SocialIcon kind="linkedin" href={activeLinkedin} size={4} />}
                {activeTwitter && <SocialIcon kind="x" href={activeTwitter} size={4} />}
                {activeEmail && <SocialIcon kind="mail" href={`mailto:${activeEmail}`} size={4} />}
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 w-full">
                {activeGithub && (
                  <Button asChild variant="outline" className="w-full rounded-pill border-ash bg-card/70 hover:bg-periwinkle-mist/30 text-off-black font-mono text-xs uppercase tracking-tight h-10">
                    <Link href={activeGithub} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                      <Github size={14} />
                      <span>Follow on GitHub</span>
                      <ExternalLink size={12} className="opacity-60" />
                    </Link>
                  </Button>
                )}

                <div className="grid grid-cols-2 gap-2">
                  {activeEmail && (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={handleCopyEmail}
                      className="rounded-pill border border-ash bg-card/70 hover:bg-periwinkle-mist/30 text-xs font-mono font-medium h-9"
                    >
                      {copiedEmail ? (
                        <div className="flex items-center gap-1 text-emerald-700 dark:text-mint">
                          <Check size={13} />
                          <span>Copied!</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-smoke hover:text-off-black">
                          <Copy size={13} />
                          <span>Copy Email</span>
                        </div>
                      )}
                    </Button>
                  )}

                  {siteMetadata.CVUrl && (
                    <Button asChild variant="ghost" className="rounded-pill border border-ash bg-card/70 hover:bg-periwinkle-mist/30 text-xs font-mono font-medium h-9">
                      <Link href={siteMetadata.CVUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-smoke hover:text-off-black">
                        <Send size={13} className="text-lake-blue" />
                        <span>Telegram</span>
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Core Expertise Tags Mini Card */}
          <div className="rounded-2xl border border-ash/80 bg-card/60 dark:bg-card/40 p-5 space-y-3 shadow-sm">
            <div className="flex items-center gap-1.5 text-xs font-mono font-medium uppercase tracking-wider text-smoke">
              <Cpu size={14} className="text-lake-blue" />
              <span>Core Stack Focus</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CORE_EXPERTISE.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-pill text-[11px] font-mono bg-parchment/80 dark:bg-ash/25 text-graphite border border-ash/60 uppercase tracking-tight"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Content Column (8 columns) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-8 space-y-8 sm:space-y-10"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}