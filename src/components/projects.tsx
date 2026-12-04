"use client";

import Image from "next/image";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import { projects } from "@/lib/data";
import Section from "./section";

function GitHubMark() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {projects.map((project) => (
          <div
            key={project.title}
            className="group flex flex-col rounded-xl bg-[var(--surface)] border border-[rgb(var(--line)/0.1)] overflow-hidden transition-colors duration-150 hover:border-[rgb(var(--line)/0.18)]"
          >
            <div className="relative w-full aspect-[800/387] border-b border-[rgb(var(--line)/0.1)] overflow-hidden bg-[var(--bg)]">
              <Image
                src={project.thumbnail}
                alt={`${project.title} preview`}
                fill
                sizes="(min-width: 640px) 25vw, 92vw"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col p-4">
              <h3 className="text-[18px] font-semibold text-[var(--text)] leading-tight">
                {project.title}
              </h3>

              <p className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-[#30a46c]">
                <CircleCheck className="size-3.5" strokeWidth={2} />
                {project.status}
              </p>

              <p className="mt-2.5 text-[14px] text-[var(--text-2)] leading-[1.6]">
                {project.description}
              </p>

              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-[rgb(var(--line)/0.1)] bg-[var(--surface-2)] px-2.5 py-0.5 text-[12px] text-[var(--text-2)]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-8 rounded-lg bg-[var(--text)] px-3 text-[13px] font-medium text-[var(--bg)] transition-opacity duration-150 hover:opacity-90"
                >
                  <GitHubMark />
                  GitHub
                </a>
                {project.live && (
                  <div className="relative">
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -inset-x-1 -bottom-2 h-6 rounded-full bg-[linear-gradient(90deg,#60a5fa,#e879f9,#fb923c)] opacity-55 blur-lg transition-opacity duration-300 group-hover:opacity-80"
                    />
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative inline-flex items-center gap-1.5 h-8 rounded-lg border border-[rgb(var(--line)/0.12)] bg-[var(--surface)] px-3 text-[13px] font-medium text-[var(--text)] transition-colors duration-150 hover:bg-[var(--surface-2)]"
                    >
                      Live
                      <ArrowUpRight className="size-3.5 text-[var(--muted)]" strokeWidth={1.75} />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
