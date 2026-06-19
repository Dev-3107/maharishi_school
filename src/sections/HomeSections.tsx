import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/Motion";
import { SectionTitle } from "@/components/SectionTitle";
import { IconCard } from "@/components/IconCard";
import { academics, facilities } from "@/content/facilities";
import { founders, heritage } from "@/content/founders";
import { gallery } from "@/content/gallery";
import { school, stats, testimonials } from "@/content/school";

export function Hero() {
  return <section className="relative min-h-[92vh] overflow-hidden bg-pine text-white"><Image src={school.heroImage} alt="Maharishi Vidya Mandir campus" fill priority className="object-cover opacity-45" /><div className="absolute inset-0 bg-gradient-to-r from-pine via-pine/75 to-transparent" /><div className="container relative flex min-h-[92vh] items-center pt-20"><Reveal className="max-w-3xl"><p className="eyebrow">Nursery & Primary School · Courtallam</p><h1 className="font-serif text-5xl leading-[1.05] md:text-7xl lg:text-8xl">{school.tagline}</h1><p className="mt-6 max-w-xl text-lg leading-8 text-white/70">{school.description}</p><div className="mt-9 flex flex-wrap gap-4"><Link href="/admissions" className="button">Begin their journey <ArrowRight className="size-4" /></Link><Link href="/about" className="button-outline">Discover our school</Link></div></Reveal></div></section>;
}

export function AboutSchool() {
  return <section className="section"><div className="container grid items-center gap-14 lg:grid-cols-2"><Reveal><p className="eyebrow">Welcome to MVM</p><h2 className="section-title">A beautiful beginning for every child</h2><p className="mt-5 leading-8 text-ink/65">{school.description} Our nurturing teachers make every day meaningful through exploration, expression, strong fundamentals, and care.</p><ul className="mt-7 grid gap-3 text-sm text-pine">{["Individual attention", "Strong academic foundations", "Values for life"].map((item) => <li key={item} className="flex items-center gap-3"><span className="grid size-7 place-items-center rounded-full bg-leaf text-white"><Check className="size-4" /></span>{item}</li>)}</ul></Reveal><Reveal className="grid grid-cols-2 gap-4">{stats.map((stat) => <div key={stat.label} className="card"><strong className="font-serif text-4xl text-leaf">{stat.value}</strong><p className="mt-2 text-sm text-ink/55">{stat.label}</p></div>)}</Reveal></div></section>;
}

export function Founders() {
  return <section className="section bg-cream"><div className="container"><SectionTitle eyebrow="Our inspiration" title="Wisdom that guides our journey" /><div className="grid gap-8 lg:grid-cols-2">{founders.map((founder) => <Reveal key={founder.name} className="overflow-hidden rounded-[2rem] bg-white shadow-soft"><div className="grid sm:grid-cols-[0.75fr_1fr]"><div className="relative min-h-72 bg-pine/5"><Image src={founder.image} alt={founder.name} fill className="object-cover" /></div><div className="p-8"><p className="eyebrow">{founder.title}</p><h3 className="font-serif text-3xl text-pine">{founder.name}</h3><p className="mt-4 text-sm leading-7 text-ink/60">{founder.bio}</p><p className="mt-5 border-l-2 border-gold pl-4 font-serif italic text-leaf">“{founder.quote}”</p></div></div></Reveal>)}</div></div></section>;
}

export function Timeline() {
  return <section className="section bg-pine text-white"><div className="container"><SectionTitle eyebrow="Our heritage" title="A living tradition of knowledge" light /><div className="grid gap-5 md:grid-cols-3">{heritage.map((item, index) => <Reveal key={item.title} className="relative rounded-3xl border border-white/10 bg-white/5 p-8"><span className="text-xs font-bold uppercase tracking-[.2em] text-gold">{String(index + 1).padStart(2, "0")} · {item.year}</span><h3 className="mt-5 font-serif text-2xl">{item.title}</h3><p className="mt-3 text-sm leading-6 text-white/55">{item.text}</p></Reveal>)}</div></div></section>;
}

export function FeatureGrid({ kind = "academics", limit }: { kind?: "academics" | "facilities"; limit?: number }) {
  const items = (kind === "academics" ? academics : facilities).slice(0, limit);
  return <section className="section"><div className="container"><SectionTitle eyebrow={kind === "academics" ? "Learning with joy" : "Our campus"} title={kind === "academics" ? "A strong foundation for life" : "Everything children need to thrive"} text={kind === "academics" ? "Thoughtful learning experiences for curious young minds." : "Purposeful spaces designed around safety, wellbeing, and discovery."} /><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{items.map((item) => <Reveal key={item.title}><IconCard item={item} /></Reveal>)}</div></div></section>;
}

export function GalleryPreview({ all = false }: { all?: boolean }) {
  const items = all ? gallery : gallery.slice(0, 4);
  return <section className="section bg-cream"><div className="container"><SectionTitle eyebrow="School life" title="Little moments, lasting memories" /><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{items.map((item, i) => <Reveal key={item.src} className={`group relative min-h-72 overflow-hidden rounded-3xl ${!all && i === 0 ? "lg:col-span-2" : ""}`}><Image src={item.src} alt={item.alt} fill className="object-cover transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-pine/80 to-transparent" /><span className="absolute bottom-5 left-5 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur">{item.category}</span></Reveal>)}</div>{!all && <div className="mt-9 text-center"><Link href="/gallery" className="button">View full gallery <ArrowRight className="size-4" /></Link></div>}</div></section>;
}

export function Testimonials() {
  return <section className="section"><div className="container"><SectionTitle eyebrow="Parent voices" title="Loved by families" /><div className="grid gap-6 md:grid-cols-2">{testimonials.map((item) => <Reveal key={item.name} className="card"><p className="font-serif text-2xl leading-9 text-pine">“{item.quote}”</p><p className="mt-6 text-sm font-semibold text-leaf">{item.name}</p><p className="text-xs text-ink/45">{item.role}</p></Reveal>)}</div></div></section>;
}

export function AdmissionCta() {
  return <section className="section bg-gold"><Reveal className="container text-center"><p className="eyebrow !text-pine/60">Admissions open</p><h2 className="mx-auto max-w-3xl font-serif text-4xl text-pine md:text-6xl">Give your child a joyful, confident beginning.</h2><Link href="/admissions" className="mt-8 inline-flex rounded-full bg-pine px-7 py-4 text-sm font-semibold text-white">Enquire for admission</Link></Reveal></section>;
}

export function ContactStrip() {
  return <section className="section"><div className="container grid gap-6 rounded-[2rem] bg-pine p-8 text-white md:grid-cols-3 md:p-12">{[{ label: "Call us", value: school.phone }, { label: "Write to us", value: school.email }, { label: "Visit us", value: school.location }].map((item) => <div key={item.label}><p className="text-xs font-bold uppercase tracking-[.18em] text-gold">{item.label}</p><p className="mt-3 text-white/70">{item.value}</p></div>)}</div></section>;
}
