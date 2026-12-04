"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

export default function ViewCounter() {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/views", { method: "POST" })
      .then((res) => res.json())
      .then((data: { views: number | null }) => {
        if (active && typeof data.views === "number") setViews(data.views);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  if (views === null) return null;

  return (
    <p className="flex items-center gap-2 text-[14px]" aria-label={`${views.toLocaleString("en-US")} views`}>
      <Eye className="size-4 text-[var(--muted)]" strokeWidth={1.75} aria-hidden />
      <span className="font-medium text-[#2563eb] tabular-nums">{views.toLocaleString("en-US")}</span>
    </p>
  );
}
