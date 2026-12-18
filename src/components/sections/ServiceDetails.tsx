"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/provider";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DynamicIcon, IconWhatsApp } from "@/components/ui/Icons";
import { siteConfig } from "@/data/site";
import { buildWhatsAppLink, cn } from "@/lib/utils";
import { serviceCards, serviceDetailLabels, serviceDetails } from "@/data/service-details";
import type { ServiceSlug } from "@/data/service-details";

const cardClass = "rounded-card border border-line bg-card p-6 shadow-soft";

function Wrap({ bare, className, children }: { bare: boolean; className: string; children: React.ReactNode }) {
  if (bare) return <section className="py-16 text-left sm:py-20">{children}</section>;
  return (
    <section className={cn(className, "py-20 sm:py-24")}>
      <Container>{children}</Container>
    </section>
  );
}

/**
 * Contenido de profundidad de una página de servicio: para quién es, problemas que resuelve,
 * cómo se contrata, preguntas frecuentes visibles y servicios relacionados.
 * `bare` quita fondos y contenedor cuando la página ya va dentro de uno (/soporte).
 */
export function ServiceDetails({ slug, bare = false }: { slug: ServiceSlug; bare?: boolean }) {
  const { lang } = useLanguage();
  const detail = serviceDetails[slug];
  const t = detail.content[lang];
  const l = serviceDetailLabels[lang];

  return (
    <>
      <Wrap bare={bare} className="bg-surface">
        <SectionHeader eyebrow={l.audienceEyebrow} title={t.audienceTitle} description={t.audienceDescription} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {t.audience.map((item) => (
            <li key={item} className={cn(cardClass, "flex items-start gap-4")}>
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand-300">
                <DynamicIcon name="checkCircle" className="size-4" />
              </span>
              <span className="pt-1 text-[15px] leading-relaxed text-body">{item}</span>
            </li>
          ))}
        </ul>

        <SectionHeader eyebrow={l.problemsEyebrow} title={t.problemsTitle} className="mt-16" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {t.problems.map(([problem, solution]) => (
            <article key={problem} className={cardClass}>
              <h3 className="text-[15px] font-semibold text-strong">{problem}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-faint">{solution}</p>
            </article>
          ))}
        </div>
      </Wrap>

      <Wrap bare={bare} className="bg-page">
        <SectionHeader eyebrow={l.processEyebrow} title={t.processTitle} description={t.processDescription} />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.process.map(([step, description], index) => (
            <li key={step} className={cardClass}>
              <span className="text-sm font-bold tracking-widest text-brand-400">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-bold tracking-tight text-strong">{step}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-faint">{description}</p>
            </li>
          ))}
        </ol>
      </Wrap>

      <Wrap bare={bare} className="bg-surface">
        <SectionHeader eyebrow={l.faqEyebrow} title={t.faqTitle} />
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {t.faq.map(([question, answer]) => (
            <article key={question} className={cardClass}>
              <h3 className="text-base font-semibold text-strong">{question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-faint">{answer}</p>
            </article>
          ))}
        </div>
      </Wrap>

      <Wrap bare={bare} className="bg-page">
        <SectionHeader eyebrow={l.relatedEyebrow} title={l.relatedTitle} description={l.relatedDescription} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {detail.related.map((related) => (
            <li key={related}>
              <Link href={`/${related}`} className={cn(cardClass, "group flex h-full flex-col transition-colors hover:border-line-strong hover:bg-card-strong")}>
                <span className="flex items-center justify-between gap-3 text-[15px] font-semibold text-strong">
                  {serviceCards[related][lang].name}
                  <DynamicIcon name="arrowRight" className="size-4 shrink-0 text-brand-300" />
                </span>
                <span className="mt-1.5 text-sm leading-relaxed text-faint">{serviceCards[related][lang].summary}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/proyectos" className={cn(cardClass, "group flex h-full flex-col transition-colors hover:border-line-strong hover:bg-card-strong")}>
              <span className="flex items-center justify-between gap-3 text-[15px] font-semibold text-strong">
                {l.projectsLink}
                <DynamicIcon name="arrowRight" className="size-4 shrink-0 text-brand-300" />
              </span>
              <span className="mt-1.5 text-sm leading-relaxed text-faint">{l.projectsSummary}</span>
            </Link>
          </li>
        </ul>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={buildWhatsAppLink(siteConfig.whatsappNumber, t.whatsappMessage)} target="_blank" rel="noopener noreferrer" size="lg">
            <IconWhatsApp className="size-4" />
            <span>{l.ctaWhatsApp}</span>
          </Button>
          <Button href="/contacto" size="lg" variant="secondary">
            {l.ctaContact}
          </Button>
        </div>
      </Wrap>
    </>
  );
}
