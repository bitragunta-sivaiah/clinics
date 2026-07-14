import Link from "next/link";
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube } from "lucide-react";
import { clinicInfo, footerLinks, openingHours, socialLinks } from "@/data/data";

const socialIcons: Record<string, typeof Instagram> = {
  Instagram: Instagram,
  Facebook: Facebook,
  YouTube: Youtube,
};

export default function Footer() {
  return (
    <footer className="border-t border-border bg-primary-dark text-primary-50">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div>
          <span className="font-display text-xl text-white">{clinicInfo.name}</span>
          <p className="mt-3 text-sm leading-relaxed text-primary-50/80">{clinicInfo.tagline}</p>
          <div className="mt-4 flex gap-3">
            {socialLinks.map((s) => {
              const Icon = socialIcons[s.platform];
              return (
                <a
                  key={s.platform}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.platform}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-accent hover:text-ink"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <p className="font-display text-sm uppercase tracking-wide text-white">Quick Links</p>
          <ul className="mt-4 space-y-2">
            {footerLinks.quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-primary-50/80 hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-sm uppercase tracking-wide text-white">Services</p>
          <ul className="mt-4 space-y-2">
            {footerLinks.services.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-primary-50/80 hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-sm uppercase tracking-wide text-white">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-primary-50/80">
            <li className="flex gap-2">
              <MapPin className="h-4 w-4 flex-shrink-0 text-accent" />
              {clinicInfo.address.line1}, {clinicInfo.address.city}, {clinicInfo.address.state} {clinicInfo.address.pin}
            </li>
            <li className="flex gap-2">
              <Phone className="h-4 w-4 flex-shrink-0 text-accent" /> {clinicInfo.phone}
            </li>
            <li className="flex gap-2">
              <Mail className="h-4 w-4 flex-shrink-0 text-accent" /> {clinicInfo.email}
            </li>
          </ul>
          <p className="mt-4 text-xs text-primary-50/60">Open {openingHours[0].hours}</p>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <div className="container-x flex flex-col items-center justify-between gap-2 text-xs text-primary-50/60 md:flex-row">
          <p>&copy; {new Date().getFullYear()} {clinicInfo.legalName}. All rights reserved.</p>
          <p>Guntur, Andhra Pradesh</p>
        </div>
      </div>
    </footer>
  );
}
