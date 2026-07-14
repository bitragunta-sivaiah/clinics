import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle, PhoneCall } from "lucide-react";
import { clinicInfo, openingHours } from "@/data/data";
import SectionTitle from "@/components/SectionTitle";
import { ContactCard } from "@/components/ContactCard";
import ContactForm from "@/components/ContactForm";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Contact",
  description: "Address, phone, opening hours, and appointment request for Swasthya Clinic, Guntur.",
};

export default function ContactPage() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    clinicInfo.address.mapEmbedQuery
  )}&output=embed`;

  return (
    <div className="pb-20">
      <section className="bg-secondary py-16">
        <div className="container-x">
          <SectionTitle
            eyebrow="Contact"
            title="Book an appointment or reach out"
            description="Call, WhatsApp, or send a message below and the front desk will confirm your slot."
          />
        </div>
      </section>

      <section className="container-x grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <ContactCard
            icon={MapPin}
            title="Address"
            lines={[
              `${clinicInfo.address.line1}, ${clinicInfo.address.line2}`,
              `${clinicInfo.address.city}, ${clinicInfo.address.state} ${clinicInfo.address.pin}`,
            ]}
          />
          <ContactCard icon={Phone} title="Phone" lines={[clinicInfo.phone]} />
          <ContactCard icon={Mail} title="Email" lines={[clinicInfo.email]} />
          <ContactCard
            icon={Clock}
            title="Opening hours"
            lines={openingHours.slice(0, 2).map((h) => `${h.day}: ${h.hours}`)}
          />

          <div className="flex flex-wrap gap-3 pt-2">
            <Button href={`tel:${clinicInfo.phoneRaw}`} icon={PhoneCall}>
              Call Clinic
            </Button>
            <Button
              href={`https://wa.me/${clinicInfo.whatsapp.replace(/[^\d]/g, "")}`}
              variant="outline"
              icon={MessageCircle}
            >
              WhatsApp
            </Button>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-border shadow-soft">
            <iframe
              src={mapSrc}
              title="Swasthya Clinic location map"
              className="h-64 w-full"
              loading="lazy"
            />
          </div>
        </div>

        <ContactForm />
      </section>
    </div>
  );
}
