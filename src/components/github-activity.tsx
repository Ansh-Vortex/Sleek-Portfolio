"use client";

import ContributionSkyline from "@/components/ui/contribution-skyline";
import Section from "./section";

const SAMPLE_END_DATE = "2026-11-30";

export default function GitHubActivity() {
  return (
    <Section id="activity" title="Activity">
      <ContributionSkyline
        endDate={SAMPLE_END_DATE}
        defaultView="2d"
        heightScale={1.7}
        className="rounded-2xl"
        title={
          <span className="flex items-center gap-2">
            GitHub Activity
          </span>
        }
      />
    </Section>
  );
}
