"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, CircleDot } from "lucide-react";
import { clinicInfo, primaryNav, openingHours } from "@/data/data";
import { getTodayHours, cn } from "@/lib/utils";
import Button from "./Button";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const today = getTodayHours(openingHours);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled ? "bg-background/95 shadow-soft backdrop-blur" : "bg-transparent"
      )}
    >
      <div className="hidden border-b border-border/60 bg-primary text-primary-50 md:block">
        <div className="container-x flex items-center justify-between py-1.5 text-xs">
          <span className="inline-flex items-center gap-1.5">
            <CircleDot className="h-3 w-3 text-accent" />
            Dr. Rao&rsquo;s hours today: {today.hours}
          </span>
          <span>{clinicInfo.address.city}, {clinicInfo.address.state}</span>
        </div>
      </div>

      <div className="container-x flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-display text-sm text-white">
            SC
          </span>
          <span className="font-display text-lg text-ink">{clinicInfo.name}</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {primaryNav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium text-ink-soft transition-colors hover:text-primary",
                pathname === link.href && "text-primary"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={`tel:${clinicInfo.phoneRaw}`} className="flex items-center gap-1.5 text-sm font-medium text-ink">
            <Phone className="h-4 w-4 text-primary" /> {clinicInfo.phone}
          </a>
          <Button href="/contact" size="sm">
            Book Appointment
          </Button>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <div className="container-x flex flex-col gap-1 py-4">
              {primaryNav.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-2 py-2.5 text-sm font-medium text-ink hover:bg-muted"
                >
                  {link.label}
                </Link>
              ))}
              <Button href="/contact" className="mt-2 w-full">
                Book Appointment
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
