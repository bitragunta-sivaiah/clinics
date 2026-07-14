import type { Metadata } from "next";
import { faqs } from "@/data/data";
import SectionTitle from "@/components/SectionTitle";
import FAQItem from "@/components/FAQItem";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Common questions about appointments, insurance, and visiting Swasthya Clinic.",
};

export default function FaqPage() {
  return (
    <div className="pb-20">
      <section className="bg-secondary py-16">
        <div className="container-x">
          <SectionTitle eyebrow="FAQ" title="Common questions" />
        </div>
      </section>

      <section className="container-x max-w-3xl py-16">
        {faqs.map((faq) => (
          <FAQItem key={faq.id} faq={faq} />
        ))}
      </section>
    </div>
  );
}
