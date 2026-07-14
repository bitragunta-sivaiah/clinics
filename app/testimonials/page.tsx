import type { Metadata } from "next";
import { testimonials, stats } from "@/data/data";
import SectionTitle from "@/components/SectionTitle";
import ReviewCard from "@/components/ReviewCard";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Real reviews from Swasthya Clinic patients across Guntur.",
};

export default function TestimonialsPage() {
  const ratingStat = stats.find((s) => s.suffix === "/5");

  return (
    <div className="pb-20">
      <section className="bg-secondary py-16">
        <div className="container-x">
          <SectionTitle
            eyebrow="Patient reviews"
            title="What Guntur families say"
            description={`Rated ${ratingStat?.value ?? 4.8}/5 by patients who've been coming here for years, not just their first visit.`}
          />
        </div>
      </section>

      <section className="container-x py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <ReviewCard key={t.id} review={t} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
