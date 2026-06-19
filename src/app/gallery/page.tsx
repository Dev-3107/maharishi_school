import { PageHero } from "@/components/PageHero";
import { GalleryPreview } from "@/sections/HomeSections";

export const metadata = { title: "Gallery" };
export default function GalleryPage() { return <><PageHero eyebrow="Gallery" title="See school life in full colour" text="A glimpse into learning, creativity, celebrations, wellbeing, and friendship at MVM." /><GalleryPreview all /></>; }
