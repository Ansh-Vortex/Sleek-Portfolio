import { Heart } from "lucide-react";
import Rule from "./rule";
import ViewCounter from "./view-counter";

export default function Footer() {
  return (
    <footer className="mt-20">
      <Rule />
      <div className="py-10">
        <p className="text-[26px] leading-tight font-medium text-[var(--text)]">Ansh Gupta</p>
        <p className="mt-1 text-[16px] text-[var(--text-2)]">
          CFO at <span className="font-medium text-[var(--text)]">CognixAI</span> &amp; building the{" "}
          <em className="font-serif text-[18px]">future</em> <span aria-hidden>✧</span>.
        </p>
        <p className="mt-2 text-[14px] text-[var(--muted)]">
          Check out my website:{" "}
          <a
            href="https://anshx.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-2)] underline underline-offset-2 transition-colors duration-150 hover:text-[var(--text)]"
          >
            anshx.tech
          </a>
        </p>

        <a
          href="https://cal.com/ansh-gupta-rdptud/15min"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex h-10 items-center rounded-[10px] border-2 border-[#a5b4fc] bg-[var(--surface)] px-4 text-[14px] font-medium text-[var(--text)] shadow-[0_0_0_3px_rgba(165,180,252,0.25)] transition-colors duration-150 hover:border-[#818cf8] hover:bg-[#f8f8ff]"
        >
          Schedule a Meeting
        </a>

        <div className="mt-16 flex items-end justify-between gap-4">
          <ViewCounter />
          <div className="ml-auto flex flex-col items-end gap-1 text-right">
            <p className="flex items-center gap-1.5 text-[14px] text-[var(--text-2)]">
              Made with <Heart className="size-3.5 text-[var(--muted)]" strokeWidth={1.75} aria-label="love" />
            </p>
            <p className="text-[13px] text-[var(--muted)]">© 2026 Ansh Gupta</p>
          </div>
        </div>
      </div>
      <Rule />
    </footer>
  );
}
