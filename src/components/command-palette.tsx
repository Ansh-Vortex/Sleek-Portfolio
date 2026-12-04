"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Briefcase,
  Check,
  Code,
  Copy,
  CornerDownLeft,
  LayoutDashboard,
  Mail,
  Search,
  X,
} from "lucide-react";
import TechLogo from "@/components/tech-logo";
import { socials } from "@/lib/data";
import { cn } from "@/lib/utils";

type Action = {
  id: string;
  label: string;
  icon: React.ReactNode;
  shortcut: string;
  run: () => void;
};

type Group = { label: string; actions: Action[] };

const noopSubscribe = () => () => {};
const iconClass = "size-4 shrink-0 text-[var(--muted)]";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function openUrl(url: string) {
  if (url.startsWith("http")) window.open(url, "_blank", "noopener,noreferrer");
  else window.location.href = url;
}

const socialUrl = (name: string) => socials.find((s) => s.name === name)?.url ?? "#";

function isEditable(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  return !!el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const isApple = useSyncExternalStore(
    noopSubscribe,
    () => /Mac|iPhone|iPad|iPod/.test(navigator.platform),
    () => true,
  );
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const copyLink = () => {
    navigator.clipboard?.writeText(window.location.origin + window.location.pathname);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const groups: Group[] = [
    {
      label: "Sections",
      actions: [
        { id: "experience", label: "Experience", icon: <Briefcase className={iconClass} strokeWidth={1.75} />, shortcut: "E", run: () => scrollToSection("experience") },
        { id: "skills", label: "Skills", icon: <BookOpen className={iconClass} strokeWidth={1.75} />, shortcut: "S", run: () => scrollToSection("skills") },
        { id: "projects", label: "Projects", icon: <Code className={iconClass} strokeWidth={1.75} />, shortcut: "P", run: () => scrollToSection("projects") },
        { id: "github", label: "GitHub", icon: <TechLogo name="GitHub" size={16} colored />, shortcut: "G", run: () => openUrl(socialUrl("GitHub")) },
      ],
    },
    {
      label: "General",
      actions: [
        { id: "copy", label: copied ? "Link copied" : "Copy Link", icon: copied ? <Check className={iconClass} strokeWidth={1.75} /> : <Copy className={iconClass} strokeWidth={1.75} />, shortcut: "C", run: copyLink },
        { id: "email", label: "Email", icon: <Mail className={iconClass} strokeWidth={1.75} />, shortcut: "M", run: () => openUrl("mailto:hello@example.com") },      ],
    },
    {
      label: "Socials",
      actions: [
        { id: "twitter", label: "Twitter", icon: <TechLogo name="Twitter" size={16} colored />, shortcut: "X", run: () => openUrl(socialUrl("Twitter")) },
        { id: "linkedin", label: "LinkedIn", icon: <TechLogo name="LinkedIn" size={16} colored />, shortcut: "L", run: () => openUrl(socialUrl("LinkedIn")) },
        { id: "discord", label: "Discord", icon: <TechLogo name="Discord" size={16} colored />, shortcut: "D", run: () => openUrl(socialUrl("Discord")) },
        { id: "telegram", label: "Telegram", icon: <TechLogo name="Telegram" size={16} colored />, shortcut: "T", run: () => openUrl(socialUrl("Telegram")) },
      ],
    },
  ];

  const q = query.trim().toLowerCase();
  const visibleGroups = groups
    .map((g) => ({ ...g, actions: g.actions.filter((a) => a.label.toLowerCase().includes(q)) }))
    .filter((g) => g.actions.length > 0);
  const flat = visibleGroups.flatMap((g) => g.actions);
  const allActions = groups.flatMap((g) => g.actions);

  const latest = useRef({ flat, allActions, active, open });
  useEffect(() => {
    latest.current = { flat, allActions, active, open };
  });

  function show() {
    setQuery("");
    setActive(0);
    setOpen(true);
  }

  function run(action: Action) {
    if (action.id !== "copy") setOpen(false);
    action.run();
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const { flat, allActions, active, open } = latest.current;

      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (open) setOpen(false);
        else show();
        return;
      }

      if (open) {
        if (e.key === "Escape") {
          e.preventDefault();
          setOpen(false);
        } else if (e.key === "ArrowDown" && flat.length) {
          e.preventDefault();
          setActive((a) => (a + 1) % flat.length);
        } else if (e.key === "ArrowUp" && flat.length) {
          e.preventDefault();
          setActive((a) => (a - 1 + flat.length) % flat.length);
        } else if (e.key === "Enter" && flat[active]) {
          e.preventDefault();
          run(flat[active]);
        }
        return;
      }

      if (e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey && !isEditable(e.target)) {
        const action = allActions.find((a) => a.shortcut === e.key.toUpperCase());
        if (action) {
          e.preventDefault();
          action.run();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    itemRefs.current[active]?.scrollIntoView({ block: "nearest" });
  }, [active]);

  let index = -1;

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-label="Open navigation menu"
        className="group relative cursor-pointer outline-none transition-transform duration-300 active:scale-95"
      >
        <span className="pointer-events-none absolute -inset-[4px] rounded-[8px] border border-[rgb(var(--line)/0.08)] transition-colors duration-300 group-hover:border-[rgb(var(--line)/0.14)]" />
        <span className="relative flex items-center gap-1.5 rounded-[5px] border border-[rgb(var(--line)/0.08)] bg-[var(--surface-2)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--muted)] shadow-sm shadow-black/20 transition-colors duration-300 hover:bg-[rgb(var(--line)/0.06)] hover:text-[var(--text)]">
          <span className="mt-[0.5px] leading-none">{isApple ? "⌘" : "Ctrl"}</span>
          <span className="mt-[0.5px] leading-none">K</span>
        </span>
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                key="palette"
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                onMouseDown={(e) => {
                  if (e.target === e.currentTarget) setOpen(false);
                }}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="palette-title"
                  className="flex max-h-[min(440px,calc(100vh-4rem))] w-full max-w-[486px] flex-col overflow-hidden rounded-[10px] border border-[rgb(var(--line)/0.1)] bg-[var(--surface)] shadow-2xl"
                  initial={{ opacity: 0, scale: 0.98, y: 4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: 4 }}
                  transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-start justify-between gap-3 border-b border-[rgb(var(--line)/0.08)] px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex size-[34px] items-center justify-center rounded-lg bg-[rgb(var(--line)/0.06)]">
                        <LayoutDashboard className="size-5 text-[var(--muted)]" strokeWidth={1.75} />
                      </span>
                      <div>
                        <h3 id="palette-title" className="text-sm font-semibold text-[var(--text)]">
                          Navigation Menu
                        </h3>
                        <p className="text-xs text-[var(--muted)]">Quickly jump to sections or actions</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Close"
                      className="rounded-md p-1 text-[var(--muted)] transition-colors hover:bg-[rgb(var(--line)/0.06)] hover:text-[var(--text)]"
                    >
                      <X className="size-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 border-b border-[rgb(var(--line)/0.08)] px-3">
                    <Search className="size-4 shrink-0 opacity-50" />
                    <input
                      ref={inputRef}
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setActive(0);
                      }}
                      placeholder="Search for actions..."
                      aria-label="Search for actions"
                      className="h-[46px] w-full bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
                    />
                  </div>

                  <div className="min-h-0 flex-1 overflow-y-auto p-2">
                    {flat.length === 0 && (
                      <p className="py-8 text-center text-sm text-[var(--muted)]">No results found</p>
                    )}
                    {visibleGroups.map((group, gi) => (
                      <div key={group.label} className={cn(gi > 0 && "mt-1 border-t border-[rgb(var(--line)/0.06)] pt-1")}>
                        <div className="px-2 py-1.5 text-xs font-medium text-[var(--muted)]">{group.label}</div>
                        {group.actions.map((action) => {
                          index += 1;
                          const i = index;
                          return (
                            <button
                              key={action.id}
                              ref={(node) => {
                                itemRefs.current[i] = node;
                              }}
                              type="button"
                              onMouseMove={() => setActive(i)}
                              onClick={() => run(action)}
                              className={cn(
                                "flex h-[42px] w-full items-center gap-2 rounded-md px-2 text-left text-sm text-[var(--text)]",
                                i === active && "bg-[rgb(var(--line)/0.06)]",
                              )}
                            >
                              {action.icon}
                              <span>{action.label}</span>
                              <span className="ml-auto rounded bg-[rgb(var(--line)/0.06)] px-1.5 py-0.5 font-mono text-[10px] tracking-widest text-[var(--muted)]">
                                shift + {action.shortcut}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-[rgb(var(--line)/0.08)] bg-[var(--surface-2)] px-4 py-2.5 text-[10px] text-[var(--muted)]">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <ArrowUp className="size-3" />
                        <ArrowDown className="size-3" />
                        to navigate
                      </span>
                      <span className="flex items-center gap-1">
                        <CornerDownLeft className="size-3" />
                        to select
                      </span>
                    </div>
                    <span>
                      <span className="font-mono">esc</span> to close
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
