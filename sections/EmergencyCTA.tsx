import { PhoneCall, MessageCircle } from "lucide-react";
import { clinicInfo } from "@/data/data";
import Button from "@/components/Button";

export default function EmergencyCTA() {
  return (
    <section className="bg-accent">
      <div className="container-x flex flex-col items-center justify-between gap-6 py-10 text-center md:flex-row md:text-left">
        <div>
          <p className="font-display text-xl text-ink md:text-2xl">Need urgent medical attention?</p>
          <p className="mt-1 text-sm text-ink/80">
            Call our emergency line directly &mdash; {clinicInfo.emergencyNumber}
          </p>
        </div>
        <div className="flex gap-3">
          <Button href={`tel:${clinicInfo.emergencyNumber.replace(/\s/g, "")}`} variant="primary" icon={PhoneCall}>
            Call Now
          </Button>
          <Button
            href={`https://wa.me/${clinicInfo.whatsapp.replace(/[^\d]/g, "")}`}
            variant="outline"
            icon={MessageCircle}
            className="border-ink text-ink hover:bg-ink hover:text-white"
          >
            WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
