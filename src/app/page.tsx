import Hero from "@/components/hero";
import Experience from "@/components/experience";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Footer from "@/components/footer";
import GitHubStars from "@/components/github-stars";
import GitHubActivity from "@/components/github-activity";
import { githubUsername } from "@/lib/data";
import { getGitHubProfile } from "@/lib/github";

export default async function Home() {
  const github = await getGitHubProfile(githubUsername);

  return (
    <main className="relative min-h-screen overflow-x-clip">
      <div className="relative z-20 mx-auto flex w-[92vw] justify-end pt-5 sm:absolute sm:top-5 sm:right-5 sm:w-auto sm:pt-0">
        <GitHubStars href={github?.url ?? `https://github.com/${githubUsername}`} />
      </div>
      <div className="relative mx-auto flex w-[92vw] flex-col pt-5 pb-24 sm:w-[50vw] sm:pt-[168px]">
        <div aria-hidden className="guide-v absolute inset-y-0 -left-6 hidden sm:block" />
        <div aria-hidden className="guide-v absolute inset-y-0 -right-6 hidden sm:block" />
        <Hero github={github} />
        <Experience />
        <Skills />
        <Projects />
        <GitHubActivity />
        <Footer />
      </div>

      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-28 backdrop-blur-[8px]"
        style={{
          maskImage: "linear-gradient(to top, black 18%, transparent)",
          WebkitMaskImage: "linear-gradient(to top, black 18%, transparent)",
          background:
            "linear-gradient(to top, rgba(96,165,250,0.32), rgba(147,197,253,0.14), transparent)",
        }}
      />
    </main>
  );
}
