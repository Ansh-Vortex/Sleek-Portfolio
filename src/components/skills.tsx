"use client";

import { skills } from "@/lib/data";
import TechBadge from "./tech-badge";
import Section from "./section";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <TechBadge key={skill} name={skill} />
        ))}
      </ul>
    </Section>
  );
}
