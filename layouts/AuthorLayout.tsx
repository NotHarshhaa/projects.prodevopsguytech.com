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
  FileText,
  Mail,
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
  const { name, avatar, occupation, company, email, twitter, linkedin, github, youtube } = content;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    if (email) {
      navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <div className="max-w-page mx-auto space-y-10 sm:space-y-14">
      {/* Header Section */}
      <div className="relative pt-4 sm:pt-6 pb-6 border-t border-ash">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-coral/8 rounded-full blur-3xl" />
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
            className="rounded-pill px-4 py-1 text-xs uppercase tracking-tight inline-flex items-center gap-1.5"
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
          <p className="text-sm text-graphite leading-relaxed">
            Building reliable cloud infrastructure, automating production deployments, and empowering the global DevOps community.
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
          <div className="relative group rounded-3xl border border-ash bg-parchment p-6 sm:p-8 transition-all duration-300 overflow-hidden text-center">
            {/* Ambient Background Glow */}
            <div className="pointer-events-none absolute -inset-0.5 bg-lake-blue/10 rounded-3xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-500" />

            <div className="relative z-10 flex flex-col items-center">
              {/* Avatar with Radiant Glow */}
              {avatar && (
                <div className="relative mb-5">
                  <div className="absolute -inset-1 rounded-full bg-lake-blue/20 blur opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative size-36 sm:size-40 rounded-full p-1 bg-parchment border border-ash overflow-hidden">
                    <Image
                      src={avatar}
                      alt="avatar"
                      width={160}
                      height={160}
                      className="size-full rounded-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              )}

              {/* Name & Title */}
              <h2 className="text-2xl font-serif font-normal text-off-black mb-1">
                {name}
              </h2>

              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-lake-blue mb-1.5">
                <Briefcase size={13} />
                <span>{occupation}</span>
              </div>

              {company && (
                <div className="inline-flex items-center gap-1 text-xs text-smoke mb-4">
                  <Building size={12} />
                  <span>{company}</span>
                </div>
              )}

              {/* Status Badge */}
              <div className="inline-flex items-center gap-1.5 rounded-pill border border-mint/30 bg-mint/20 px-3 py-1 text-[11px] font-medium uppercase tracking-tight text-off-black">
                <span className="size-2 rounded-full bg-mint animate-pulse" />
                <span>Open for Collaboration</span>
              </div>

              {/* Social Icons Strip */}
              <div className="flex flex-wrap justify-center gap-3 mb-5 p-2.5 rounded-3xl bg-periwinkle-mist/30 border border-ash w-full">
                {github && <SocialIcon kind="github" href={github} size={5} />}
                {linkedin && <SocialIcon kind="linkedin" href={linkedin} size={5} />}
                {twitter && <SocialIcon kind="x" href={twitter} size={5} />}
                {youtube && <SocialIcon kind="youtube" href={youtube} size={5} />}
                {email && <SocialIcon kind="mail" href={`mailto:${email}`} size={5} />}
              </div>

              {/* Action Buttons: GitHub Follow & Resume / CV */}
              <div className="space-y-2 w-full">
                {github && (
                  <Button asChild variant="outline" className="w-full rounded-pill border-ash bg-transparent hover:bg-periwinkle-mist/30 text-off-black font-medium text-xs uppercase tracking-tight">
                    <Link href={github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                      <Github size={14} />
                      <span>Follow on GitHub</span>
                      <ExternalLink size={12} className="opacity-60" />
                    </Link>
                  </Button>
                )}

                <div className="grid grid-cols-2 gap-2">
                  {email && (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={handleCopyEmail}
                      className="rounded-pill border border-ash bg-periwinkle-mist/20 text-xs font-medium h-9"
                    >
                      {copiedEmail ? (
                        <div className="flex items-center gap-1 text-mint">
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
                    <Button asChild variant="ghost" className="rounded-pill border border-ash bg-periwinkle-mist/20 text-xs font-medium h-9">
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
          <div className="rounded-3xl border border-ash bg-parchment p-5 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-smoke">
              <Cpu size={14} className="text-lake-blue" />
              <span>Core Stack Focus</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CORE_EXPERTISE.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-pill text-xs font-medium bg-periwinkle-mist/30 text-graphite border border-ash uppercase tracking-tight"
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
          className="lg:col-span-8 space-y-8"
        >
          {/* Biography Article Container */}
          <div className="relative rounded-3xl border border-ash bg-parchment p-6 sm:p-10">
            <div className="prose prose-sm prose-neutral dark:prose-invert max-w-none xl:prose-lg prose-headings:font-serif prose-headings:font-normal prose-headings:tracking-tight prose-headings:text-off-black prose-a:text-lake-blue prose-a:no-underline prose-a:underline-offset-4 hover:prose-a:underline prose-img:rounded-3xl">
              {children}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}