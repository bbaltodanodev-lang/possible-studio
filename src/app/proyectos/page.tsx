import type { Metadata } from "next";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { sectionPageSeo } from "@/data/seo";
import { jsonLdScript, legalPageSchema, pageMetadata } from "@/lib/seo";

const { title, description, schemaType } = sectionPageSeo["proyectos"];
const path = "/proyectos";

export const metadata: Metadata = pageMetadata({ title, description, path });

export default function ProyectosPage() {
  return (
    <>
      <ProjectsSection titleAs="h1" />
      <ContactSection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(legalPageSchema({ title, description, path, pageType: schemaType })) }} />
    </>
  );
}
