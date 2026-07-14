"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Languages, Award } from "lucide-react";
import { doctor } from "@/data/data";
import SectionTitle from "@/components/SectionTitle";
import Badge from "@/components/Badge";
import Button from "@/components/Button";

export default function DoctorProfile() {
  return (
    <section className="bg-secondary py-20">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-3xl shadow-lift"
        >
          <Image src={doctor.photo} alt={doctor.photoAlt} fill className="object-cover" />
        </motion.div>

        <div>
          <SectionTitle eyebrow="Meet your physician" title={doctor.name} />
          <p className="mt-1 text-sm font-medium text-accent-dark">{doctor.title}</p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft md:text-base">
            {doctor.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {doctor.specializations.map((s) => (
              <Badge key={s}>{s}</Badge>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <div className="flex items-start gap-2">
              <GraduationCap className="mt-0.5 h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium text-ink">Education</p>
                <p className="text-xs text-ink-soft">{doctor.education[0].institution}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Languages className="mt-0.5 h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium text-ink">Languages</p>
                <p className="text-xs text-ink-soft">{doctor.languages.join(", ")}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Award className="mt-0.5 h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium text-ink">Experience</p>
                <p className="text-xs text-ink-soft">{doctor.experienceYears}+ years in practice</p>
              </div>
            </div>
          </div>

          <Button href="/doctor" variant="outline" className="mt-8">
            Full profile
          </Button>
        </div>
      </div>
    </section>
  );
}
