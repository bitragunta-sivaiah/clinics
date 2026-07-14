import type { Metadata } from "next";
import { galleryImages } from "@/data/data";
import SectionTitle from "@/components/SectionTitle";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A look inside Swasthya Clinic — reception, waiting area, treatment rooms, and equipment.",
};

export default function GalleryPage() {
  return (
    <div className="pb-20">
      <section className="bg-secondary py-16">
        <div className="container-x">
          <SectionTitle eyebrow="Inside the clinic" title="A look around before you visit" />
        </div>
      </section>

      <section className="container-x py-16">
        <GalleryGrid images={galleryImages} />
      </section>
    </div>
  );
}
