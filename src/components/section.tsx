"use client";

import { motion } from "framer-motion";
import Rule from "./rule";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-20 scroll-mt-24">
      <Rule />
      <h2 className="py-3 font-serif text-[30px] leading-9 text-[var(--text)]">{title}</h2>
      <Rule />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease }}
        className="mt-8"
      >
        {children}
      </motion.div>
    </section>
  );
}
