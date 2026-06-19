import { AdmissionForm } from "@/components/AdmissionForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Admissions" };
export default function AdmissionsPage() { return <><PageHero eyebrow="Admissions" title="Start a beautiful learning journey" text="Tell us a little about your child. Our admissions team will be happy to guide your family." /><section className="section"><Reveal className="container max-w-4xl"><AdmissionForm /></Reveal></section></>; }
