import type { Metadata } from "next";
import { clinicInfo, mission, vision, timeline, doctor } from "@/data/data";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "About Us",
  description: "The story of Swasthya Clinic in Guntur — mission, vision, and the journey of Dr. Ananya Rao.",
};

export default function AboutPage() {
  return (
    <div className="pb-20">
      <section className="bg-secondary py-16">
        <div className="container-x">
          <SectionTitle
            eyebrow="Our story"
            title={`How ${clinicInfo.name} came to be`}
            description={`Started in ${clinicInfo.founded} as a single consultation room, ${clinicInfo.name} has grown into a full family practice without losing the thing that made it work in the first place: one doctor, paying real attention.`}
          />
        </div>
      </section>

      <section className="container-x grid gap-8 py-16 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
          <p className="font-display text-xl text-primary">Our Mission</p>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">{mission}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
          <p className="font-display text-xl text-primary">Our Vision</p>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">{vision}</p>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="container-x">
          <SectionTitle eyebrow="Journey" title={`${doctor.name}'s path to Guntur`} />
          <div className="mt-12 space-y-10 border-l border-border pl-8">
            {timeline
              .slice()
              .sort((a, b) => Number(a.year) - Number(b.year))
              .map((item) => (
                <div key={item.year} className="relative">
                  <span className="absolute -left-[38px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary ring-4 ring-background" />
                  <span className="font-mono text-xs text-accent-dark">{item.year}</span>
                  <p className="mt-1 font-display text-lg text-ink">{item.title}</p>
                  <p className="mt-1 max-w-xl text-sm leading-relaxed text-ink-soft">{item.description}</p>
                </div>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
