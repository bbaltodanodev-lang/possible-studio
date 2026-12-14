"use client";

import { privacyUi } from "@/data/privacy-controls";
import Link from "next/link";
import { useLanguage } from "@/i18n/provider";
import { siteConfig } from "@/data/site";
import { buildWhatsAppLink } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { DynamicIcon, IconMail, IconWhatsApp, IconMapPin, IconClock } from "@/components/ui/Icons";

const socialLinks = [
  { id: "instagram", href: siteConfig.social.instagram, label: "Instagram" },
  { id: "facebook", href: siteConfig.social.facebook, label: "Facebook" },
  { id: "linkedin", href: siteConfig.social.linkedin, label: "LinkedIn" },
  { id: "x", href: siteConfig.social.x, label: "X" },
].filter((social) => social.href !== "");

const columnTitleClass = "text-xs font-semibold uppercase tracking-[0.14em] text-white";
const footerLinkClass = "inline-flex items-center text-sm text-slate-300 transition-colors hover:text-brand-200 pointer-coarse:min-h-11 pointer-coarse:min-w-11";

export function Footer() {
  const { t, lang } = useLanguage();

  const navItems = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.services, href: "/#soluciones" },
    { label: t.nav.projects, href: "/#proyectos" },
    { label: t.nav.contact, href: "/#contacto" },
  ];

  const serviceItems = [
    { label: t.nav.systems, href: "/sistemas" },
    { label: t.nav.web, href: "/paginas-web" },
    { label: t.nav.pos, href: "/pos" },
    { label: t.nav.crm, href: "/crm" },
    { label: t.nav.whatsappAutomation, href: "/automatizacion-whatsapp" },
    { label: t.nav.mobileApps, href: "/apps-moviles" },
    { label: t.nav.support, href: "/soporte" },
  ];

  const legalItems = [
    { label: t.footer.privacy, href: "/privacidad" },
    { label: t.footer.terms, href: "/terminos" },
  ];

  return (
    <footer className="relative border-t border-line bg-page">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-px h-px bg-brand-gradient opacity-70"
      />

      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-3 md:gap-12 lg:grid-cols-12">
          {/* Marca */}
          <div className="md:col-span-3 lg:col-span-4">
            <Link
              href="/"
              aria-label={t.footer.brandAria}
              className="tap-area inline-flex items-center gap-3 rounded-xl"
            >
              <Logo priority={false} />
            </Link>
            <p className="mt-5 max-w-sm text-pretty text-sm leading-relaxed text-slate-300">
              {t.footer.tagline}
            </p>
          </div>

          {/* Enlaces */}
          <nav aria-label={t.footer.navHeading} className="lg:col-span-2">
            <h2 className={columnTitleClass}>{t.footer.navHeading}</h2>
            <ul className="mt-4 space-y-3 pointer-coarse:space-y-0">
              {navItems.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Servicios */}
          <nav aria-label={t.footer.servicesHeading} className="lg:col-span-3">
            <h2 className={columnTitleClass}>{t.footer.servicesHeading}</h2>
            <ul className="mt-4 space-y-3 pointer-coarse:space-y-0">
              {serviceItems.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contacto */}
          <div className="lg:col-span-3">
            <h2 className={columnTitleClass}>{t.footer.contactHeading}</h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group flex items-start gap-3 text-slate-300 transition-colors hover:text-brand-200 pointer-coarse:min-h-11"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand-300 transition-colors group-hover:bg-brand-tint-strong">
                    <IconMail className="size-4" />
                  </span>
                  <span translate="no" className="min-w-0 wrap-anywhere pt-2">{siteConfig.email}</span>
                </a>
              </li>

              {siteConfig.whatsappNumber ? (
                <li>
                  <a
                    href={buildWhatsAppLink(siteConfig.whatsappNumber, t.whatsapp.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 text-slate-300 transition-colors hover:text-brand-200 pointer-coarse:min-h-11"
                  >
                    <span className="sr-only">WhatsApp: </span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-emerald-500/15 text-emerald-300">
                      <IconWhatsApp className="size-4" />
                    </span>
                    <span className="pt-2">{siteConfig.phoneDisplay}</span>
                  </a>
                </li>
              ) : null}

              <li className="flex items-center gap-3 text-slate-300">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand-300">
                  <IconMapPin className="size-4" />
                </span>
                <span className="pt-2">{siteConfig.country}</span>
              </li>

              {siteConfig.openingHours ? (
                <li className="flex items-center gap-3 text-slate-300">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand-300">
                    <IconClock className="size-4" />
                  </span>
                  <span className="pt-2">{siteConfig.openingHours}</span>
                </li>
              ) : null}

              {siteConfig.address ? (
                <li className="flex items-center gap-3 text-slate-300">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand-300">
                    <IconMapPin className="size-4" />
                  </span>
                  <span className="pt-2">{siteConfig.address}</span>
                </li>
              ) : null}
            </ul>

            {socialLinks.length > 0 ? (
              <div className="mt-6">
                <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-faint">
                  {t.footer.socialHeading}
                </h3>
                <ul className="mt-3 flex items-center gap-3">
                  {socialLinks.map((social) => (
                    <li key={social.id}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="tap-area grid size-10 place-items-center rounded-full bg-card text-faint ring-1 ring-inset ring-line transition-colors hover:text-brand-200 hover:ring-line-strong"
                      >
                        <DynamicIcon
                          name={social.id === "x" ? "share" : social.id}
                          className="size-4"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>

        <div aria-hidden="true" className="mt-12 h-px w-full bg-brand-gradient opacity-45" />

        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl space-y-1 text-xs leading-relaxed text-faint">
            <p>
              © {new Date().getFullYear()} <span translate="no">{siteConfig.legalName}</span>. <span>{t.footer.rights}</span>
            </p>
            <p>
              <span>{t.footer.founder}</span>{" "}
              <a
                href={siteConfig.founder.url}
                rel="author"
                translate="no"
                className="inline-flex min-h-6 items-center text-slate-300 underline-offset-4 transition-colors hover:text-brand-200 hover:underline"
              >
                {siteConfig.founder.name}
              </a>
            </p>
            <p>
              <span>{t.footer.related}</span>{" "}
              {siteConfig.relatedSites.map((site, index) => (
                <span key={site.url}>
                  {index > 0 ? ", " : null}
                  <a
                    href={site.url}
                    translate="no"
                    className="inline-flex min-h-6 items-center text-slate-300 underline-offset-4 transition-colors hover:text-brand-200 hover:underline"
                  >
                    {site.name}
                  </a>
                </span>
              ))}
            </p>
          </div>
          <nav aria-label={t.footer.legalHeading} className="w-full sm:w-auto">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:justify-end">
              <li>
                <button
                  type="button"
                  className="min-h-11 rounded px-1 text-left text-xs text-slate-300 underline-offset-4 hover:text-brand-200 hover:underline focus-visible:outline-2 focus-visible:outline-brand-300"
                  onClick={() => window.dispatchEvent(new Event("possible:privacy-settings"))}
                >
                  {privacyUi[lang].settings}
                </button>
              </li>
              {legalItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center rounded px-1 text-xs text-slate-300 underline-offset-4 transition-colors hover:text-brand-200 hover:underline focus-visible:outline-2 focus-visible:outline-brand-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
