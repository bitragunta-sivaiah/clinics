"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import type { Service } from "@/types";
import { ArrowUpRight } from "lucide-react";

export default function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon] ?? Icons.Stethoscope;

  return (
    <motion.div
      id={service.slug}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lift"
    >
      <div className="relative h-44 w-full overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 rounded-full bg-white/90 p-2 text-primary backdrop-blur">
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg text-ink">{service.title}</h3>
          <span className="font-mono text-xs text-ink-soft">{service.duration}</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{service.shortDescription}</p>
        <ul className="mt-3 space-y-1">
          {service.benefits.slice(0, 2).map((b) => (
            <li key={b} className="flex items-start gap-1.5 text-xs text-ink-soft">
              <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
              {b}
            </li>
          ))}
        </ul>
        <a
          href="/services"
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors group-hover:text-accent-dark"
        >
          Learn more <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.div>
  );
}
