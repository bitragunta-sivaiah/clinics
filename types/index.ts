export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  duration: string;
  image: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  age: number;
  location: string;
  rating: number;
  review: string;
  photo: string;
  visitReason: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryImage {
  id: string;
  category: "Clinic" | "Reception" | "Waiting Area" | "Doctor" | "Treatment" | "Equipment";
  src: string;
  alt: string;
}

export interface OpeningHour {
  day: string;
  hours: string;
  isToday?: boolean;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}
