import { PageHero } from "@/components/PageHero";
import { FeatureGrid } from "@/sections/HomeSections";

export const metadata = { title: "Academics" };
export default function AcademicsPage() { return <><PageHero eyebrow="Academics" title="Curiosity leads the way" text="Strong fundamentals, thoughtful guidance, and meaningful experiences help every child love learning." /><FeatureGrid /><FeatureGrid kind="facilities" /></>; }
