"use client";

import { useLanguage } from "@/i18n/provider";
import type { Locale } from "@/i18n/dictionaries";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCarousel } from "./ProjectCarousel";

/** `pageCopy` reemplaza el título y la descripción de la portada cuando la sección es la página /proyectos. */
export function ProjectsSection({ titleAs = "h2", pageCopy }: { titleAs?: "h1" | "h2"; pageCopy?: Record<Locale, { title: string; description: string }> }) {
  const { t, lang } = useLanguage();
  const copy = pageCopy?.[lang];

  return (
    <section id="proyectos" className="bg-black py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow={t.projects.eyebrow}
          title={copy?.title ?? t.projects.title}
          description={copy?.description ?? t.projects.description}
          titleAs={titleAs}
        />
        <div className="mt-12">
          <ProjectCarousel />
        </div>
      </Container>
    </section>
  );
}