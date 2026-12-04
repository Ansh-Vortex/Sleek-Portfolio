export const githubUsername = "ansh-vortex";

export type SocialProfile = {
  displayName: string;
  avatar: string;
  bio: string;
  website: string;
  alsoHandle?: string;
  location?: string;
  joined?: string;
};

export const socials: {
  name: string;
  url: string;
  handle: string | null;
  profile?: SocialProfile;
}[] = [
  { name: "GitHub", url: "https://github.com/ansh-vortex", handle: "ansh-vortex" },
  {
    name: "Twitter",
    url: "https://x.com/AnshVortex",
    handle: "AnshVortex",
    profile: {
      displayName: "Ansh",
      avatar: "/avatars/twitter.png",
      bio: "16 • fullstack • Open-Source. DM for work/collab",
      website: "https://anshx.tech",
      location: "India",
      joined: "Joined January 2025",
    },
  },
  { name: "LinkedIn", url: "https://linkedin.com", handle: null },
  {
    name: "Discord",
    url: "https://discord.com",
    handle: "anshmaybee",
    profile: {
      displayName: "Anshhh",
      avatar: "/avatars/discord.png",
      bio: "Somewhere between Code & CyberKrime",
      website: "https://anshx.tech",
    },
  },
  {
    name: "Telegram",
    url: "https://t.me/zuckcodes",
    handle: "zuckcodes",
    profile: {
      displayName: "UNREAL",
      avatar: "/avatars/telegram.png",
      bio: "Somewhere b/w Coding & CyberKrime",
      website: "https://anshx.tech",
      alsoHandle: "vortexcode",
    },
  },
];

export const experiences = [
  {
    company: "CognixAI",
    role: "CFO",
    period: "February 2026 – Present",
    logo: "cognix",
    points: [
      "Leading full-stack engineering initiatives, architecting both frontend user experiences and core backend systems to ensure performance and reliability.",
      "Driving key technical and strategic decisions, including high-level architecture designs, infrastructure budgeting, and cloud vendor management.",
      "Developing, scaling, and managing custom CRM tools, API endpoints, and complex third-party service integrations.",
      "Overseeing day-to-day startup operations, coordinating cross-department collaboration, and managing developer workflows.",
    ],
  },
  {
    company: "Open Source Contributor",
    role: "GitHub",
    period: "Ongoing",
    logo: "open-source",
    points: [
      "Contributing bug fixes, features and documentation to open-source projects on GitHub.",
      "Reviewing issues and pull requests, and helping maintainers reproduce and triage bugs.",
      "Building and publishing my own open-source tools and experiments.",
      "Collaborating with developers worldwide and learning from real-world codebases.",
    ],
  },
] as const;

export const skills = [
  "React",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "PostgreSQL",
  "MongoDB",
  "Prisma",
  "GSAP",
  "Three.js",
  "Python",
  "C#",
  "Rust",
  "Git",
  "Docker",
  "Vercel",
  "Cloudflare",
  "Figma",
] as const;

export const projects = [
  {
    title: "Vortex Advance RAT",
    thumbnail: "/projects/vortex-rat.webp",
    description:
      "A Telegram-controlled remote administration tool with 80+ commands and a native Windows builder, in the spirit of Quasar. Free, no signup, no catch.",
    tags: ["Python", "Telegram", "Windows"],
    status: "Open source" as const,
    github: "https://github.com/Ansh-Vortex/Vortex-Advance-RAT",
    live: null,
  },
  {
    title: "Readme Maker",
    thumbnail: "/projects/readme-maker.webp",
    description:
      "The fastest way to create professional README files for GitHub profiles and repositories. Visual editor, AI-powered suggestions and live preview.",
    tags: ["Next.js", "TypeScript", "AI"],
    status: "Live" as const,
    github: "https://github.com/Ansh-Vortex/Readme-Maker",
    live: "https://readme-maker-src.vercel.app/",
  },
  {
    title: "Chess Game Analyzer",
    thumbnail: "/projects/chess-analyzer.webp",
    description:
      "A free game review for chess, like the paid analyzers on Chess.com. Paste a PGN, set the depth and walk through every move with evaluations and arrows.",
    tags: ["JavaScript", "Stockfish", "Chess"],
    status: "Live" as const,
    github: "https://github.com/Ansh-Vortex/Game-Analyzer",
    live: "https://vortex-game-analyzer.onrender.com/",
  },
  {
    title: "Love Lens",
    thumbnail: "/projects/love-lens.webp",
    description:
      "Upload a WhatsApp or Telegram export and discover the story in your chats with someone you love. Privacy first — it runs entirely in your browser.",
    tags: ["React", "TypeScript", "Privacy"],
    status: "Live" as const,
    github: "https://github.com/Ansh-Vortex/LoveLens",
    live: "https://lovee-lens.vercel.app/",
  },
] as const;
