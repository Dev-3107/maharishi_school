"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navigation, school } from "@/content/school";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-pine/90 text-white backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label={school.name}>
          <Image src={school.logo} alt="" width={48} height={48} priority />
          <span className="leading-tight"><strong className="block font-serif text-lg">{school.name}</strong><small className="text-white/65">{school.location}</small></span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => <Link key={item.href} href={item.href} className="text-sm text-white/80 transition hover:text-gold">{item.label}</Link>)}
          <Link href="/admissions" className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-pine transition hover:bg-white">Apply now</Link>
        </nav>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav className="container grid gap-2 border-t border-white/10 py-4 lg:hidden">{navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-white/80 hover:bg-white/10">{item.label}</Link>)}</nav>}
    </header>
  );
}
