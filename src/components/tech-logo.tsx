import Image from "next/image";
import { cn } from "@/lib/utils";

const files: Record<string, string> = {
  React: "react",
  "Next.js": "nextjs",
  "Node.js": "nodejs",
  JavaScript: "javascript",
  GSAP: "gsap",
  "Three.js": "threejs",
  Cloudflare: "cloudflare",
  Vercel: "vercel",
  Prisma: "prisma",
  "C#": "csharp",
  Rust: "rust",
  PostgreSQL: "postgresql",
  MongoDB: "mongodb",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwindcss",
  Express: "express",
  Python: "python",
  Git: "git",
  Docker: "docker",
  Figma: "figma",
  Go: "go",
  Storybook: "storybook",
  Redis: "redis",
  "GitHub API": "github",
  GitHub: "github",
  Twitter: "x",
  LinkedIn: "linkedin",
  Discord: "discord",
  Telegram: "telegram",
};

// Monochrome dark logos that disappear on a dark background — invert them there.
const invertInDark = new Set([
  "GitHub",
  "GitHub API",
  "Twitter",
  "Next.js",
  "Vercel",
  "Express",
  "Rust",
]);

export function hasLogo(name: string) {
  return name in files;
}

export default function TechLogo({
  name,
  size = 14,
  colored = false,
  className,
}: {
  name: string;
  size?: number;
  colored?: boolean;
  className?: string;
}) {
  const file = files[name];
  if (!file) return null;
  return (
    <Image
      src={`/logos/${file}.svg`}
      alt=""
      width={size}
      height={size}
      unoptimized
      style={{ width: size, height: size }}
      className={cn(
        "shrink-0 object-contain",
        invertInDark.has(name) && "dark:invert",
        !colored &&
          "grayscale opacity-70 transition-[filter,opacity] duration-150 group-hover:grayscale-0 group-hover:opacity-100",
        className,
      )}
    />
  );
}
