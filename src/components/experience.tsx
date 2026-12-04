"use client";

import { Fragment, useState } from "react";
import { ChevronUp, GitPullRequest } from "lucide-react";
import { experiences } from "@/lib/data";
import { cn } from "@/lib/utils";
import Rule from "./rule";
import Section from "./section";

function CognixLogo() {
  const rays = Array.from({ length: 15 }, (_, i) => 45 + i * 19);
  return (
    <svg viewBox="0 0 40 40" className="size-8" aria-hidden>
      {rays.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = 20 + Math.cos(rad) * 6;
        const y1 = 20 + Math.sin(rad) * 6;
        const x2 = 20 + Math.cos(rad) * 15;
        const y2 = 20 + Math.sin(rad) * 15;
        return (
          <line
            key={deg}
            x1={x1.toFixed(2)}
            y1={y1.toFixed(2)}
            x2={x2.toFixed(2)}
            y2={y2.toFixed(2)}
            stroke="#22c55e"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

function Logo({ kind }: { kind: string }) {
  if (kind === "cognix") {
    return (
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-[rgb(var(--line)/0.1)] bg-[var(--surface)]">
        <CognixLogo />
      </span>
    );
  }
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[var(--text)]">
      <GitPullRequest className="size-5 text-[var(--bg)]" strokeWidth={1.75} />
    </span>
  );
}

function Item({ exp, index }: { exp: (typeof experiences)[number]; index: number }) {
  const [open, setOpen] = useState(false);
  const panelId = `experience-panel-${index}`;

  return (
    <div>
      <div className="flex items-center justify-between gap-4 pb-4">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <Logo kind={exp.logo} />
          <div className="min-w-0">
            <p className="text-[16px] font-semibold leading-[22px] text-[var(--text)]">{exp.company}</p>
            <p className="mt-0.5 text-[13px] leading-4 text-[var(--muted)]">{exp.role}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <p className="hidden text-[13px] text-[var(--muted)] tabular-nums sm:block">{exp.period}</p>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? `Collapse ${exp.company}` : `Expand ${exp.company}`}
            className="flex size-7 items-center justify-center rounded-md text-[var(--text-2)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
          >
            <ChevronUp
              className={cn("size-4 transition-transform duration-200", !open && "rotate-180")}
              strokeWidth={2}
            />
          </button>
        </div>
      </div>
      <p className="-mt-2 mb-3 text-[12px] text-[var(--muted)] tabular-nums sm:hidden">{exp.period}</p>

      <div
        id={panelId}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <ul className="space-y-3 border-t border-[rgb(var(--line)/0.08)] pt-5">
            {exp.points.map((point) => (
              <li key={point} className="flex gap-4 text-[14px] leading-[22.75px] font-medium text-[var(--text-2)]">
                <span aria-hidden className="mt-[9px] size-[5px] shrink-0 bg-[#3b82f6]" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experiences.map((exp, i) => (
        <Fragment key={exp.company}>
          {i > 0 && (
            <div className="my-8">
              <Rule />
            </div>
          )}
          <Item exp={exp} index={i} />
        </Fragment>
      ))}
    </Section>
  );
}
