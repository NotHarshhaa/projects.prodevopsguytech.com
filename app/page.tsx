"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { allCoreContent, sortPosts } from "pliny/utils/contentlayer";
import { allBlogs } from "contentlayer/generated";
import allProjects from "@/data/project.json";
import { PulsatingButton } from "@/components/components/ui/pulsating-button";
import Typewriter from "typewriter-effect";
import { Button } from "@/components/components/ui/button";
import { Badge } from "@/components/components/ui/badge";
import { motion } from "framer-motion";
import Tag from "@/components/Tag";
import { formatDate } from "../lib/utils";
import siteMetadata from "@/data/siteMetadata";
import {
  ArrowRight,
  Terminal,
  Cloud,
  Cpu,
  ShieldCheck,
  GitBranch,
  Sparkles,
  BookOpen,
  ExternalLink,
  Github,
  Check,
  Copy,
  Calendar,
  Layers,
  Rocket
} from "lucide-react";

const MAX_POSTS = 3;
const FEATURED_PROJECTS = allProjects.slice(0, 3);

const TECH_ECOSYSTEM = [
  { name: "AWS", category: "Cloud" },
  { name: "Terraform", category: "IaC" },
  { name: "Kubernetes", category: "Containers" },
  { name: "Docker", category: "Containers" },
  { name: "GitHub Actions", category: "CI/CD" },
  { name: "ArgoCD", category: "GitOps" },
  { name: "Prometheus", category: "Observability" },
  { name: "Grafana", category: "Observability" },
  { name: "Python", category: "Scripting" },
  { name: "Linux", category: "OS" },
];

const PILLARS = [
  {
    icon: Cloud,
    title: "Cloud Infrastructure & IaC",
    description: "Production-grade Terraform modules, AWS multi-tier architecture, and automated cloud deployments.",
    accent: "sky-blue",
    badge: "Terraform & AWS",
    tags: ["Terraform", "AWS Multi-Tier", "CloudFormation", "IaC Pipelines"],
  },
  {
    icon: Cpu,
    title: "Kubernetes & Containers",
    description: "Multi-node EKS cluster setups, Docker containerization, Helm charts, and microservices orchestration.",
    accent: "periwinkle-mist",
    badge: "EKS & Docker",
    tags: ["EKS Clusters", "Docker", "Helm 3", "Ingress Controller"],
  },
  {
    icon: GitBranch,
    title: "CI/CD & GitOps Pipelines",
    description: "End-to-end automated pipelines using GitHub Actions, continuous delivery, and zero-downtime releases.",
    accent: "mint",
    badge: "Automation",
    tags: ["GitHub Actions", "ArgoCD", "Automated Testing", "Zero-Downtime"],
  },
  {
    icon: ShieldCheck,
    title: "DevSecOps & Compliance",
    description: "Trivy container scanning, automated security vulnerability assessments, and secure IAM policies.",
    accent: "coral",
    badge: "Security",
    tags: ["Trivy Scanner", "IAM Hardening", "SonarQube", "Secret Mgmt"],
  },
];

export default function Page() {
  const [startAnimation, setStartAnimation] = useState(false);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  useEffect(() => {
    setStartAnimation(true);
  }, []);

  const posts = allCoreContent(sortPosts(allBlogs));
  const displayedPosts = posts.slice(0, MAX_POSTS);

  const handleCopyClone = (e: React.MouseEvent, codeUrl: string, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(`git clone ${codeUrl}.git`);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  const accentColors = {
    'sky-blue': 'from-sky-blue/10 to-sky-blue/5',
    'periwinkle-mist': 'from-periwinkle-mist/20 to-periwinkle-mist/10',
    'mint': 'from-mint/20 to-mint/10',
    'coral': 'from-coral/15 to-coral/5',
  };

  const accentBorderColors = {
    'sky-blue': 'border-sky-blue/30',
    'periwinkle-mist': 'border-periwinkle-mist/50',
    'mint': 'border-mint/30',
    'coral': 'border-coral/30',
  };

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-8 sm:pt-12 pb-12 sm:pb-16 bg-transparent">
        {/* Gradient Atmospheric Washes (hidden in dark mode to prevent foggy borders) */}
        <div className="pointer-events-none absolute inset-0 -z-10 dark:hidden">
          <div className="absolute top-0 left-1/4 size-[600px] rounded-full bg-coral/8 blur-3xl" />
          <div className="absolute top-1/3 right-0 size-[500px] rounded-full bg-sky-blue/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 size-[400px] rounded-full bg-mint/8 blur-3xl" />
        </div>

        <div className="relative flex flex-col items-center text-center px-4 max-w-3xl mx-auto">
          {/* Status Pill */}
          <motion.div
            initial={{ y: -15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="mb-5 sm:mb-6"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-pill border border-ash bg-parchment/90 px-4 py-2 text-xs font-medium uppercase tracking-tight text-graphite transition-all hover:border-lake-blue/30 hover:bg-periwinkle-mist/30"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lake-blue/40"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-lake-blue"></span>
              </span>
              <span>16+ Real-Time DevOps & Cloud Projects</span>
              <ArrowRight size={13} className="text-lake-blue transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          {/* Main Hero Headline */}
          <motion.h1
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-serif font-normal tracking-tight text-off-black leading-[1.1] mb-4 sm:mb-6"
          >
            Master Real-World{" "}
            <span className="text-lake-blue">
              Cloud DevOps
            </span>{" "}
            Engineering
          </motion.h1>

          {/* Animated Typewriter Sub-header */}
          {startAnimation && (
            <motion.div
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-6 sm:mb-8 text-base sm:text-lg text-graphite leading-relaxed"
            >
              <Typewriter
                options={{
                  strings: [
                    "Production Kubernetes & AWS Architecture",
                    "Automated CI/CD Pipelines with GitHub Actions",
                    "Modular Infrastructure as Code with Terraform",
                    "Hands-on DevSecOps & Security Automation"
                  ],
                  autoStart: true,
                  loop: true,
                  wrapperClassName: "font-mono text-graphite",
                  cursorClassName: "text-lake-blue",
                  delay: 45,
                  deleteSpeed: 25,
                }}
              />
            </motion.div>
          )}

          {/* Hero Subtitle Description */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-sm sm:text-base text-graphite max-w-2xl leading-relaxed mb-8 sm:mb-10"
          >
            Explore end-to-end production pipelines, hands-on infrastructure as code, and practical Kubernetes tutorials built for modern cloud engineers.
          </motion.p>

          {/* Call-to-Actions */}
          <motion.div
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          >
            <PulsatingButton
              pulseColor="rgba(43, 89, 209, 0.4)"
              className="rounded-pill bg-lake-blue text-white hover:bg-lake-blue/90 dark:bg-lake-blue dark:text-white border-0"
            >
              <Link href="/projects" className="px-6 py-3 flex items-center gap-2 font-medium uppercase tracking-tight">
                <Rocket size={16} />
                Explore Projects
              </Link>
            </PulsatingButton>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-pill border-ash"
            >
              <Link href="/blog" className="flex items-center gap-2">
                <BookOpen size={16} />
                Read DevOps Guides
              </Link>
            </Button>
          </motion.div>

          {/* Tech Ecosystem Chips */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 sm:mt-16 w-full pt-8 border-t border-ash"
          >
            <div className="text-[11px] uppercase tracking-widest text-smoke mb-4 font-medium">
              Powering Modern Cloud Architectures
            </div>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              {TECH_ECOSYSTEM.map((tech) => (
                <span
                  key={tech.name}
                  className="rounded-pill border border-ash bg-parchment/80 px-4 py-1.5 text-xs font-medium uppercase tracking-tight text-graphite backdrop-blur-sm transition-all hover:border-lake-blue/30 hover:text-lake-blue"
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. VALUE PROPOSITION: DEVOPS PILLARS BENTO GRID */}
      <section className="relative max-w-page mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <Badge variant="accent" className="rounded-pill mb-3 px-4 py-1 text-xs uppercase tracking-tight">
            Core Competencies
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-serif font-normal tracking-tight text-off-black mb-3">
            Architected for Scalability & Reliability
          </h2>
          <p className="text-sm text-graphite leading-relaxed">
            Every project and guide is created with industry production standards, security best practices, and clean automated design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl border border-ash/80 bg-card/60 dark:bg-card/40 backdrop-blur-sm p-6 sm:p-7 transition-all duration-300 hover:border-lake-blue/50 hover:shadow-xl hover:shadow-lake-blue/5 overflow-hidden flex flex-col justify-between"
              >
                {/* Subtle Ambient Corner Glow */}
                <div className={`pointer-events-none absolute -top-10 -right-10 size-36 bg-gradient-to-br ${accentColors[pillar.accent as keyof typeof accentColors]} rounded-full blur-2xl group-hover:scale-150 transition-all duration-500`} />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="size-11 rounded-xl bg-lake-blue/10 dark:bg-lake-blue/15 text-lake-blue flex items-center justify-center border border-lake-blue/20 group-hover:scale-105 group-hover:bg-lake-blue group-hover:text-white transition-all duration-300 shadow-sm">
                      <Icon size={22} />
                    </div>
                    <span className="rounded-pill border border-ash bg-parchment/80 dark:bg-[#201f1e] px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-graphite font-medium">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-normal text-off-black mb-2 group-hover:text-lake-blue transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-graphite leading-relaxed mb-5">
                    {pillar.description}
                  </p>
                </div>

                {/* Core Pillar Tags */}
                <div className="relative z-10 pt-4 border-t border-ash/60 flex flex-wrap gap-1.5 mt-auto">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center text-[11px] font-mono px-2.5 py-1 rounded-md bg-parchment/80 dark:bg-ash/25 border border-ash/60 text-smoke group-hover:text-graphite transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. FEATURED PROJECTS SECTION */}
      <section className="relative max-w-page mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8 sm:mb-10 pb-4 border-t border-ash pt-8">
          <div>
            <Badge variant="accent" className="rounded-pill mb-2 px-4 py-1 text-xs uppercase tracking-tight">
              Production Showcase
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal tracking-tight text-off-black">
              Featured DevOps Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-lake-blue uppercase tracking-tight"
          >
            <span>View all 16 projects</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {FEATURED_PROJECTS.map((proj, idx) => (
            <motion.div
              key={proj.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative flex flex-col justify-between rounded-3xl border border-ash bg-parchment p-5 sm:p-6 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-lake-blue opacity-70 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <h3 className="text-lg font-serif font-normal text-off-black group-hover:text-lake-blue transition-colors line-clamp-1">
                    {proj.name}
                  </h3>
                  <span className="shrink-0 rounded-pill px-2.5 py-0.5 text-[10px] uppercase tracking-wider bg-lake-blue/10 text-lake-blue font-medium">
                    {proj.type || "Personal"}
                  </span>
                </div>

                <p className="text-xs text-graphite leading-relaxed line-clamp-3 mb-4">
                  {proj.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {proj.technologies.slice(0, 3).map((tech) => (
                    <Badge key={tech} variant="outline" className="rounded-pill px-2.5 py-0.5 text-[11px]">
                      {tech}
                    </Badge>
                  ))}
                  {proj.technologies.length > 3 && (
                    <Badge variant="secondary" className="rounded-pill px-2 py-0.5 text-[10px]">
                      +{proj.technologies.length - 3}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-ash flex items-center justify-between gap-2 mt-auto">
                <Link
                  href={proj.code || "https://github.com/NotHarshhaa"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-off-black hover:text-lake-blue transition-colors"
                >
                  <Github size={13} />
                  <span>GitHub</span>
                  <ExternalLink size={10} className="opacity-60" />
                </Link>

                {proj.code && (
                  <button
                    type="button"
                    onClick={(e) => handleCopyClone(e, proj.code!, proj.slug)}
                    title="Copy git clone"
                    className="inline-flex items-center gap-1 rounded-pill border border-ash bg-parchment px-2.5 py-1 text-[11px] font-medium text-graphite transition-all hover:bg-periwinkle-mist cursor-pointer"
                  >
                    {copiedSlug === proj.slug ? (
                      <>
                        <Check size={11} className="text-mint" />
                        <span className="text-mint font-medium">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={11} className="opacity-70" />
                        <span>Clone</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. LATEST ARTICLES & TUTORIALS */}
      <section className="relative max-w-page mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8 sm:mb-10 pb-4 border-t border-ash pt-8">
          <div>
            <Badge variant="success" className="rounded-pill mb-2 px-4 py-1 text-xs uppercase tracking-tight">
              Knowledge Base
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal tracking-tight text-off-black">
              Latest Guides & Tutorials
            </h2>
          </div>
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-lake-blue uppercase tracking-tight"
          >
            <span>View all articles</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="space-y-4 sm:space-y-5">
          {displayedPosts.map((post, idx) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              whileHover={{ x: 4 }}
              className="group relative rounded-3xl border border-ash bg-parchment p-5 sm:p-7 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3 text-xs text-smoke">
                    <time dateTime={post.date} className="inline-flex items-center gap-1.5 font-medium">
                      <Calendar size={12} className="text-lake-blue" />
                      {formatDate(post.date)}
                    </time>
                  </div>

                  <Link href={`/blog/${post.slug}`} className="block group/title">
                    <h3 className="text-lg sm:text-xl font-serif font-normal text-off-black group-hover/title:text-lake-blue transition-colors">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="text-xs text-graphite line-clamp-2 leading-relaxed">
                    {post.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {post.tags?.map((tag) => (
                      <Tag key={tag} text={tag} />
                    ))}
                  </div>
                </div>

                <div className="shrink-0 self-start md:self-center">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-pill border border-ash bg-transparent px-4 py-2 text-xs font-medium text-lake-blue uppercase tracking-tight group-hover:bg-lake-blue group-hover:text-parchment transition-all duration-300"
                  >
                    <span>Read Guide</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 5. COMMUNITY CTA SECTION */}
      <section className="relative max-w-page mx-auto px-4 pb-12">
        <div className="relative rounded-2xl border border-ash bg-periwinkle-mist/20 p-8 sm:p-12 text-center overflow-hidden">
          {/* Gradient washes (hidden in dark mode) */}
          <div className="pointer-events-none absolute -top-24 -left-24 size-64 rounded-full bg-lake-blue/10 blur-3xl dark:hidden" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 size-64 rounded-full bg-coral/10 blur-3xl dark:hidden" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <div className="inline-flex size-14 rounded-2xl bg-lake-blue/10 text-lake-blue items-center justify-center mb-2">
              <Sparkles size={26} />
            </div>

            <h2 className="text-2xl sm:text-4xl font-serif font-normal tracking-tight text-off-black">
              Join the ProDevOpsGuy Community
            </h2>

            <p className="text-sm text-graphite leading-relaxed">
              Connect with fellow engineers, star our open-source repositories on GitHub, and stay ahead with real-world DevOps practices.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="rounded-pill shadow-md">
                <Link href={siteMetadata.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <Github size={16} />
                  Star on GitHub
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-pill border-ash">
                <Link href="/about" className="flex items-center gap-2">
                  <span>About ProDevOpsGuy</span>
                  <ArrowRight size={14} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}