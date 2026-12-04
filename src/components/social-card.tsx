import Image from "next/image";
import { CalendarDays, Link2, MapPin } from "lucide-react";
import type { SocialProfile } from "@/lib/data";
import type { GitHubProfile } from "@/lib/github";

type Props = {
  network: string;
  handle: string;
  profile?: SocialProfile;
  github: GitHubProfile | null;
};

function Avatar({ src, online }: { src?: string; online?: boolean }) {
  return (
    <span className="relative shrink-0">
      {src ? (
        <Image
          src={src}
          alt=""
          width={56}
          height={56}
          className="size-14 rounded-full border border-[rgb(var(--line)/0.1)] object-cover"
        />
      ) : (
        <span className="flex size-14 items-center justify-center rounded-full bg-[var(--surface-2)] text-[15px] font-medium text-[var(--text-2)]">
          AG
        </span>
      )}
      {online && (
        <span className="absolute right-0 bottom-0 size-3.5 rounded-full border-2 border-[var(--surface)] bg-[#22c55e]" />
      )}
    </span>
  );
}

function Header({ src, name, sub, online }: { src?: string; name: string; sub: React.ReactNode; online?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar src={src} online={online} />
      <div className="min-w-0">
        <p className="truncate text-[15px] font-semibold text-[var(--text)]">{name}</p>
        <p className="truncate text-[13px] text-[var(--muted)]">{sub}</p>
      </div>
    </div>
  );
}

function Bio({ text, website }: { text?: string | null; website?: string }) {
  return (
    <>
      {text && <p className="mt-3 text-[13px] leading-5 text-[var(--text-2)]">{text}</p>}
      {website && (
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1.5 text-[13px] text-[#2563eb] hover:underline"
        >
          <Link2 className="size-3.5" strokeWidth={1.75} />
          {website.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </a>
      )}
    </>
  );
}

export default function SocialCard({ network, handle, profile, github }: Props) {
  if (network === "GitHub") {
    return (
      <div className="w-[280px] p-4">
        <Header src={github?.avatarUrl} name={github?.name ?? "Ansh Gupta"} sub={github?.login ?? handle} />
        <Bio text={github?.bio} />
        {github?.location && (
          <p className="mt-3 flex items-center gap-1.5 text-[13px] text-[var(--muted)]">
            <MapPin className="size-3.5" strokeWidth={1.75} />
            {github.location}
          </p>
        )}
        {github && (
          <div className="mt-3 flex gap-5 border-t border-[rgb(var(--line)/0.08)] pt-3 text-[13px] text-[var(--muted)]">
            <span>
              <strong className="font-semibold text-[var(--text)] tabular-nums">
                {github.publicRepos.toLocaleString("en-US")}
              </strong>{" "}
              Repositories
            </span>
            <span>
              <strong className="font-semibold text-[var(--text)] tabular-nums">
                {github.followers.toLocaleString("en-US")}
              </strong>{" "}
              Followers
            </span>
          </div>
        )}
      </div>
    );
  }

  if (network === "Discord") {
    return (
      <div className="w-[280px] p-4">
        <Header src={profile?.avatar} name={profile?.displayName ?? handle} sub={handle} online />
        <Bio text={profile?.bio} website={profile?.website} />
        <div className="mt-3 flex items-center justify-between border-t border-[rgb(var(--line)/0.08)] pt-3">
          <span className="flex items-center gap-2 text-[13px] font-medium text-[var(--text)]">
            <span className="size-2 rounded-full bg-[#22c55e]" />
            Online
          </span>
          <span className="text-[11px] font-medium tracking-wide text-[#a1a1aa] uppercase">Active status</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[280px] p-4">
      <Header src={profile?.avatar} name={profile?.displayName ?? handle} sub={`@${handle}`} />
      <Bio text={profile?.bio} website={profile?.website} />
      {(profile?.location || profile?.joined) && (
        <p className="mt-3 flex items-center gap-4 border-t border-[rgb(var(--line)/0.08)] pt-3 text-[13px] text-[var(--muted)]">
          {profile.location && (
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5" strokeWidth={1.75} />
              {profile.location}
            </span>
          )}
          {profile.joined && (
            <span className="flex items-center gap-1.5">
              <CalendarDays className="size-3.5" strokeWidth={1.75} />
              {profile.joined}
            </span>
          )}
        </p>
      )}
      {profile?.alsoHandle && (
        <p className="mt-3 border-t border-[rgb(var(--line)/0.08)] pt-3 text-[13px] text-[var(--muted)]">
          also <span className="text-[#2563eb]">@{profile.alsoHandle}</span>
        </p>
      )}
    </div>
  );
}
