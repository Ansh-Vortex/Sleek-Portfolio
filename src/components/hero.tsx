"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { socials } from "@/lib/data";
import TechLogo from "@/components/tech-logo";
import CommandPalette from "@/components/command-palette";
import BookCallButton from "@/components/book-call-button";
import Rule from "@/components/rule";
import SocialCard from "@/components/social-card";
import type { GitHubProfile } from "@/lib/github";

const ease = [0.22, 1, 0.36, 1] as const;

function Term({ children, logo }: { children: string; logo?: boolean }) {
  return (
    <span className="group whitespace-nowrap text-[var(--text)]">
      {logo && (
        <TechLogo name={children} size={15} colored className="inline-block mr-1.5 align-[-2px]" />
      )}
      {children}
    </span>
  );
}

function Scribble({ children }: { children: string }) {
  return (
    <span className="relative inline-block whitespace-nowrap text-[var(--text)]">
      {children}
      <svg
        aria-hidden
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1.5 -left-[2%] h-2.5 w-[104%] text-[var(--muted)]"
      >
        <path
          d="M2 7.5C40 4 95 3 150 4.2C168 4.6 184 5.6 198 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M20 10C70 7.6 130 7.2 186 8.6"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

export default function Hero({ github }: { github: GitHubProfile | null }) {
  return (
    <section>
      <Rule />
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease }}
      >
        <div className="flex items-center gap-3.5 pt-6 pb-4 sm:gap-6 sm:pt-10 sm:pb-6">
          <div className="size-[72px] shrink-0 rounded-xl border border-[rgb(var(--line)/0.1)] bg-[var(--surface)] p-1 sm:size-[102px]">
            {github?.avatarUrl ? (
              <Image
                src={github.avatarUrl}
                alt={github.name ?? "Ansh Gupta"}
                width={188}
                height={188}
                loading="eager"
                className="size-full rounded-lg object-cover"
              />
            ) : (
              <div className="flex size-full items-center justify-center rounded-lg bg-[var(--surface-2)] text-[22px] font-medium text-[var(--text-2)] sm:text-[28px]">
                AG
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-1 items-start justify-between">
            <div className="flex min-w-0 flex-col pr-1">
              <h1 className="flex items-center gap-2 font-serif text-[22px] leading-[1.25] text-[var(--text)] sm:text-4xl">
                Ansh Gupta
                <span className="size-2 shrink-0 rounded-full bg-[#30a46c]" title="Available for work" />
              </h1>
              <p className="mt-0.5 font-serif text-base text-[var(--text-2)] sm:mt-1 sm:text-xl">
                16y · cs · dsa
              </p>
            </div>
            <div className="shrink-0 pt-2 pr-1">
              <CommandPalette />
            </div>
          </div>
        </div>

        <p className="mt-4 text-[15px] leading-[27px] text-[var(--muted)] sm:text-base">
          I&apos;m a <Scribble>Full stack developer</Scribble> building web applications
          with <Term logo>React</Term>, <Term logo>Next.js</Term> and{" "}
          <Term logo>Node.js</Term>, backed by <Term logo>PostgreSQL</Term> and{" "}
          <Term logo>MongoDB</Term>. I also write <Term logo>Python</Term>{" "}
          automation to take the busywork out of my day, and build cybersecurity
          tools in <Term logo>C#</Term> and <Term logo>Rust</Term> — from remote
          administration to red-team tooling.
        </p>

        <div className="mt-5">
          <BookCallButton href="https://cal.com/ansh-gupta-rdptud/15min" />
        </div>

        <p className="mt-8 mb-4 text-[14px] text-[var(--muted)]">
          Here are my <span className="font-medium text-[var(--text)]">socials</span>
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          {socials.map((social) => (
            <div key={social.name} className="group/social relative">
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[30px] items-center gap-1.5 text-[13px] font-medium text-[var(--text-2)] transition-colors duration-150 hover:text-[var(--text)]"
              >
                <TechLogo name={social.name} size={14} colored />
                {social.name}
              </a>
              {social.handle && (
                <div className="invisible absolute bottom-full left-0 z-30 hidden -translate-y-1 pb-2 opacity-0 transition-[opacity,transform,visibility] duration-150 group-focus-within/social:visible group-focus-within/social:translate-y-0 group-focus-within/social:opacity-100 group-hover/social:visible group-hover/social:translate-y-0 group-hover/social:opacity-100 sm:block">
                  <div className="overflow-hidden rounded-2xl border border-[rgb(var(--line)/0.1)] bg-[var(--surface)] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.18)]">
                    <SocialCard
                      network={social.name}
                      handle={social.handle}
                      profile={social.profile}
                      github={github}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
