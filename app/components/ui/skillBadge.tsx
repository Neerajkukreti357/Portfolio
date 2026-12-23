import { LucideIcon } from "lucide-react";

export default function SkillBadge({ name, icon: Icon, delay }: { name: string; icon: LucideIcon; delay: number }) {
  return (
    <div
      className="group relative flex flex-col items-center gap-2.5 rounded-xl border border-line bg-surface px-4 py-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-cyan/40 hover:bg-surface-hover"
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="absolute -inset-px rounded-xl bg-gradient-to-br from-accent-violet/0 via-accent-violet/0 to-accent-cyan/0 opacity-0 blur-sm transition-opacity duration-300 group-hover:opacity-100 group-hover:from-accent-violet/20 group-hover:to-accent-cyan/20" />
      <span className="relative flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-accent-violet/25 to-accent-cyan/25 text-foreground transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
        <Icon className="h-5 w-5" />
      </span>
      <span className="relative font-mono text-[11px] font-medium uppercase tracking-wider text-foreground/70">
        {name}
      </span>
    </div>
  );
}