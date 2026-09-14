'use client';

import { Authors, allAuthors } from 'contentlayer/generated';
import { MDXLayoutRenderer } from 'pliny/mdx-components';
import AuthorLayout from '@/layouts/AuthorLayout';
import { coreContent } from 'pliny/utils/contentlayer';
import NumberTicker from '@/components/components/ui/number-ticker';
import { Badge } from '@/components/components/ui/badge';
import siteMetadata from '@/data/siteMetadata';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/components/ui/button';
import {
  Cloud,
  Layers,
  Cpu,
  GitBranch,
  Activity,
  ShieldCheck,
  Terminal,
  Award,
  Sparkles,
  ArrowRight,
  Download,
  Calendar,
  Rocket
} from 'lucide-react';

const ACHIEVEMENTS = [
  { label: "Production Projects", value: 50, suffix: "+", icon: Rocket },
  { label: "Certifications", value: 15, suffix: "+", icon: Award },
  { label: "Articles & Guides", value: 100, suffix: "+", icon: Terminal },
  { label: "Open Source Repos", value: 35, suffix: "+", icon: Sparkles },
];

const TECH_CATEGORIES = [
  {
    title: "Cloud Infrastructure",
    icon: Cloud,
    skills: ["AWS", "Azure", "GCP", "VPC", "EC2", "IAM", "S3"],
  },
  {
    title: "Infrastructure as Code",
    icon: Layers,
    skills: ["Terraform", "Terragrunt", "Ansible", "CloudFormation"],
  },
  {
    title: "Containers & Kubernetes",
    icon: Cpu,
    skills: ["Kubernetes", "EKS", "Docker", "Helm", "Kustomize"],
  },
  {
    title: "CI/CD & GitOps",
    icon: GitBranch,
    skills: ["GitHub Actions", "Jenkins", "ArgoCD", "GitLab CI"],
  },
  {
    title: "Observability & Metrics",
    icon: Activity,
    skills: ["Prometheus", "Grafana", "ELK Stack", "CloudWatch"],
  },
  {
    title: "DevSecOps & Security",
    icon: ShieldCheck,
    skills: ["Trivy", "SonarQube", "OWASP", "Secret Mgmt"],
  },
];

const MILESTONES = [
  {
    year: "2024 - Present",
    title: "Founder & Lead DevOps Engineer",
    description: "Creating open-source production projects, writing in-depth architecture guides, and mentoring engineers globally.",
  },
  {
    year: "2023 - 2024",
    title: "Senior Cloud & Automation Engineer",
    description: "Designed resilient AWS infrastructure, automated multi-region deployments with Terraform, and scaled EKS clusters.",
  },
  {
    year: "2022 - 2023",
    title: "DevOps & Kubernetes Specialist",
    description: "Implemented GitOps with ArgoCD, streamlined container builds, and standardized CI/CD across microservices.",
  },
];

export default function Page() {
  const author = allAuthors.find((p) => p.slug === 'prodevopsguy') as Authors;
  const mainContent = coreContent(author);

  return (
    <AuthorLayout content={mainContent}>
      <div className="space-y-12 sm:space-y-16">
        {/* MDX Biography */}
        <section className="prose prose-sm dark:prose-invert max-w-none prose-headings:font-serif prose-headings:font-normal prose-headings:text-off-black prose-p:text-graphite prose-p:text-sm prose-a:text-lake-blue prose-a:no-underline prose-a:underline-offset-4 hover:prose-a:underline">
          <MDXLayoutRenderer code={author.body.code} />
        </section>

        {/* Achievements Counter Section */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Award className="text-lake-blue size-5" />
            <h3 className="text-xl font-serif font-normal text-off-black tracking-tight">
              Key Achievements & Impact
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {ACHIEVEMENTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.08 }}
                  className="rounded-3xl border border-ash bg-parchment p-4 sm:p-6 text-center transition-all"
                >
                  <div className="inline-flex size-10 rounded-2xl bg-lake-blue/10 text-lake-blue items-center justify-center mb-2">
                    <Icon size={18} />
                  </div>
                  <div className="text-2xl sm:text-3xl font-serif font-normal text-off-black tracking-tight flex items-center justify-center">
                    <NumberTicker value={item.value} />
                    <span>{item.suffix}</span>
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-smoke mt-1 font-medium">
                    {item.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Technical Expertise Bento Grid */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Cpu className="text-lake-blue size-5" />
            <h3 className="text-xl font-serif font-normal text-off-black tracking-tight">
              Technical Ecosystem & Tooling
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {TECH_CATEGORIES.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  className="rounded-3xl border border-ash bg-parchment p-5 transition-all"
                >
                  <div className="flex items-center gap-3 mb-3.5">
                    <div className="size-9 rounded-2xl bg-lake-blue/10 text-lake-blue flex items-center justify-center">
                      <Icon size={18} />
                    </div>
                    <h4 className="font-serif font-normal text-off-black text-sm sm:text-base">
                      {cat.title}
                    </h4>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="rounded-pill px-2.5 py-0.5 text-[11px] border-ash bg-transparent uppercase tracking-tight text-graphite"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Career & Journey Timeline */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Calendar className="text-lake-blue size-5" />
            <h3 className="text-xl font-serif font-normal text-off-black tracking-tight">
              Experience & Milestones
            </h3>
          </div>

          <div className="space-y-4">
            {MILESTONES.map((m, idx) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                className="relative pl-6 border-l-2 border-lake-blue/30 py-1"
              >
                <div className="absolute -left-[7px] top-1.5 size-3 rounded-full bg-lake-blue border-2 bg-parchment" />
                <span className="text-[11px] font-medium uppercase tracking-wider text-lake-blue">
                  {m.year}
                </span>
                <h4 className="text-base sm:text-lg font-serif font-normal text-off-black mt-0.5">
                  {m.title}
                </h4>
                <p className="text-xs text-graphite mt-1 leading-relaxed">
                  {m.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Call to Action Banner */}
        <section className="rounded-3xl border border-ash bg-periwinkle-mist/10 p-6 sm:p-8 text-center">
          <h3 className="text-lg sm:text-xl font-serif font-normal text-off-black mb-2">
            Ready to collaborate or discuss a cloud project?
          </h3>
          <p className="text-xs sm:text-sm text-graphite max-w-md mx-auto mb-5 leading-relaxed">
            Feel free to connect via LinkedIn, check out our GitHub repositories, or send an email directly.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            {siteMetadata.CVUrl && (
              <Button asChild size="lg" className="rounded-pill">
                <Link href={siteMetadata.CVUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 uppercase tracking-tight">
                  <Download size={14} />
                  <span>Download Resume</span>
                </Link>
              </Button>
            )}
            <Button asChild variant="outline" size="lg" className="rounded-pill border-ash">
              <Link href="/projects" className="flex items-center gap-2 uppercase tracking-tight">
                <span>View Projects</span>
                <ArrowRight size={14} />
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </AuthorLayout>
  );
}