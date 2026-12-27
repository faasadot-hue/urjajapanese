import { programs } from "@/lib/data/programs";
import ProgramTemplate from "./ProgramTemplate";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import SchemaInjector from "@/components/seo/SchemaInjector";

export async function generateStaticParams() {
  return Object.keys(programs).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const program = programs[slug];
  
  if (!program) {
    return {
      title: "Program Not Found",
    };
  }

  return {
    title: program.title,
    description: program.metaDescription,
    openGraph: {
      title: program.title,
      description: program.metaDescription,
      type: "article",
      url: `/programs/${program.slug}`,
    },
    alternates: {
      canonical: `/programs/${program.slug}`,
    }
  };
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = programs[slug];

  if (!program) {
    notFound();
  }

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": program.hubData.title,
    "description": program.metaDescription,
    "provider": {
      "@type": "Organization",
      "name": "URJA Enexus Private Limited",
      "url": "https://urjalearning.com"
    },
    "courseMode": ["onsite", "online"],
    "inLanguage": "ja",
    "url": `https://urjalearning.com/programs/${program.slug}`
  };

  return (
    <>
      <SchemaInjector schema={courseSchema} />
      <ProgramTemplate program={program} />
    </>
  );
}
