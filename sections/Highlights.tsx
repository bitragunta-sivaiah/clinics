"use client";

import { motion } from "framer-motion";
import { UserCheck, Clock, FlaskConical, IndianRupee } from "lucide-react";
import { whyChooseUs } from "@/data/data";
import * as Icons from "lucide-react";

export default function Highlights() {
  return (
    <section className="border-y border-border bg-card">
      <div className="container-x grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
        {whyChooseUs.map((item, i) => {
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[item.icon] ?? UserCheck;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col items-start gap-2"
            >
              <Icon className="h-6 w-6 text-primary" />
              <p className="font-display text-sm text-ink md:text-base">{item.title}</p>
              <p className="text-xs leading-relaxed text-ink-soft">{item.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
