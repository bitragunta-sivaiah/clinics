import type { Metadata } from "next";
import Image from "next/image";
import { GraduationCap, BadgeCheck, Languages, Clock } from "lucide-react";
import { doctor, openingHours } from "@/data/data";
import SectionTitle from "@/components/SectionTitle";
import Badge from "@/components/Badge";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Dr. Ananya Rao",
  description: "Qualifications, specializations, and clinic timings for Dr. Ananya Rao, MBBS, MD.",
};

export default function DoctorPage() {
  return (
    <div className="pb-20">
      <section className="bg-secondary py-16">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-3xl shadow-lift">
            <Image src={doctor.photo} alt={doctor.photoAlt} fill className="object-cover" />
          </div>
          <div>
            <span className="eyebrow"><span className="divider-dot" />{doctor.credentials}</span>
            <h1 className="mt-3 font-display text-3xl text-ink md:text-4xl">{doctor.name}</h1>
            <p className="mt-1 text-sm font-medium text-accent-dark">{doctor.title}</p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft md:text-base">{doctor.summary}</p>
            <Button href="/contact" className="mt-6">Book a consultation</Button>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-10 py-16 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Background" title="Education" />
          <ul className="mt-6 space-y-4">
            {doctor.education.map((e) => (
              <li key={e.degree} className="flex gap-3">
                <GraduationCap className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-medium text-ink">{e.degree}</p>
                  <p className="text-xs text-ink-soft">{e.institution} &middot; {e.year}</p>
                </div>
              </li>
            ))}
          </ul>

          <SectionTitle eyebrow="Credentials" title="Certifications" className="mt-12" />
          <ul className="mt-6 space-y-3">
            {doctor.certifications.map((c) => (
              <li key={c} className="flex gap-3">
                <BadgeCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-success" />
                <p className="text-sm text-ink-soft">{c}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SectionTitle eyebrow="Focus areas" title="Specializations" />
          <div className="mt-6 flex flex-wrap gap-2">
            {doctor.specializations.map((s) => (
              <Badge key={s}>{s}</Badge>
            ))}
          </div>

          <SectionTitle eyebrow="Recognition" title="Achievements" className="mt-12" />
          <ul className="mt-6 space-y-3">
            {doctor.achievements.map((a) => (
              <li key={a} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                {a}
              </li>
            ))}
          </ul>

          <div className="mt-12 flex items-start gap-3">
            <Languages className="mt-0.5 h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium text-ink">Languages spoken</p>
              <p className="text-xs text-ink-soft">{doctor.languages.join(", ")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="container-x">
          <SectionTitle eyebrow="Availability" title="Clinic timing" />
          <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
            {openingHours.map((h) => (
              <div key={h.day} className="flex items-center justify-between border-b border-border px-6 py-3 text-sm last:border-0">
                <span className="flex items-center gap-2 font-medium text-ink">
                  <Clock className="h-4 w-4 text-primary" /> {h.day}
                </span>
                <span className="text-ink-soft">{h.hours}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
