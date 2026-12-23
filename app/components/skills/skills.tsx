'use client'
import {
  Code,
} from 'lucide-react';
import { useReveal } from '@/app/hooks/useReveal';
import { MySkills } from '@/app/constants/appConstants';
import { useInView } from '@/app/hooks/useInView';
import { iconMap, ProficiencyRow, SkillBadge } from '../ui';


export function Skills() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const { ref: barRef, inView } = useInView<HTMLDivElement>();

  return (
    <section id="skills" className="relative py-10 sm:py-15">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end`}>
          <div>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-accent-cyan">Toolkit</span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
              Technologies I <span className="text-gradient">love</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            The stack I use as a frontend developer to build fast, responsive web and mobile apps.
          </p>
        </div>

        <div className={`reveal ${visible ? 'is-visible' : ''} mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8`}>
          {MySkills.map((s, i) => (
            <SkillBadge key={s.name} name={s.name} icon={iconMap[s.icon] ?? Code} delay={i * 50} />
          ))}
        </div>

        <div ref={barRef} className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
              Fluency <span className="text-gradient">breakdown</span>
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A quick look at where I sit on each tool — measured by years of shipping production work,
              not tutorials.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Front-End', 'Animation', 'Tooling'].map((t) => (
                <span key={t} className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-2">
              {MySkills.map((s, i) => (
                <ProficiencyRow key={s.name} skill={s} start={inView} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
