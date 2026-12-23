import {
  Atom,
  Braces,
  Code,
  Hexagon,
  Palette,
  Triangle,
  Wind,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';


export const iconMap: Record<string, LucideIcon> = {
  Code,
  Palette,
  Braces,
  Atom,
  Triangle,
  Smartphone,
  Wind,
  Hexagon,
};

export default function ProficiencyRow({ skill, start, index }: { skill: { name: string; icon: string; level: number }; start: boolean; index: number }) {
  const Icon = iconMap[skill.icon] ?? Code;
  return (
    <div className="group rounded-xl border border-line bg-surface p-3.5 transition-colors duration-300 hover:border-line-hover">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent-violet/20 to-accent-cyan/20 text-foreground">
            <Icon className="h-4 w-4" />
          </span>
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-foreground/80">{skill.name}</span>
        </div>
        <span className="font-mono text-xs tabular-nums text-accent-cyan">{skill.level}%</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-track">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent-violet to-accent-cyan transition-[width] duration-[1400ms] ease-out"
          style={{
            width: start ? `${skill.level}%` : '0%',
            transitionDelay: `${index * 90}ms`,
          }}
        />
      </div>
    </div>
  );
}