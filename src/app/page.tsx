import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import WhoWeAre from "@/components/sections/WhoWeAre";
import AudiencePaths from "@/components/sections/AudiencePaths";
import ClosingCTA from "@/components/sections/ClosingCTA";
import SchemaInjector from "@/components/seo/SchemaInjector";

export const metadata: Metadata = {
  title: "Japanese Language Course & Japan Career Programs India | URJA",
  description: "Structured Japanese training N5–N1, business Japanese, and Japan career programs for students and professionals. 7,000+ trained.",
  openGraph: {
    title: "Japanese Language Course & Japan Career Programs India | URJA",
    description: "Structured Japanese training N5–N1, business Japanese, and Japan career programs for students and professionals. 7,000+ trained.",
    type: "website",
    url: "https://urjalearning.com",
    siteName: "URJA",
  }
};

const homeSchema = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  "name": "URJA Enexus Private Limited",
  "url": "https://urjalearning.com",
  "telephone": "+91 7208090120",
  "email": "connect@urjalearning.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "[Full address]",
    "addressLocality": "[City]",
    "addressRegion": "Maharashtra",
    "addressCountry": "IN"
  },
  "founder": {
    "@type": "Person",
    "name": "Prachi Jadhav"
  },
  "foundingDate": "2014",
  "areaServed": "IN",
  "knowsLanguage": ["Japanese", "English", "Hindi", "Marathi"],
  "sameAs": [
    "https://www.linkedin.com/company/urja-japanese-learning-and-consulting/posts/?feedView=all",
    "https://www.instagram.com/urja_japanese_learning/?hl=en",
    "https://www.youtube.com/@URJA_Japanese",
    "https://www.facebook.com/urjajapanese/"
  ]
};

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <SchemaInjector schema={homeSchema} />
      <HeroSection />
      <WhoWeAre />
      <AudiencePaths />
      <ClosingCTA />
    </div>
  );
}
