import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { school } from "@/content/school";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mvmmelagaram.edu.in"),
  title: { default: `${school.name} | ${school.location}`, template: `%s | ${school.name}` },
  description: school.description,
  openGraph: { title: school.name, description: school.description, type: "website", locale: "en_IN", images: [school.heroImage] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header /><main>{children}</main><Footer /></body></html>;
}
