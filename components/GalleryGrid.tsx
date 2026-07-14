"use client";

import { useState } from "react";
import type { GalleryImage } from "@/types";
import GalleryCard from "./GalleryCard";
import { cn } from "@/lib/utils";

const categories = ["All", "Clinic", "Reception", "Waiting Area", "Doctor", "Treatment", "Equipment"] as const;

export default function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const filtered = active === "All" ? images : images.filter((i) => i.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              active === cat
                ? "border-primary bg-primary text-white"
                : "border-border text-ink-soft hover:border-primary hover:text-primary"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((image, i) => (
          <GalleryCard key={image.id} image={image} index={i} />
        ))}
      </div>
    </div>
  );
}
