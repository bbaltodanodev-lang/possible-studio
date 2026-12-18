import type { Metadata } from "next";
import { siteConfig, defaultMetadata } from "@/data/site";
import { servicePageSeo } from "@/data/seo";
import { extraServices } from "@/data/extra-services";
import { posContent } from "@/data/pos";
import { supportContent } from "@/data/support";
import { serviceDetails } from "@/data/service-details";
import type { ServiceSlug } from "@/data/service-details";
import { es } from "@/i18n/es";
import { projects } from "@/data/projects";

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
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  keywords?: readonly string[];
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords: [...keywords] } : {}),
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
    // Possible CR (possible-cr.vercel.app) es la organización madre de Studio y de Possible Voice.
    parentOrganization: {
      "@type": "Organization",
      "@id": siteConfig.parentSite.id,
      name: siteConfig.parentSite.name,
      alternateName: [...siteConfig.parentSite.alternateName],
      url: siteConfig.parentSite.url,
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

type Tier = { readonly name: string; readonly price: string };

/** Planes con precio publicado de cada servicio (los que dicen "Cotización" no se publican como Offer). */
function serviceTiers(path: ServiceSlug): readonly Tier[] {
  switch (path) {
    case "paginas-web": return es.webPricing.tiers;
    case "sistemas": return es.systemsPricing.tiers;
    case "pos": return posContent.es.tiers;
    case "soporte": return [];
    default: return extraServices[path].es.tiers;
  }
}

function serviceOffers(path: ServiceSlug) {
  const url = `${siteConfig.url}/${path}`;
  if (path === "soporte") {
    // Planes mensuales de soporte con precio en dólares ("$50" al mes).
    return supportContent.es.plans
      .filter(({ price }) => /\d/.test(price))
      .map(({ name, price, description }) => ({
        "@type": "Offer", name, description, url, priceCurrency: "USD", price: price.replace(/[^0-9.]/g, ""),
        priceSpecification: { "@type": "UnitPriceSpecification", price: price.replace(/[^0-9.]/g, ""), priceCurrency: "USD", unitCode: "MON", unitText: "mes" },
      }));
  }
  // "$799+" es un precio desde: se publica como mínimo, no como precio fijo.
  return serviceTiers(path)
    .filter(({ price }) => /\d/.test(price))
    .map(({ name, price }) => {
      const amount = price.replace(/[^0-9.]/g, "");
      return price.endsWith("+")
        ? { "@type": "Offer", name, url, priceCurrency: "USD", priceSpecification: { "@type": "PriceSpecification", minPrice: amount, priceCurrency: "USD" } }
        : { "@type": "Offer", name, url, price: amount, priceCurrency: "USD" };
    });
}

/** Possible Studio como proveedor, parte de Possible CR (mismos @id en las tres webs). */
const providerNode = {
  "@type": "Organization",
  "@id": organizationId,
  name: siteConfig.name,
  url: `${siteConfig.url}/`,
  parentOrganization: { "@id": siteConfig.parentSite.id },
};

function serviceNode(path: ServiceSlug) {
  const { title, description, serviceType } = servicePageSeo[path];
  const url = `${siteConfig.url}/${path}`;
  const offers = serviceOffers(path);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name: title,
    serviceType,
    description,
    provider: providerNode,
    brand: { "@id": siteConfig.parentSite.id },
    areaServed,
    availableLanguage: ["es", "en"],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${siteConfig.url}/contacto`,
      servicePhone: { "@type": "ContactPoint", telephone: siteConfig.phone, email: siteConfig.email, contactType: "sales", areaServed },
    },
    termsOfService: `${siteConfig.url}/terminos`,
    ...(offers.length > 0 ? { offers } : {}),
  };
}

/** Portada: WebPage + un Service por servicio. */
export function homeSchema() {
  const url = `${siteConfig.url}/`;
  const services = (Object.keys(servicePageSeo) as ServiceSlug[]).map(serviceNode);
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

export function servicePageSchema(path: ServiceSlug) {
  const { title, description } = servicePageSeo[path];
  const url = `${siteConfig.url}/${path}`;
  const { faq } = serviceDetails[path].content.es;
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
      // Las mismas preguntas se muestran en la página (sección "Preguntas frecuentes").
      {
        "@type": "FAQPage", "@id": `${url}#faq`, url, inLanguage: "es-CR",
        isPartOf: { "@id": url },
        mainEntity: faq.map(([question, answer]) => ({
          "@type": "Question", name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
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

/** Páginas legales y de sección: WebPage (o el subtipo indicado) + migas de pan solo en JSON-LD. */
export function legalPageSchema({ title, description, path, pageType = "WebPage", mainEntity, extraNodes = [] }: { title: string; description: string; path: string; pageType?: string; mainEntity?: Record<string, unknown>; extraNodes?: Record<string, unknown>[] }) {
  const url = `${siteConfig.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": pageType, "@id": url, url, name: title, description,
        inLanguage: "es-CR",
        isPartOf: { "@id": websiteId },
        publisher: { "@id": organizationId },
        ...(mainEntity ? { mainEntity } : {}),
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      ...extraNodes,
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

/** /proyectos: CollectionPage con la lista de proyectos reales (src/data/projects.ts). */
export function projectsPageSchema({ title, description, path }: { title: string; description: string; path: string }) {
  const url = `${siteConfig.url}${path}`;
  const listId = `${url}#proyectos`;
  return legalPageSchema({
    title, description, path, pageType: "CollectionPage",
    mainEntity: { "@id": listId },
    extraNodes: [{
      "@type": "ItemList", "@id": listId, name: title, numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem", position: index + 1,
        item: {
          "@type": "CreativeWork", name: project.name, description: project.description, genre: project.category,
          image: `${siteConfig.url}${project.image}`,
          ...(project.url ? { url: project.url } : {}),
          ...(project.technologies?.length ? { keywords: project.technologies.join(", ") } : {}),
          creator: { "@id": organizationId },
        },
      })),
    }],
  });
}

/** /contacto: ContactPage cuyo tema principal es Possible Studio con sus datos de contacto reales. */
export function contactPageSchema({ title, description, path }: { title: string; description: string; path: string }) {
  return legalPageSchema({ title, description, path, pageType: "ContactPage", mainEntity: { "@id": organizationId } });
}

export function jsonLdScript(schema: Record<string, unknown>) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}
