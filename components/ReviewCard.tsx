"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { Testimonial } from "@/types";

export default function ReviewCard({ review, index = 0 }: { review: Testimonial; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft"
    >
      <div className="flex items-center gap-1 text-accent">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4" fill={i < review.rating ? "currentColor" : "none"} />
        ))}
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-ink">&ldquo;{review.review}&rdquo;</p>
      <div className="mt-6 flex items-center gap-3">
        <div className="relative h-11 w-11 overflow-hidden rounded-full">
          <Image src={review.photo} alt={review.name} fill className="object-cover" />
        </div>
        <div>
          <p className="text-sm font-medium text-ink">
            {review.name}, {review.age}
          </p>
          <p className="text-xs text-ink-soft">
            {review.location} &middot; {review.visitReason}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
