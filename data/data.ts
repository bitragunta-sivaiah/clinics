import type {
  Service,
  Testimonial,
  FAQ,
  GalleryImage,
  OpeningHour,
  Stat,
  TimelineItem,
  NavLink,
} from "@/types";

export const clinicInfo = {
  name: "Your Clinic",
  tagline: "Family medicine, delivered with patience.",
  legalName: "Swasthya Clinic & Diabetes Care Centre",
  founded: 2011,
  address: {
    line1: "10-3-27, Arundelpet 4th Lane",
    line2: "Near Ashok Nagar Junction",
    city: "Guntur",
    state: "Andhra Pradesh",
    pin: "522002",
    mapEmbedQuery: "Arundelpet, Guntur, Andhra Pradesh 522002",
  },
  phone: "+91 863 224 7710",
  phoneRaw: "+918632247710",
  whatsapp: "+919849012345",
  email: "care@swasthyaclinic.in",
  emergencyNumber: "+91 984 901 9911",
};

export const doctor = {
  name: "Dr. demo. Reddy",
  credentials: "MBBS, MD (General Medicine)",
  title: "Consulting Physician & Diabetologist",
  photo:
    "https://plus.unsplash.com/premium_photo-1661580574627-9211124e5c3f?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Guaranteed working doctor image
  photoAlt: "Dr. S. Reddy seated in the consultation room",
  experienceYears: 14,
  summary:
    "Dr. S. Reddy has spent the last fourteen years treating families across Guntur, with a particular focus on diabetes, hypertension, and everyday illness that doesn't always need a hospital visit. Training was completed at Kurnool Medical College and MD at Osmania General Hospital, Hyderabad, before returning to Guntur to start this practice.",
  education: [
    { degree: "MD, General Medicine", institution: "Osmania General Hospital, Hyderabad", year: "2013" },
    { degree: "MBBS", institution: "Kurnool Medical College", year: "2009" },
  ],
  certifications: [
    "Registered Medical Practitioner, Andhra Pradesh Medical Council (Reg. No. 48213)",
    "Certified Diabetes Educator, RSSDI",
    "Basic Life Support (BLS) Certified, renewed 2025",
  ],
  languages: ["Telugu", "English", "Hindi"],
  specializations: [
    "Diabetes & Endocrine Care",
    "Hypertension Management",
    "General Adult Medicine",
    "Preventive Health Screening",
    "Geriatric Care",
  ],
  achievements: [
    "Treated over 30,000 patient visits since 2011",
    "Featured speaker, Guntur District Diabetes Awareness Camp, 2022 & 2023",
    "Runs a free monthly BP and sugar screening camp for auto and cab drivers",
  ],
};

export const timeline: TimelineItem[] = [
  {
    year: "2009",
    title: "MBBS, Kurnool Medical College",
    description: "Graduated among the top of the batch, with a growing interest in internal medicine.",
  },
  {
    year: "2013",
    title: "MD in General Medicine",
    description: "Completed postgraduate training at Osmania General Hospital, Hyderabad, focused on diabetes and chronic disease management.",
  },
  {
    year: "2011",
    title: "Swasthya Clinic opens",
    description: "Started a single consultation room on Arundelpet 4th Lane, seeing twelve patients on the first day.",
  },
  {
    year: "2017",
    title: "Diabetes Care Centre added",
    description: "Expanded the clinic to include a dedicated diabetes management wing with in-house HbA1c testing.",
  },
  {
    year: "2023",
    title: "30,000th patient visit",
    description: "Crossed thirty thousand patient consultations, many of them families the clinic has treated for over a decade.",
  },
];

export const mission =
  "To give every patient in Guntur unhurried, honest medical care close to home, without the wait times or impersonal feel of a large hospital.";

export const vision =
  "A neighbourhood where no family delays a check-up because good care felt out of reach.";

export const services: Service[] = [
  {
    slug: "general-consultation",
    title: "General Consultation",
    shortDescription: "Same-day appointments for everyday illness and ongoing concerns.",
    description:
      "Whether it's a persistent cough, unexplained fatigue, or a concern you've been putting off, Dr. Reddy sets aside real time to listen before reaching for a prescription pad.",
    benefits: ["Same-day slots available", "Unhurried 15-20 minute consultation", "Digital prescription sent to your phone"],
    duration: "15-20 min",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1200&auto=format&fit=crop",
    icon: "Stethoscope",
  },
  {
    slug: "health-checkup",
    title: "Comprehensive Health Checkup",
    shortDescription: "Full-body screening packages for early detection.",
    description:
      "A structured panel covering blood work, blood pressure, BMI, and organ function screening, with results explained in person rather than left on a printout.",
    benefits: ["Blood work + BP + BMI in one visit", "Results explained face-to-face", "Personalised follow-up plan"],
    duration: "45 min",
    image: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?q=80&w=1200&auto=format&fit=crop",
    icon: "ClipboardCheck",
  },
  {
    slug: "vaccination",
    title: "Vaccination",
    shortDescription: "Adult and child immunisation, on schedule and on record.",
    description:
      "From routine childhood immunisation to travel and flu vaccines, every dose is logged in a card you keep, so you're never guessing what's due next.",
    benefits: ["Immunisation record card provided", "Cold-chain maintained on-site", "Reminders for follow-up doses"],
    duration: "10 min",
    image: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?q=80&w=1200&auto=format&fit=crop",
    icon: "Syringe",
  },
  {
    slug: "diabetes-care",
    title: "Diabetes Care",
    shortDescription: "Ongoing management with in-house HbA1c testing.",
    description:
      "Our dedicated diabetes wing tracks your sugar trends over time, adjusts medication with you rather than at you, and covers diet planning suited to a Telugu household kitchen.",
    benefits: ["In-house HbA1c testing", "Diet plans built around home cooking", "Quarterly review scheduling"],
    duration: "30 min",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1200&auto=format&fit=crop",
    icon: "Activity",
  },
  {
    slug: "blood-pressure",
    title: "Blood Pressure Management",
    shortDescription: "Regular monitoring and medication adjustment for hypertension.",
    description:
      "High BP rarely announces itself. Regular short visits keep it in check and catch dosage issues before they become a bigger problem.",
    benefits: ["Free BP check for existing patients", "Home monitoring guidance", "Coordination with cardiology when needed"],
    duration: "10-15 min",
    image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=1200&auto=format&fit=crop",
    icon: "HeartPulse",
  },
  {
    slug: "minor-procedures",
    title: "Minor Procedures",
    shortDescription: "Dressing, suturing, and small in-clinic procedures.",
    description:
      "Cuts, minor burns, dressing changes, and suture removal are handled on-site in a sterile procedure room, no hospital referral needed.",
    benefits: ["Sterile in-house procedure room", "No hospital referral for minor cases", "Local anaesthesia when required"],
    duration: "20-30 min",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=1200&auto=format&fit=crop",
    icon: "Bandage",
  },
  {
    slug: "preventive-care",
    title: "Preventive Care",
    shortDescription: "Screening and lifestyle guidance before problems start.",
    description:
      "Age-appropriate screening schedules, vaccination planning, and lifestyle counselling designed to catch risk factors while they're still easy to manage.",
    benefits: ["Age-based screening calendar", "Lifestyle and diet counselling", "Family history risk review"],
    duration: "30 min",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop",
    icon: "ShieldCheck",
  },
  {
    slug: "follow-up-consultation",
    title: "Follow-up Consultation",
    shortDescription: "Shorter, discounted visits for ongoing treatment review.",
    description:
      "For patients already under treatment, follow-up visits are shorter, priced lower, and focused purely on reviewing progress and adjusting care.",
    benefits: ["Discounted follow-up fee", "Priority same-week slot", "Continuity with the same doctor"],
    duration: "10 min",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop",
    icon: "CalendarCheck",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Srinivasa Rao Konda",
    age: 58,
    location: "Arundelpet, Guntur",
    rating: 5,
    review:
      "I've been coming here for my sugar checkups since 2016. Dr. Reddy remembers my numbers before checking the file. That's rare these days.",
    photo: "https://i.pravatar.cc/150?u=srinivasa",
    visitReason: "Diabetes follow-up",
  },
  {
    id: "t2",
    name: "Lakshmi Prasanna",
    age: 34,
    location: "Brodipet, Guntur",
    rating: 5,
    review:
      "Took my daughter in for her vaccination and they had the whole immunisation card ready and explained. No waiting around for an hour like the bigger hospitals.",
    photo: "https://i.pravatar.cc/150?u=lakshmi",
    visitReason: "Child vaccination",
  },
  {
    id: "t3",
    name: "Md. Karimulla",
    age: 45,
    location: "Kothapet, Guntur",
    rating: 5,
    review:
      "My BP was all over the place for months. Dr. Reddy adjusted my medication twice over a few visits instead of just increasing the dose blindly. It's stable now.",
    photo: "https://i.pravatar.cc/150?u=karimulla",
    visitReason: "Blood pressure management",
  },
  {
    id: "t4",
    name: "Y. Padmavathi",
    age: 62,
    location: "Nagarampalem, Guntur",
    rating: 4,
    review:
      "Good clinic, honest advice, doesn't push unnecessary tests. Only wish evening slots were a little later for working people.",
    photo: "https://i.pravatar.cc/150?u=padmavathi",
    visitReason: "General consultation",
  },
  {
    id: "t5",
    name: "Ravi Teja Chowdary",
    age: 29,
    location: "Lakshmipuram, Guntur",
    rating: 5,
    review:
      "Had a minor bike accident, needed dressing and stitches. They handled it right there, no need to go to a hospital for something this small.",
    photo: "https://i.pravatar.cc/150?u=ravi",
    visitReason: "Minor procedure",
  },
];

export const faqs: FAQ[] = [
  {
    id: "f1",
    question: "Do I need an appointment, or can I walk in?",
    answer:
      "Walk-ins are welcome, but booking ahead through the clinic number or WhatsApp gets you a fixed time slot and shorter wait. Same-day slots are usually available.",
  },
  {
    id: "f2",
    question: "What documents should I bring for my first visit?",
    answer:
      "Bring any previous prescriptions, recent test reports, and a valid ID. If you're being treated for diabetes or BP elsewhere, your existing medication list helps a lot.",
  },
  {
    id: "f3",
    question: "Is the clinic open on Sundays?",
    answer:
      "The clinic is open Sunday mornings for consultations only, from 9:00 AM to 1:00 PM. The diabetes wing and lab testing are closed on Sundays.",
  },
  {
    id: "f4",
    question: "Do you accept health insurance?",
    answer:
      "We accept cashless and reimbursement claims from most major insurers. Bring your policy card and we'll confirm coverage before your consultation.",
  },
  {
    id: "f5",
    question: "Can I get lab tests done at the clinic itself?",
    answer:
      "Yes. Blood work, HbA1c, and basic diagnostic tests are done in-house, with most results ready the same day or by the next morning.",
  },
  {
    id: "f6",
    question: "How do I get my reports or a repeat prescription without visiting in person?",
    answer:
      "Call or WhatsApp the clinic with your patient ID. For repeat prescriptions on stable, ongoing treatment, Dr. Reddy can often authorise a refill without an in-person visit.",
  },
  {
    id: "f7",
    question: "Is there parking available near the clinic?",
    answer:
      "Two-wheeler parking is available directly outside the clinic. Car parking is available on Arundelpet 4th Lane, about a minute's walk away.",
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    category: "Clinic",
    src: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=1200&auto=format&fit=crop",
    alt: "Exterior and hallway of the clinic",
  },
  {
    id: "g2",
    category: "Reception",
    src: "https://images.unsplash.com/photo-1519494080410-f9aa76cb4283?q=80&w=1200&auto=format&fit=crop",
    alt: "Clinic reception desk",
  },
  {
    id: "g3",
    category: "Waiting Area",
    src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=1200&auto=format&fit=crop",
    alt: "Bright waiting area with seating for patients",
  },
  {
    id: "g4",
    category: "Doctor",
    src: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1200&auto=format&fit=crop",
    alt: "Doctor consulting with a patient",
  },
  {
    id: "g5",
    category: "Treatment",
    src: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=1200&auto=format&fit=crop",
    alt: "Treatment and procedure room setup",
  },
  {
    id: "g6",
    category: "Equipment",
    src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop",
    alt: "Diagnostic equipment in the examination room",
  },
  {
    id: "g7",
    category: "Clinic",
    src: "https://images.unsplash.com/photo-1587351021355-a479a299d2f9?q=80&w=1200&auto=format&fit=crop",
    alt: "Hallway inside the clinic leading to consultation rooms",
  },
  {
    id: "g8",
    category: "Equipment",
    src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1200&auto=format&fit=crop",
    alt: "Stethoscope and diagnostic tools",
  },
  {
    id: "g9",
    category: "Waiting Area",
    src: "https://images.unsplash.com/photo-1567745566980-4378a3db17fc?q=80&w=1674&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Clean and comfortable seating in the clinic waiting area",
  }
];

export const openingHours: OpeningHour[] = [
  { day: "Monday", hours: "9:00 AM - 1:00 PM, 5:00 PM - 8:30 PM" },
  { day: "Tuesday", hours: "9:00 AM - 1:00 PM, 5:00 PM - 8:30 PM" },
  { day: "Wednesday", hours: "9:00 AM - 1:00 PM, 5:00 PM - 8:30 PM" },
  { day: "Thursday", hours: "9:00 AM - 1:00 PM, 5:00 PM - 8:30 PM" },
  { day: "Friday", hours: "9:00 AM - 1:00 PM, 5:00 PM - 8:30 PM" },
  { day: "Saturday", hours: "9:00 AM - 1:00 PM, 5:00 PM - 8:30 PM" },
  { day: "Sunday", hours: "9:00 AM - 1:00 PM (Consultations only)" },
];

export const stats: Stat[] = [
  { label: "Years in practice", value: 14, suffix: "+" },
  { label: "Patient visits", value: 30000, suffix: "+" },
  { label: "Average wait time", value: 12, suffix: " min" },
  { label: "Patient rating", value: 4.8, suffix: "/5" },
];

export const insurancePartners = [
  { name: "Star Health", logo: "/insurance/star-health.svg" },
  { name: "HDFC ERGO", logo: "/insurance/hdfc-ergo.svg" },
  { name: "Aditya Birla Health", logo: "/insurance/aditya-birla.svg" },
  { name: "Care Health Insurance", logo: "/insurance/care-health.svg" },
  { name: "Ayushman Bharat", logo: "/insurance/ayushman-bharat.svg" },
];

export const socialLinks = [
  { platform: "Instagram", href: "https://instagram.com/swasthyaclinic" },
  { platform: "Facebook", href: "https://facebook.com/swasthyaclinic" },
  { platform: "YouTube", href: "https://youtube.com/@swasthyaclinic" },
];

export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Doctor", href: "/doctor" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = {
  quickLinks: primaryNav.slice(0, 6),
  services: services.slice(0, 6).map((s) => ({ label: s.title, href: `/services#${s.slug}` })),
};

export const whyChooseUs = [
  {
    title: "Same doctor, every visit",
    description: "No rotating panel of physicians. You see Dr. Reddy, who already knows your history.",
    icon: "UserCheck",
  },
  {
    title: "Unhurried consultations",
    description: "15-20 minutes as standard, not 5. Questions are welcome, not rushed past.",
    icon: "Clock",
  },
  {
    title: "In-house lab testing",
    description: "Most blood work and HbA1c testing is done on-site, with same-day results.",
    icon: "FlaskConical",
  },
  {
    title: "Fair, transparent pricing",
    description: "Consultation and test fees are listed upfront. No surprise charges at the counter.",
    icon: "IndianRupee",
  },
];

export const workingProcess = [
  {
    step: "Book",
    title: "Call, WhatsApp, or walk in",
    description: "Reach the clinic directly for a same-day slot, no app or portal required.",
  },
  {
    step: "Consult",
    title: "Meet the Doctor",
    description: "A focused consultation that starts with listening, not a five-minute checklist.",
  },
  {
    step: "Test",
    title: "In-house testing, if needed",
    description: "Blood work and basic diagnostics are done on-site, often with same-day results.",
  },
  {
    step: "Follow up",
    title: "Stay on track",
    description: "Clear next steps, a written plan, and a lower-cost follow-up slot if you need one.",
  },
];