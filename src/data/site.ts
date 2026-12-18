/** URL pública de producción. Se puede sustituir con NEXT_PUBLIC_SITE_URL al compilar. */
export const PRODUCTION_URL = "https://possible-studio.vercel.app";

export const siteConfig = {
  name: "Possible Studio",
  legalName: "Possible Studio",
  tagline: "Tu propia web no debería ser difícil ni cara. En Possible, hacer crecer tu negocio sí es posible.",
  // "Possible" y "Possible CR" son el nombre de la marca madre (possible-cr.vercel.app):
  // no se usan como nombre de este estudio, para que Google no mezcle las dos webs.
  alternateName: ["Possible Studio Costa Rica"],
  url: (process.env.NEXT_PUBLIC_SITE_URL || PRODUCTION_URL).replace(/\/$/, ""),
  founder: {
    name: "Bernal Baltodano",
    url: "https://bbaltodano-portafolio.vercel.app/",
    // Mismo @id que el JSON-LD del portafolio, para que Google una a la persona en todas las webs.
    id: "https://bbaltodano-portafolio.vercel.app/#bernal-baltodano",
    sameAs: [
      "https://bbaltodano-portafolio.vercel.app/",
      "https://github.com/bbaltodanodev-lang",
      "https://www.linkedin.com/in/bernal-baltodano",
    ],
  },

  // --- Contacto ------------------------------------------------------------
  email: "contact.possible.cr@gmail.com",
  whatsappNumber: "50662037705", // Solo dígitos, con código de país.
  phone: "+50662037705",
  phoneDisplay: "+506 6203 7705",

  // --- Ubicación / SEO local ------------------------------------------------
  // Completa cuando Possible defina estos datos.
  country: "Costa Rica",
  region: "", // Provincia, ej: "Guanacaste"
  city: "", // Ciudad, ej: "Santa Cruz"
  address: "",
  postalCode: "",
  areaServed: ["Costa Rica"],
  openingHours: "", // Ej: "Lun–Vie 8:00–17:00"
  mapsEmbedUrl: "", // URL de embed de Google Maps
  googleBusinessProfile: "", // URL de Google Business Profile

  // --- Redes sociales ---------------------------------------------------------
  social: {
    instagram: "https://www.instagram.com/possible.cr/",
    facebook: "",
    linkedin: "",
    x: "",
  },

  // --- Otras webs del dueño ----------------------------------------------------
  relatedSites: [
    { name: "Possible CR", url: "https://possible-cr.vercel.app/" },
    { name: "Possible Voice", url: "https://possiblevoice-app.vercel.app/" },
  ],
  /** Web de la marca Possible (Possible CR), de la que este estudio forma parte. */
  // Mismo @id que el JSON-LD de possible-cr.vercel.app, para que Google una las dos organizaciones.
  parentSite: { name: "Possible CR", alternateName: ["Possible", "possible.cr"], url: "https://possible-cr.vercel.app/", id: "https://possible-cr.vercel.app/#organization" },
  /** Possible Voice (otra web de Possible CR, no de Studio): mismo @id que el JSON-LD de su web. */
  voiceApp: { name: "Possible Voice", url: "https://possiblevoice-app.vercel.app/", id: "https://possiblevoice-app.vercel.app/#organization" },
} as const;

export const defaultMetadata = {
  title: "Possible Studio | Páginas web, apps y sistemas en Costa Rica",
  description:
    "Possible Studio crea páginas web, sistemas, CRM, POS, apps móviles y automatización de WhatsApp para negocios en Costa Rica. Cotiza sin compromiso.",
  /** Texto del H1 de la portada (la marca primero, para las búsquedas de "Possible Studio"). */
  h1: { es: "Possible Studio: páginas web, apps y sistemas para negocios en Costa Rica", en: "Possible Studio: websites, apps and business systems in Costa Rica" },
  keywords: ["Possible Studio", "Possible Studio Costa Rica", "Possible", "páginas web Costa Rica", "apps móviles Costa Rica", "CRM Costa Rica", "sistema POS Costa Rica", "automatización WhatsApp Costa Rica", "crear página web", "página web profesional", "diseño web Costa Rica", "desarrollo web para negocios", "comprar página web", "sitio web para empresas", "sistemas web empresariales"],
} as const;
