'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/components/ui/badge';
import { Github, Globe, File, ExternalLink, Copy, Check } from 'lucide-react';

export interface Project {
  slug: string;
  name: string;
  description: string;
  technologies: string[];
  paper?: string;
  publishedAt: string;
  code?: string;
  document?: string;
  url?: string;
  gambar?: string;
  type?: string;
}

export default function ProjectCardGrid({ project }: { project: Project }) {
  const [copied, setCopied] = useState(false);

  const handleCopyClone = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (!project.code) return;
    const cloneCmd = `git clone ${project.code}.git`;
    try {
      await navigator.clipboard?.writeText(cloneCmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="group relative flex flex-col justify-between rounded-3xl border border-ash bg-parchment p-5 sm:p-6 transition-all duration-200 overflow-hidden h-full">
      {/* Top Accent Bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-lake-blue opacity-70 group-hover:opacity-100 transition-opacity duration-200" />

      <div className="relative z-10 flex flex-col flex-1">
        {/* Top Header: Title & Type Badge */}
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <h3 className="text-base sm:text-lg font-serif font-normal text-off-black group-hover:text-lake-blue transition-colors line-clamp-1">
            {project.name}
          </h3>
          {project.type && (
            <span className="shrink-0 rounded-pill px-2.5 py-0.5 text-[10px] uppercase tracking-wider bg-lake-blue/10 text-lake-blue font-medium">
              {project.type}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-xs text-graphite leading-relaxed line-clamp-3 mb-3.5 flex-1">
          {project.description}
        </p>

        {/* Optional Image */}
        {project.gambar && (
          <div className="relative w-full overflow-hidden rounded-3xl aspect-video mb-3.5">
            <Image
              src={project.gambar}
              alt={project.name}
              fill
              className="object-cover"
            />
          </div>
        )}

        {/* Technologies Pills */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech, index) => (
              <Badge key={index} variant="outline" className="rounded-pill px-2.5 py-0.5 text-[11px]">
                {tech}
              </Badge>
            ))}
            {project.technologies.length > 4 && (
              <Badge variant="secondary" className="rounded-pill px-2 py-0.5 text-[10px]">
                +{project.technologies.length - 4}
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="relative z-10 pt-3 border-t border-ash flex flex-wrap items-center justify-between gap-2 mt-auto">
        <div className="flex items-center gap-1.5 flex-wrap">
          {project.url && (
            <Link href={project.url} target="_blank" rel="noopener noreferrer">
              <Badge variant="default" className="rounded-pill flex gap-1 px-2.5 py-1 text-xs uppercase tracking-tight">
                <Globe size={11} />
                <span>Demo</span>
                <ExternalLink size={9} className="opacity-70" />
              </Badge>
            </Link>
          )}
          {project.code && (
            <Link href={project.code} target="_blank" rel="noopener noreferrer">
              <Badge variant="outline" className="rounded-pill flex gap-1 px-2.5 py-1 text-xs uppercase tracking-tight">
                <Github size={11} />
                <span>Code</span>
                <ExternalLink size={9} className="opacity-70" />
              </Badge>
            </Link>
          )}
          {project.document && (
            <Link href={project.document} target="_blank" rel="noopener noreferrer">
              <Badge variant="secondary" className="rounded-pill flex gap-1 px-2.5 py-1 text-xs uppercase tracking-tight">
                <File size={11} />
                <span>Docs</span>
              </Badge>
            </Link>
          )}
        </div>

        {project.code && (
          <button
            type="button"
            onClick={handleCopyClone}
            title="Copy git clone command"
            className="inline-flex items-center gap-1 rounded-pill border border-ash bg-transparent px-2.5 py-1 text-[11px] font-medium text-graphite transition-transform hover:scale-105 hover:bg-periwinkle-mist cursor-pointer"
          >
            {copied ? (
              <>
                <Check size={11} className="text-emerald-700 dark:text-mint" />
                <span className="text-emerald-700 dark:text-mint font-medium">Copied!</span>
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
    </div>
  );
}