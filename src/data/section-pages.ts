import type { Locale } from "@/i18n/dictionaries";

/** Encabezados propios de /proyectos y /contacto (en la portada esas secciones usan los textos de i18n). */
export const sectionPageCopy: Record<"proyectos" | "contacto", Record<Locale, { title: string; description: string }>> = {
  proyectos: {
    es: {
      title: "Proyectos de Possible Studio: webs y sistemas hechos en Costa Rica",
      description: "Ejemplos reales de sistemas administrativos, landing pages y sitios web que hemos creado para negocios e instituciones.",
    },
    en: {
      title: "Possible Studio projects: websites and systems made in Costa Rica",
      description: "Real examples of admin systems, landing pages and websites we have built for businesses and institutions.",
    },
  },
  contacto: {
    es: {
      title: "Contacta a Possible Studio y cotiza tu proyecto",
      description: "Cuéntanos qué necesitas por WhatsApp, correo o el formulario: página web, sistema, POS, CRM, automatización de WhatsApp, app móvil o soporte. Sin compromiso y con atención directa.",
    },
    en: {
      title: "Contact Possible Studio and get a quote",
      description: "Tell us what you need on WhatsApp, by email or through the form: website, system, POS, CRM, WhatsApp automation, mobile app or support. No commitment, direct attention.",
    },
  },
};

/** Bloque de enlaces a todos los servicios en /proyectos y /contacto. */
export const servicesLinksCopy: Record<Locale, { eyebrow: string; title: string; description: string }> = {
  es: {
    eyebrow: "Servicios",
    title: "¿Qué quieres construir?",
    description: "Cada servicio tiene su página con lo que incluye, precios de referencia, plazos y preguntas frecuentes.",
  },
  en: {
    eyebrow: "Services",
    title: "What do you want to build?",
    description: "Each service has its own page with what it includes, reference prices, timelines and frequently asked questions.",
  },
};
