import Image from "next/image";
import Link from "next/link";
import { navigation, school } from "@/content/school";

export function Footer() {
  return (
    <footer className="bg-pine text-white">
      <div className="container grid gap-10 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div><Image src={school.logo} alt="" width={64} height={64} /><h2 className="mt-4 font-serif text-2xl">{school.name}</h2><p className="mt-3 max-w-sm text-white/60">{school.tagline}</p></div>
        <div><h3 className="font-semibold text-gold">Explore</h3><div className="mt-4 grid gap-2">{navigation.map((item) => <Link key={item.href} href={item.href} className="text-sm text-white/65 hover:text-white">{item.label}</Link>)}</div></div>
        <div><h3 className="font-semibold text-gold">Visit us</h3><p className="mt-4 text-sm leading-7 text-white/65">{school.address}<br />{school.phone}<br />{school.email}</p></div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/45">© {new Date().getFullYear()} {school.name}. All rights reserved.</div>
    </footer>
  );
}
