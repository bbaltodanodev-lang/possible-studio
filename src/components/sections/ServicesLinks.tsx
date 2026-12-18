"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/provider";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DynamicIcon } from "@/components/ui/Icons";
import { serviceCards } from "@/data/service-details";
import type { ServiceSlug } from "@/data/service-details";
import { servicesLinksCopy } from "@/data/section-pages";

const slugs = Object.keys(serviceCards) as ServiceSlug[];

/** Enlaces descriptivos a las 7 páginas de servicio (enlazado interno desde /proyectos y /contacto). */
export function ServicesLinks({ className = "bg-surface" }: { className?: string }) {
  const { lang } = useLanguage();
  const copy = servicesLinksCopy[lang];

  return (
    <section className={`${className} py-20 sm:py-24`}>
      <Container>
        <SectionHeader eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {slugs.map((slug) => (
            <li key={slug}>
              <Link
                href={`/${slug}`}
                className="group flex h-full flex-col rounded-card border border-line bg-card p-6 shadow-soft transition-colors hover:border-line-strong hover:bg-card-strong"
              >
                <span className="flex items-center justify-between gap-3 text-[15px] font-semibold text-strong">
                  {serviceCards[slug][lang].name}
                  <DynamicIcon name="arrowRight" className="size-4 shrink-0 text-brand-300" />
                </span>
                <span className="mt-1.5 text-sm leading-relaxed text-faint">{serviceCards[slug][lang].summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
