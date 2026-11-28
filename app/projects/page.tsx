"use client";

import ProjectTabs from '@/components/ProjectTabs'
import allProjects from '@/data/project.json'
import Link from 'next/link'
import siteMetadata from '@/data/siteMetadata'
import { FaGithub } from 'react-icons/fa'
import { Button } from '@/components/components/ui/button'

export default function Projects() {
  return (
    <div className="space-y-6 sm:space-y-8 pb-6 sm:pb-8 pt-4 sm:pt-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 sm:gap-6 border-t border-ash pt-6">
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-serif font-normal tracking-tight text-off-black leading-[1.15]">
            DevOps &amp; Cloud <span className="text-lake-blue">Projects</span>
          </h1>
          <p className="text-sm text-graphite leading-relaxed max-w-2xl">
            Explore our comprehensive collection of DevOps resources, tutorials, and production blueprints to enhance your skills and streamline your workflow.
          </p>
        </div>

        <Button
          asChild
          variant="outline"
          className="rounded-pill border-ash bg-parchment hover:bg-periwinkle-mist/30 transition-colors shrink-0"
        >
          <Link href={siteMetadata.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 uppercase tracking-tight">
            <FaGithub className="w-4 h-4" />
            <span>View on GitHub</span>
          </Link>
        </Button>
      </div>

      {/* Live Metrics Stats Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {[
          { label: 'Production Projects', value: `${allProjects.length}+`, icon: '🚀' },
          { label: 'Open Source', value: '100%', icon: '⭐' },
          { label: 'Cloud & IaC Tools', value: '15+', icon: '☁️' },
          { label: 'DevOps Guides & Q&A', value: '550+', icon: '📚' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-3xl border border-ash bg-parchment p-4 sm:p-6 text-center transition-colors duration-200 hover:border-lake-blue/40"
          >
            <div className="text-xl sm:text-2xl mb-1.5" aria-hidden="true">{stat.icon}</div>
            <div className="text-2xl sm:text-3xl font-serif font-normal text-off-black tracking-tight tabular-nums">
              {stat.value}
            </div>
            <div className="text-[11px] uppercase tracking-wider text-smoke mt-1 font-medium">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {[
          { title: 'DevOps', desc: 'Master the latest DevOps practices and tools' },
          { title: 'Cloud Native', desc: 'Learn cloud-native architecture and deployment' },
          { title: 'Automation', desc: 'Explore automation and CI/CD pipelines' },
        ].map((category) => (
          <div
            key={category.title}
            className="p-5 sm:p-6 rounded-3xl bg-parchment border border-ash hover:border-lake-blue/40 transition-colors duration-200"
          >
            <h2 className="text-lg sm:text-xl font-serif font-normal text-off-black mb-2">
              {category.title}
            </h2>
            <p className="text-sm text-graphite leading-relaxed">
              {category.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Project Tabs Section */}
      <div className="pt-2">
        <ProjectTabs />
      </div>
    </div>
  )
}
