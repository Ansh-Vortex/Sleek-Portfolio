import { CodeXml } from "lucide-react";
import { cn } from "@/lib/utils";
import TechLogo, { hasLogo } from "./tech-logo";

const sizes = {
  md: { tile: "h-10 px-3 rounded-[8px]", logo: 18 },
  sm: { tile: "h-7 px-2 rounded-[6px]", logo: 14 },
};

const tileClass =
  "flex items-center border border-dashed border-[rgb(var(--line)/0.18)] bg-[var(--surface)] outline-none transition-colors duration-150 hover:border-[rgb(var(--line)/0.35)] focus-visible:border-[rgb(var(--line)/0.35)]";

function Logo({ name, size }: { name: string; size: number }) {
  return hasLogo(name) ? (
    <TechLogo name={name} size={size} colored />
  ) : (
    <CodeXml className="shrink-0 text-[var(--muted)]" style={{ width: size, height: size }} strokeWidth={1.5} />
  );
}

export default function TechBadge({
  name,
  size = "md",
  focusable = true,
  showName = false,
}: {
  name: string;
  size?: keyof typeof sizes;
  focusable?: boolean;
  showName?: boolean;
}) {
  const s = sizes[size];

  if (showName) {
    return (
      <li className="list-none">
        <span className={cn(tileClass, s.tile, "gap-1.5 text-[12px] text-[var(--text-2)]")}>
          <Logo name={name} size={s.logo} />
          {name}
        </span>
      </li>
    );
  }

  return (
    <li className="group/badge relative list-none">
      <span
        role="img"
        tabIndex={focusable ? 0 : undefined}
        aria-label={name}
        className={cn(tileClass, s.tile)}
      >
        <Logo name={name} size={s.logo} />
      </span>
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-[var(--text)] px-2 py-1 text-[12px] text-[var(--bg)] opacity-0 transition-[opacity,transform] duration-150 group-hover/badge:translate-y-0 group-hover/badge:opacity-100 group-focus-within/badge:translate-y-0 group-focus-within/badge:opacity-100"
      >
        {name}
      </span>
    </li>
  );
}
