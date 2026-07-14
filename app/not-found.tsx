import Link from "next/link";
import { Stethoscope } from "lucide-react";
import Button from "@/components/Button";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <Stethoscope className="h-12 w-12 text-primary" />
      <p className="mt-6 font-display text-6xl text-primary">404</p>
      <h1 className="mt-2 font-display text-2xl text-ink">This page didn&rsquo;t make it to the chart</h1>
      <p className="mt-3 max-w-sm text-sm text-ink-soft">
        The page you&rsquo;re looking for may have moved. Try the homepage, or reach out if you were looking for something specific.
      </p>
      <div className="mt-8 flex gap-3">
        <Button href="/">Back to Home</Button>
        <Button href="/contact" variant="outline">
          Contact Us
        </Button>
      </div>
      <Link href="/" className="sr-only">
        Return home
      </Link>
    </div>
  );
}
