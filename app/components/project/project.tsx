'use client'

import { projects } from '@/app/constants/appConstants';
import { useReveal } from '@/app/hooks/useReveal';
import { ProjectCard } from '@/app/components/ui';

export function Projects() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section id="projects" className="relative py-10 sm:py-15">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end`}
        >
          <div>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-(--accent-cyan)">
              Selected Work
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
              Projects that <span className="text-gradient">push pixels</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            A selection of recent work spanning dashboards, commerce, media and developer tooling.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>

        <p className="mt-6 font-mono text-[11px] leading-relaxed text-muted-foreground">
          {`These are concept previews. Replace them with live builds and repositories when you're ready.`}
        </p>
      </div>
    </section>
  );
}