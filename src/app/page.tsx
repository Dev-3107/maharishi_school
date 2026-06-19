import { AboutSchool, AdmissionCta, ContactStrip, FeatureGrid, Founders, GalleryPreview, Hero, Testimonials, Timeline } from "@/sections/HomeSections";

export default function Home() {
  return <><Hero /><AboutSchool /><Founders /><Timeline /><FeatureGrid /><FeatureGrid kind="facilities" limit={6} /><GalleryPreview /><Testimonials /><AdmissionCta /><ContactStrip /></>;
}
