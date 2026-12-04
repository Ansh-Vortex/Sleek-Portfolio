"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import TechLogo from "./tech-logo";

const rainbow = "bg-[linear-gradient(90deg,#f87171,#fb923c,#facc15,#4ade80,#60a5fa,#a78bfa)]";

export default function GitHubStars({ href }: { href: string }) {
  const [spinning, setSpinning] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function spin() {
    clearTimeout(timer.current);
    setSpinning(true);
    timer.current = setTimeout(() => setSpinning(false), 1400);
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onPointerDown={spin}
      onClick={spin}
      aria-label="GitHub profile"
      className="group relative inline-flex h-8 items-center gap-2 rounded-lg border border-[rgb(var(--line)/0.1)] bg-[var(--surface)] px-2.5 text-[13px] font-semibold text-[var(--text)] shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-transform duration-150 active:scale-[0.97]"
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-3 -bottom-2.5 -z-10 h-5 opacity-25 blur-lg transition-opacity duration-300 group-hover:opacity-50",
          rainbow,
        )}
      />
      <span
        aria-hidden
        className={cn("pointer-events-none absolute inset-x-1.5 -bottom-px h-px", rainbow)}
      />
      <span
        aria-hidden
        className={cn(
          "rainbow-ring pointer-events-none absolute -inset-px rounded-lg transition-opacity duration-300",
          spinning ? "opacity-100" : "opacity-0",
        )}
      >
        <span className="rainbow-spinner absolute top-1/2 left-1/2 aspect-square w-[200%] -translate-x-1/2 -translate-y-1/2 animate-spin [animation-duration:900ms] motion-reduce:animate-none" />
      </span>
      <TechLogo name="GitHub" size={14} colored />
      GitHub
    </a>
  );
}
