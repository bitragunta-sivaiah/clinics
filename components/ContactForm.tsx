"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import Button from "@/components/Button";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 900);
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-10 text-center shadow-soft"
      >
        <CheckCircle2 className="h-10 w-10 text-success" />
        <p className="mt-4 font-display text-xl text-ink">Message received</p>
        <p className="mt-1 max-w-sm text-sm text-ink-soft">
          Thank you for reaching out. The clinic front desk will call you back shortly to confirm your slot.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setSubmitted(false)}>
          Send another message
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-ink">Full name</label>
          <input
            id="name"
            required
            type="text"
            placeholder="Your name"
            className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-medium text-ink">Phone number</label>
          <input
            id="phone"
            required
            type="tel"
            placeholder="10-digit mobile number"
            className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary"
          />
        </div>
      </div>
      <div>
        <label htmlFor="reason" className="text-sm font-medium text-ink">Reason for visit</label>
        <select
          id="reason"
          className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary"
        >
          <option>General consultation</option>
          <option>Health checkup</option>
          <option>Diabetes care</option>
          <option>Blood pressure management</option>
          <option>Vaccination</option>
          <option>Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium text-ink">Message (optional)</label>
        <textarea
          id="message"
          rows={4}
          placeholder="Preferred day, time, or anything the doctor should know beforehand"
          className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary"
        />
      </div>
      <Button type="submit" icon={Send} className="w-full sm:w-auto">
        {loading ? "Sending..." : "Request Appointment"}
      </Button>
      <p className="text-xs text-ink-soft">
        This form is a demo and does not send a real request. Please call the clinic to confirm an actual appointment.
      </p>
    </form>
  );
}
