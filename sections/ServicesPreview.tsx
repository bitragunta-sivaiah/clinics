import { services } from "@/data/data";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";
import Button from "@/components/Button";
import { ArrowRight } from "lucide-react";

export default function ServicesPreview() {
  return (
    <section className="bg-background py-20">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle
            eyebrow="What we treat"
            title="Care built around what your family actually needs"
            description="From same-day illness visits to ongoing diabetes management, every service is delivered by the same doctor you already trust."
          />
          <Button href="/services" variant="outline" icon={ArrowRight}>
            View all services
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
