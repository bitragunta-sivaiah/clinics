import type { Metadata } from "next";
import { services } from "@/data/data";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";

export const metadata: Metadata = {
  title: "Services",
  description: "General consultation, health checkups, vaccination, diabetes and BP care, and more at Swasthya Clinic.",
};

export default function ServicesPage() {
  return (
    <div className="pb-20">
      <section className="bg-secondary py-16">
        <div className="container-x">
          <SectionTitle
            eyebrow="Services"
            title="Everything a family clinic should cover"
            description="Eight core services, each explained plainly so you know what to expect before you walk in."
          />
        </div>
      </section>

      <section className="container-x py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
