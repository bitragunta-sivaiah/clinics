"use client";

import { motion } from "framer-motion";
import { workingProcess } from "@/data/data";
import SectionTitle from "@/components/SectionTitle";

export default function WhyChooseUs() {
  return (
    <section className="bg-background py-20">
      <div className="container-x">
        <SectionTitle
          align="center"
          eyebrow="How a visit works"
          title="Four steps, no confusion"
          description="No portals to sign up for, no referral chains. Just a straightforward path from first call to follow-up."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-8 md:grid-cols-4">
          {workingProcess.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="relative pl-6"
            >
              <span className="font-mono text-xs text-accent-dark">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-2 font-display text-lg text-ink">{step.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{step.description}</p>
              {i < workingProcess.length - 1 && (
                <span className="absolute -right-4 top-1 hidden h-px w-8 bg-border md:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
