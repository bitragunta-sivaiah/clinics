"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CalendarCheck, PhoneCall, Star, CircleDot } from "lucide-react";
import { doctor, clinicInfo, openingHours } from "@/data/data";
import { getTodayHours } from "@/lib/utils";
import Button from "@/components/Button";

export default function Hero() {
  const today = getTodayHours(openingHours);

  return (
    <section className="relative overflow-hidden bg-secondary">
      <div className="container-x grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="eyebrow">
            <span className="divider-dot" />
            {clinicInfo.name}, {clinicInfo.address.city}
          </span>
          <h1 className="mt-4 font-display text-4xl leading-[1.1] text-ink md:text-5xl lg:text-[3.4rem]">
            Family medicine that remembers your name, not just your file.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
            {doctor.name} has treated Guntur families for {doctor.experienceYears} years &mdash;
            unhurried consultations, honest advice, and in-house testing so you're not sent
            across town for a simple blood report.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="/contact" size="lg" icon={CalendarCheck}>
              Book an Appointment
            </Button>
            <Button href={`tel:${clinicInfo.phoneRaw}`} variant="outline" size="lg" icon={PhoneCall}>
              Call the Clinic
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4" fill="currentColor" />
                ))}
              </div>
              <span className="text-sm text-ink-soft">4.8/5 from 300+ patients</span>
            </div>
            <span className="hidden h-6 w-px bg-border sm:block" />
            <div className="flex items-center gap-2 text-sm text-ink-soft">
              <CircleDot className="h-4 w-4 text-success" />
              Open today &middot; {today.hours}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="relative"
        >
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-3xl shadow-lift">
            <Image src={doctor.photo} alt={doctor.photoAlt} fill priority className="object-cover" />
          </div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="absolute -left-6 bottom-8 hidden rounded-2xl border border-border bg-white p-4 shadow-lift sm:block"
          >
            <p className="font-display text-sm text-ink">{doctor.name}</p>
            <p className="text-xs text-ink-soft">{doctor.credentials}</p>
            <p className="mt-1 text-xs font-medium text-primary">{doctor.experienceYears}+ years experience</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
