import type { Metadata } from "next";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesLinks } from "@/components/sections/ServicesLinks";
import { ContactSection } from "@/components/sections/ContactSection";
import { sectionPageSeo } from "@/data/seo";
import { sectionPageCopy } from "@/data/section-pages";
import { jsonLdScript, pageMetadata, projectsPageSchema } from "@/lib/seo";

const { title, description, keywords } = sectionPageSeo["proyectos"];
const path = "/proyectos";

export const metadata: Metadata = pageMetadata({ title, description, path, keywords });

export default function ProyectosPage() {
  return (
    <>
      <ProjectsSection titleAs="h1" pageCopy={sectionPageCopy.proyectos} />
      <ServicesLinks />
      <ContactSection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(projectsPageSchema({ title, description, path })) }} />
    </>
  );
}
