import { PageHero } from "@/components/PageHero";
import { AboutSchool, Founders, Timeline, Testimonials } from "@/sections/HomeSections";

export const metadata = { title: "About" };
export default function AboutPage() { return <><PageHero eyebrow="About MVM" title="Growing with knowledge, values, and joy" text="Meet the vision, heritage, and caring community behind Maharishi Vidya Mandir, Melagaram." /><AboutSchool /><Timeline /><Founders /><Testimonials /></>; }
