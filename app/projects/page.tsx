"use client";

import ProjectTabs from '@/components/ProjectTabs'
import allProjects from '@/data/project.json'
import Link from 'next/link'
import siteMetadata from '@/data/siteMetadata'
import { motion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import { Button } from '@/components/components/ui/button'

export default function Projects() {
  return (
    <div className="max-w-page mx-auto">
      <div className="space-y-6 sm:space-y-8 pb-6 sm:pb-8 pt-4 sm:pt-6">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4 sm:gap-6'
        >
          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative text-2xl sm:text-3xl md:text-4xl font-serif font-normal tracking-tight text-off-black leading-[1.1] sm:leading-[1.2]"
            >
              More DevOps Resources
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-sm text-graphite leading-relaxed max-w-2xl"
            >
              Explore our comprehensive collection of DevOps resources, tutorials, and best practices to enhance your skills and streamline your development workflow.
            </motion.p>
          </div>
          
          {/* GitHub Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-lake-blue/20 rounded-3xl blur opacity-25 group-hover:opacity-50 transition-all duration-500"></div>
            <Button 
              asChild
              variant="outline" 
              className="relative rounded-pill border-ash bg-parchment/90 hover:bg-periwinkle-mist/30 transition-all duration-300"
            >
              <Link href={siteMetadata.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 uppercase tracking-tight">
                <FaGithub className="w-5 h-5" />
                <span>View on GitHub</span>
              </Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Live Metrics Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-2"
        >
          {[
            { label: 'Production Projects', value: `${allProjects.length}+`, icon: '🚀' },
            { label: 'Open Source', value: '100%', icon: '⭐' },
            { label: 'Cloud & IaC Tools', value: '15+', icon: '☁️' },
            { label: 'DevOps Guides & Q&A', value: '550+', icon: '📚' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
              className="group relative rounded-3xl border border-ash bg-parchment p-4 sm:p-6 text-center transition-all duration-300 hover:border-lake-blue/30"
            >
              <div className="text-xl sm:text-2xl mb-2">{stat.icon}</div>
              <div className="text-2xl sm:text-3xl font-serif font-normal text-off-black tracking-tight">
                {stat.value}
              </div>
              <div className="text-[11px] uppercase tracking-wider text-smoke mt-1 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Category Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-4 sm:mt-6"
        >
          {['DevOps', 'Cloud Native', 'Automation'].map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              className="group relative"
            >
              <div className="absolute -inset-0.5 bg-lake-blue/20 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-all duration-500"></div>
              <div className="relative p-4 sm:p-6 rounded-3xl bg-parchment/90 border border-ash hover:border-lake-blue/30 transition-all duration-300">
                <h3 className="text-lg sm:text-xl font-serif font-normal text-off-black mb-2 sm:mb-3">
                  {category}
                </h3>
                <p className="text-sm text-graphite leading-relaxed">
                  {index === 0 && 'Master the latest DevOps practices and tools'}
                  {index === 1 && 'Learn cloud-native architecture and deployment'}
                  {index === 2 && 'Explore automation and CI/CD pipelines'}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Project Tabs Section */}
      <div className="relative pt-6">
        <ProjectTabs />
      </div>
    </div>
  )
}