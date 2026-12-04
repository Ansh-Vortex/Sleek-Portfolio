import { PhoneCall } from "lucide-react";

function DottedArrow() {
  const dots = [
    [3, 8],
    [6, 8],
    [9, 8],
    [12, 8],
    [9.5, 5],
    [7, 2.5],
    [9.5, 11],
    [7, 13.5],
  ];
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden>
      {dots.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.15" fill="currentColor" />
      ))}
    </svg>
  );
}

export default function BookCallButton({ href }: { href: string }) {
  return (
    <a
      href={href}
      aria-label="Book a call"
      className="group relative inline-flex h-9 w-[140px] items-center rounded-full border-2 border-[rgb(var(--line)/0.25)] bg-[var(--text)] shadow-[0_8px_18px_-8px_rgba(0,0,0,0.5)] outline-none transition-transform duration-150 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[var(--text)]/30 focus-visible:ring-offset-2"
    >
      <span
        aria-hidden
        className="absolute top-[3px] bottom-[3px] left-[3px] w-[50px] rounded-full bg-gradient-to-b from-[var(--surface)] to-[var(--surface-2)] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-2px_4px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.4)] transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-[calc(100%-6px)] group-focus-visible:w-[calc(100%-6px)] motion-reduce:transition-none"
      >
        <span className="absolute inset-0 flex items-center justify-center text-[var(--text)] transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0">
          <DottedArrow />
        </span>
        <span className="absolute inset-0 flex items-center justify-center text-[var(--text)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-hover:delay-100 group-focus-visible:opacity-100">
          <PhoneCall className="size-[15px]" strokeWidth={1.75} />
        </span>
      </span>
      <span
        aria-hidden
        className="absolute inset-y-0 right-0 left-[53px] flex items-center justify-center text-[13px] font-medium text-[var(--bg)] transition-opacity duration-150 group-hover:opacity-0 group-focus-visible:opacity-0"
      >
        Book a call
      </span>
    </a>
  );
}
