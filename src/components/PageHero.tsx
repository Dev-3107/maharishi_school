import { Reveal } from "./Motion";

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <section className="relative overflow-hidden bg-pine pb-20 pt-36 text-white"><div className="orb -right-32 -top-24" /><Reveal className="container relative max-w-4xl text-center"><p className="eyebrow">{eyebrow}</p><h1 className="font-serif text-5xl leading-tight md:text-7xl">{title}</h1><p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/65">{text}</p></Reveal></section>;
}
