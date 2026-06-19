import { AdmissionForm } from "@/components/AdmissionForm";
import { PageHero } from "@/components/PageHero";
import { ContactStrip } from "@/sections/HomeSections";
import { school } from "@/content/school";

export const metadata = { title: "Contact" };
export default function ContactPage() { return <><PageHero eyebrow="Contact" title="We would love to meet your family" text={school.address} /><ContactStrip /><section className="section pt-0"><div className="container max-w-4xl"><AdmissionForm /></div></section></>; }
