import { testimonials } from "@/data/data";
import SectionTitle from "@/components/SectionTitle";
import ReviewCard from "@/components/ReviewCard";
import Button from "@/components/Button";
import { ArrowRight } from "lucide-react";

export default function TestimonialsPreview() {
  return (
    <section className="bg-secondary py-20">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle
            eyebrow="Patients say"
            title="Trusted across three generations of Guntur families"
          />
          <Button href="/testimonials" variant="outline" icon={ArrowRight}>
            Read all reviews
          </Button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.slice(0, 3).map((t, i) => (
            <ReviewCard key={t.id} review={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
