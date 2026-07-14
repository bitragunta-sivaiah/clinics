import Hero from "@/sections/Hero";
import Highlights from "@/sections/Highlights";
import ServicesPreview from "@/sections/ServicesPreview";
import DoctorProfile from "@/sections/DoctorProfile";
import WhyChooseUs from "@/sections/WhyChooseUs";
import Stats from "@/sections/Stats";
import TestimonialsPreview from "@/sections/TestimonialsPreview";
import FaqPreview from "@/sections/FaqPreview";
import EmergencyCTA from "@/sections/EmergencyCTA";
import MapContact from "@/sections/MapContact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Highlights />
      <ServicesPreview />
      <DoctorProfile />
      <WhyChooseUs />
      <Stats />
      <TestimonialsPreview />
      <FaqPreview />
      <EmergencyCTA />
      <MapContact />
    </>
  );
}
