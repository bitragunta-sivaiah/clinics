import { faqs } from "@/data/data";
import SectionTitle from "@/components/SectionTitle";
import FAQItem from "@/components/FAQItem";
import Button from "@/components/Button";
import { ArrowRight } from "lucide-react";

export default function FaqPreview() {
  return (
    <section className="bg-background py-20">
      <div className="container-x grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <SectionTitle eyebrow="Questions" title="Before your first visit" />
          <Button href="/faq" variant="outline" icon={ArrowRight} className="mt-6">
            All questions
          </Button>
        </div>
        <div>
          {faqs.slice(0, 4).map((faq) => (
            <FAQItem key={faq.id} faq={faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
