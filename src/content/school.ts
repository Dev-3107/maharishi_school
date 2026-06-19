import type { NavItem } from "@/types";

export const school = {
  name: "Maharishi Vidya Mandir",
  shortName: "MVM Melagaram",
  location: "Melagaram, Courtallam, Tamil Nadu",
  tagline: "Nurturing Young Minds for a Bright Future",
  description:
    "A joyful nursery and primary school where timeless values, confident learning, and whole-child development come together.",
  logo: "/images/logo/mvm-logo.png",
  heroImage: "/images/campus/hero-campus.png",
  phone: "+91 7598393920",
  email: "mvmschooltsi@gmail.com",
  address: "Melagaram, Courtallam, Tenkasi District, Tamil Nadu 627802",
  hours: "Monday - Friday, 8:30 AM - 4:00 PM",
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "25+", label: "Years of care" },
  { value: "15:1", label: "Student-teacher ratio" },
  { value: "7", label: "Holistic facilities" },
  { value: "100%", label: "Joyful learning" },
];

export const testimonials = [
  {
    quote:
      "The teachers understand every child. Our daughter has become curious, confident, and excited to go to school.",
    name: "Priya S.",
    role: "Parent of Grade 2 student",
  },
  {
    quote:
      "MVM balances strong fundamentals with kindness, creativity, yoga, and values beautifully.",
    name: "Arun Kumar",
    role: "Parent of UKG student",
  },
];
