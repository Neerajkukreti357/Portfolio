import { Project } from '@/app/constants/appConstants';
import { useReveal } from '@/app/hooks/useReveal';
import { MoveUpRight } from 'lucide-react';
import Image from 'next/image';
import { SiGithub } from 'react-icons/si';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <article
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} group relative min-w-0 overflow-hidden rounded-md border border-timeline-border bg-timeline-card backdrop-blur-sm transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-timeline-border-hover hover:shadow-[0_22px_58px_-20px_var(--glow-cyan)]`}
      style={{ transitionDelay: `${(index % 2) * 90}ms` }}
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-timeline-node">
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          <Image
          src={project.img}
          alt='Project Image'
           width={800}
  height={500}
          />
        </div>
        <span className="absolute left-3 top-3 rounded-[3px] border border-(--glass-border) bg-(--glass-bg) px-2 py-1.5 font-mono text-[10px] text-foreground backdrop-blur-md">
          0{index + 1} / 04
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-wide text-timeline-muted">
          <span className="text-(--accent-cyan)">{project.category}</span>
          <span>{project.year}</span>
        </div>

        <h3 className="mt-2.5 font-display text-2xl font-medium text-timeline-text transition-colors duration-300 group-hover:text-(--accent-cyan)">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-timeline-muted">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-timeline-border bg-timeline-tag px-2.5 py-1 font-mono text-[10px] text-timeline-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-3 border-t border-timeline-border pt-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded px-1 py-1 text-xs font-medium text-timeline-text transition-colors hover:text-(--accent-cyan)"
          >
            Live Demo <MoveUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={project.githubUrl}
            className="inline-flex items-center gap-1.5 rounded px-1 py-1 text-xs font-medium text-timeline-text transition-colors hover:text-(--accent-cyan)"
          >
            GitHub <SiGithub className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}