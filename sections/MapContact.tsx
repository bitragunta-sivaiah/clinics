import { MapPin, Phone, Clock } from "lucide-react";
import { clinicInfo, openingHours } from "@/data/data";
import { getTodayHours } from "@/lib/utils";
import SectionTitle from "@/components/SectionTitle";
import { ContactCard } from "@/components/ContactCard";
import Button from "@/components/Button";

export default function MapContact() {
  const today = getTodayHours(openingHours);
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    clinicInfo.address.mapEmbedQuery
  )}&output=embed`;

  return (
    <section className="bg-secondary py-20">
      <div className="container-x grid gap-10 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Find us" title="Visit the clinic" />
          <div className="mt-6 space-y-4">
            <ContactCard
              icon={MapPin}
              title="Address"
              lines={[
                `${clinicInfo.address.line1}, ${clinicInfo.address.line2}`,
                `${clinicInfo.address.city}, ${clinicInfo.address.state} ${clinicInfo.address.pin}`,
              ]}
            />
            <ContactCard icon={Phone} title="Phone" lines={[clinicInfo.phone, clinicInfo.email]} />
            <ContactCard icon={Clock} title="Today's hours" lines={[today.hours]} />
          </div>
          <Button href="/contact" className="mt-6">
            Get directions & contact details
          </Button>
        </div>
        <div className="overflow-hidden rounded-2xl border border-border shadow-soft">
          <iframe
            src={mapSrc}
            title="Swasthya Clinic location map"
            className="h-full min-h-[380px] w-full"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
