import type { Metadata } from "next";
import { siteConfig, defaultMetadata } from "@/data/site";
import { servicePageSeo } from "@/data/seo";
import { extraServices } from "@/data/extra-services";

const organizationId = `${siteConfig.url}/#organization`;
const websiteId = `${siteConfig.url}/#website`;
const areaServed = siteConfig.areaServed.map((name) => ({ "@type": "Country", name }));

/**
 * Metadatos comunes de una página: canonical, Open Graph y Twitter.
 * Las imágenes 1200x630 las aporta el archivo opengraph-image/twitter-image de cada ruta.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "es_CR",
      siteName: siteConfig.name,
      url: path,
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}

function founderNode() {
  const { id, name, url, sameAs } = siteConfig.founder;
  return { "@type": "Person", "@id": id, name, url, sameAs: [...sameAs] };
}

export function organizationSchema() {
  const socials = Object.values(siteConfig.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": organizationId,
    name: siteConfig.name,
    alternateName: [...siteConfig.alternateName],
    url: `${siteConfig.url}/`,
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/brand/possible-icon-512.png`,
      width: 512,
      height: 512,
    },
    image: `${siteConfig.url}/brand/possible-logo.png`,
    description: siteConfig.tagline,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: { "@type": "PostalAddress", addressCountry: "CR" },
    areaServed,
    knowsAbout: [
      "Diseño de páginas web",
      "Desarrollo web",
      "Sistemas web empresariales",
      "Sistemas POS",
      "CRM a la medida",
      "Automatización de WhatsApp Business",
      "Desarrollo de apps móviles",
      "Soporte y mantenimiento web",
    ],
    founder: founderNode(),
    // Possible (possible-cr.vercel.app) es la marca madre; Possible Voice es su app.
    parentOrganization: {
      "@type": "Organization",
      "@id": siteConfig.parentSite.id,
      name: siteConfig.parentSite.name,
      alternateName: [...siteConfig.parentSite.alternateName],
      url: siteConfig.parentSite.url,
    },
    subOrganization: {
      "@type": "Organization",
      "@id": siteConfig.voiceApp.id,
      name: siteConfig.voiceApp.name,
      url: siteConfig.voiceApp.url,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: siteConfig.phone,
      email: siteConfig.email,
      availableLanguage: ["Spanish", "English"],
      areaServed,
    },
    sameAs: [...socials],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    inLanguage: "es-CR",
    name: siteConfig.name,
    alternateName: [...siteConfig.alternateName],
    url: `${siteConfig.url}/`,
    description: defaultMetadata.description,
    publisher: { "@id": organizationId },
  };
}

function serviceNode(path: keyof typeof servicePageSeo) {
  const { title, description, serviceType } = servicePageSeo[path];
  const url = `${siteConfig.url}/${path}`;
  const tiers = path in extraServices ? extraServices[path as keyof typeof extraServices].es.tiers : [];
  // "$799+" es un precio desde: se publica como mínimo, no como precio fijo.
  const offers = tiers.map(({ name, price }) => {
    const amount = price.replace(/[^0-9.]/g, "");
    return price.endsWith("+")
      ? { "@type": "Offer", name, priceCurrency: "USD", priceSpecification: { "@type": "PriceSpecification", minPrice: amount, priceCurrency: "USD" } }
      : { "@type": "Offer", name, price: amount, priceCurrency: "USD" };
  });
  return {
    ...(offers.length > 0 ? { offers } : {}),
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name: title,
    serviceType,
    description,
    provider: { "@id": organizationId },
    areaServed,
  };
}

/** Portada: WebPage + un Service por servicio. */
export function homeSchema() {
  const url = `${siteConfig.url}/`;
  const services = (Object.keys(servicePageSeo) as (keyof typeof servicePageSeo)[]).map(serviceNode);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: defaultMetadata.title,
        description: defaultMetadata.description,
        inLanguage: "es-CR",
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
      },
      ...services,
    ],
  };
}

export function servicePageSchema(path: keyof typeof servicePageSeo) {
  const { title, description } = servicePageSeo[path];
  const url = `${siteConfig.url}/${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": url, url, name: title, description,
        inLanguage: "es-CR",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      serviceNode(path),
      {
        "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: siteConfig.name, item: `${siteConfig.url}/` },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
    ],
  };
}

/** Páginas legales y de sección: WebPage (o el subtipo indicado) + migas de pan solo en JSON-LD. */
export function legalPageSchema({ title, description, path, pageType = "WebPage" }: { title: string; description: string; path: string; pageType?: string }) {
  const url = `${siteConfig.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": pageType, "@id": url, url, name: title, description,
        inLanguage: "es-CR",
        isPartOf: { "@id": websiteId },
        publisher: { "@id": organizationId },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: siteConfig.name, item: `${siteConfig.url}/` },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
    ],
  };
}

export function jsonLdScript(schema: Record<string, unknown>) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}
