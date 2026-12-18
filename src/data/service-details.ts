import type { Locale } from "@/i18n/dictionaries";

/**
 * Contenido de profundidad de cada página de servicio: para quién es, qué problemas resuelve,
 * cómo se contrata, preguntas frecuentes (visibles en la página y en el JSON-LD FAQPage)
 * y servicios relacionados.
 *
 * Reglas: solo datos que ya publica el sitio (precios de referencia, plazos, alcances de cada plan,
 * términos y condiciones). Nada de precios, clientes, reseñas ni funciones inventadas.
 */

export type ServiceSlug =
  | "paginas-web"
  | "sistemas"
  | "pos"
  | "crm"
  | "automatizacion-whatsapp"
  | "apps-moviles"
  | "soporte";

export interface ServiceDetailContent {
  audienceTitle: string;
  audienceDescription: string;
  audience: readonly string[];
  problemsTitle: string;
  /** [problema, cómo lo resuelve el servicio] */
  problems: readonly (readonly [string, string])[];
  processTitle: string;
  processDescription: string;
  /** [paso, descripción] */
  process: readonly (readonly [string, string])[];
  faqTitle: string;
  /** [pregunta, respuesta] */
  faq: readonly (readonly [string, string])[];
  /** Mensaje con el que se abre WhatsApp desde esta página. */
  whatsappMessage: string;
}

export interface ServiceDetail {
  /** Palabra clave principal (una intención por página) y secundarias. Solo español: el sitio indexa en español. */
  keyword: string;
  secondaryKeywords: readonly string[];
  /** Servicios que se enlazan al final de la página. */
  related: readonly ServiceSlug[];
  content: Record<Locale, ServiceDetailContent>;
}

/** Nombre corto y resumen de cada servicio para las tarjetas de "servicios relacionados". */
export const serviceCards: Record<ServiceSlug, Record<Locale, { name: string; summary: string }>> = {
  "paginas-web": {
    es: { name: "Páginas web profesionales", summary: "Landing pages y sitios completos, rápidos y adaptados al celular." },
    en: { name: "Professional websites", summary: "Landing pages and full websites, fast and mobile-ready." },
  },
  sistemas: {
    es: { name: "Sistemas web empresariales", summary: "Ventas, gastos, inventario, clientes y reportes en un solo sistema." },
    en: { name: "Business web systems", summary: "Sales, expenses, inventory, customers and reports in one system." },
  },
  pos: {
    es: { name: "Sistemas POS", summary: "Punto de venta con caja, inventario y reportes para comercios." },
    en: { name: "POS systems", summary: "Point of sale with cash register, inventory and reports for shops." },
  },
  crm: {
    es: { name: "CRM a la medida", summary: "Clientes, embudo de ventas, tareas y seguimiento en un mismo lugar." },
    en: { name: "Custom CRM", summary: "Customers, sales pipeline, tasks and follow-up in one place." },
  },
  "automatizacion-whatsapp": {
    es: { name: "Automatización de WhatsApp", summary: "Respuestas automáticas, catálogo y avisos con la API oficial." },
    en: { name: "WhatsApp automation", summary: "Automatic replies, catalog and notices with the official API." },
  },
  "apps-moviles": {
    es: { name: "Apps móviles", summary: "Apps para Android y iPhone con reservas, pedidos y notificaciones." },
    en: { name: "Mobile apps", summary: "Android and iPhone apps with bookings, orders and notifications." },
  },
  soporte: {
    es: { name: "Soporte y mantenimiento web", summary: "Planes mensuales para mantener tu web actualizada y estable." },
    en: { name: "Web support and maintenance", summary: "Monthly plans to keep your website updated and stable." },
  },
};

/** Textos comunes de las secciones nuevas. */
export const serviceDetailLabels: Record<Locale, {
  audienceEyebrow: string;
  problemsEyebrow: string;
  processEyebrow: string;
  faqEyebrow: string;
  relatedEyebrow: string;
  relatedTitle: string;
  relatedDescription: string;
  projectsLink: string;
  projectsSummary: string;
  ctaWhatsApp: string;
  ctaContact: string;
  problemLabel: string;
}> = {
  es: {
    audienceEyebrow: "Para quién es",
    problemsEyebrow: "Problemas que resuelve",
    processEyebrow: "Cómo funciona",
    faqEyebrow: "Preguntas frecuentes",
    relatedEyebrow: "Servicios relacionados",
    relatedTitle: "También te puede servir",
    relatedDescription: "Muchos negocios combinan servicios. Mira cómo se complementan o escríbenos y lo vemos juntos.",
    projectsLink: "Proyectos realizados",
    projectsSummary: "Webs y sistemas reales hechos por Possible Studio.",
    ctaWhatsApp: "Cotizar por WhatsApp",
    ctaContact: "Ir a contacto",
    problemLabel: "Problema",
  },
  en: {
    audienceEyebrow: "Who it is for",
    problemsEyebrow: "Problems it solves",
    processEyebrow: "How it works",
    faqEyebrow: "Frequently asked questions",
    relatedEyebrow: "Related services",
    relatedTitle: "You might also need",
    relatedDescription: "Many businesses combine services. See how they fit together or message us and we will look at it together.",
    projectsLink: "Our projects",
    projectsSummary: "Real websites and systems built by Possible Studio.",
    ctaWhatsApp: "Get a quote on WhatsApp",
    ctaContact: "Go to contact",
    problemLabel: "Problem",
  },
};

const quoteStepEs: readonly [string, string] = [
  "Propuesta por escrito",
  "Te enviamos el alcance, los entregables, el precio, la forma de pago, los plazos y las revisiones incluidas. Puedes pedir cambios o rechazarla antes de aceptar.",
];
const quoteStepEn: readonly [string, string] = [
  "Written proposal",
  "We send you the scope, deliverables, price, payment terms, timeline and included revisions. You can ask for changes or decline it before accepting.",
];

export const serviceDetails: Record<ServiceSlug, ServiceDetail> = {
  "paginas-web": {
    keyword: "páginas web en Costa Rica",
    secondaryKeywords: ["diseño web Costa Rica", "crear página web para mi negocio", "precio de página web en Costa Rica", "landing page Costa Rica", "sitio web profesional"],
    related: ["soporte", "automatizacion-whatsapp", "apps-moviles"],
    content: {
      es: {
        audienceTitle: "Una página web para negocios que quieren que los encuentren",
        audienceDescription: "Hacemos la web de tu negocio desde cero, con tu marca, tus textos y un contacto directo por WhatsApp.",
        audience: [
          "Negocios que hoy solo tienen Instagram o Facebook y quieren un sitio propio con su dominio.",
          "Emprendimientos que lanzan un producto o servicio y necesitan una landing page para presentarlo.",
          "Restaurantes, cafeterías y comercios que quieren mostrar su menú, ubicación y recibir pedidos o consultas.",
          "Empresas con una web vieja, lenta o que no se ve bien en el celular.",
        ],
        problemsTitle: "Lo que cambia con una web bien hecha",
        problems: [
          ["Tus clientes no te encuentran en Google.", "La web sale con SEO técnico: títulos, descripciones, sitemap y velocidad para que Google la entienda y la muestre."],
          ["Dependes de una red social que no controlas.", "Tienes un sitio propio con dominio personalizado, donde decides qué se muestra y cómo."],
          ["Tu página carga lento o se ve mal en el teléfono.", "Diseño responsive para teléfono, tablet y computadora, con carga optimizada."],
          ["Las consultas llegan desordenadas.", "Formulario de contacto y botón de WhatsApp para que cada cliente te escriba con un clic."],
        ],
        processTitle: "Cómo contratar tu página web",
        processDescription: "Un proceso corto y claro, con comunicación directa en cada paso.",
        process: [
          ["Conversación inicial", "Nos cuentas por WhatsApp, correo o el formulario qué vende tu negocio, qué secciones necesitas y qué webs te gustan."],
          quoteStepEs,
          ["Diseño y desarrollo", "Construimos la página con tu logo, tus fotos y tus textos, adaptada a teléfono, tablet y computadora."],
          ["Revisión", "Revisas la página y pides los ajustes dentro de las revisiones acordadas."],
          ["Publicación", "Configuramos el dominio y la publicamos. Después puedes seguir con un plan de soporte."],
        ],
        faqTitle: "Preguntas frecuentes sobre páginas web",
        faq: [
          ["¿Cuánto cuesta una página web con Possible Studio?", "Los precios de referencia son: Landing page $119.99, Web profesional $249.99 y Web avanzada desde $600 (USD). El precio final depende del alcance y queda por escrito en la propuesta antes de empezar."],
          ["¿Cuánto tarda en estar lista?", "Como referencia: la Landing page tarda de 1 a 2 semanas, la Web profesional de 2 a 4 semanas y la Web avanzada de 4 a 8 semanas. El plazo exacto se acuerda en la propuesta."],
          ["¿Incluye dominio y hosting?", "La Web profesional incluye dominio y hosting el primer año; en los demás planes se indica en la propuesta. Desde el segundo año, mantener hosting y dominio cuesta $20 al año y se gestiona junto con un plan de soporte."],
          ["¿Mi página va a aparecer en Google?", "Toda web sale con SEO técnico (básico en la Landing page y avanzado con Google Search Console en la Web profesional). Nadie puede garantizar una posición en Google, pero la página queda lista para que Google la rastree e indexe."],
          ["¿Se verá bien en el celular?", "Sí. Todas las páginas son responsive: funcionan en teléfonos, tablets y computadoras."],
          ["¿Puedo hacer cambios después de publicarla?", "Sí. Puedes contratar Soporte Esencial ($50 al mes) o Soporte Profesional ($100 al mes), o pedir un cambio puntual que se cotiza aparte."],
        ],
        whatsappMessage: "Hola, quiero cotizar una página web para mi negocio.",
      },
      en: {
        audienceTitle: "A website for businesses that want to be found",
        audienceDescription: "We build your business website from scratch, with your brand, your copy and direct contact through WhatsApp.",
        audience: [
          "Businesses that only have Instagram or Facebook and want their own site and domain.",
          "Startups launching a product or service that need a landing page to present it.",
          "Restaurants, cafés and shops that want to show their menu and location and receive orders or questions.",
          "Companies with an old or slow website that does not look good on phones.",
        ],
        problemsTitle: "What changes with a well-built website",
        problems: [
          ["Customers cannot find you on Google.", "Your site ships with technical SEO: titles, descriptions, sitemap and speed so Google can understand and show it."],
          ["You depend on a social network you do not control.", "You get your own site and domain, where you decide what is shown and how."],
          ["Your page is slow or looks bad on phones.", "Responsive design for phone, tablet and computer, with optimized loading."],
          ["Inquiries arrive scattered.", "Contact form and WhatsApp button so every customer can reach you in one click."],
        ],
        processTitle: "How to hire your website",
        processDescription: "A short, clear process with direct communication at every step.",
        process: [
          ["First conversation", "Tell us on WhatsApp, by email or through the form what your business sells, which sections you need and which websites you like."],
          quoteStepEn,
          ["Design and development", "We build the site with your logo, photos and copy, adapted to phone, tablet and computer."],
          ["Review", "You review the site and request adjustments within the agreed revisions."],
          ["Launch", "We set up the domain and publish it. Afterwards you can continue with a support plan."],
        ],
        faqTitle: "Website FAQ",
        faq: [
          ["How much does a website with Possible Studio cost?", "Reference prices: Landing page $119.99, Professional website $249.99 and Advanced website from $600 (USD). The final price depends on scope and is set in writing in the proposal before we start."],
          ["How long does it take?", "As a reference: a Landing page takes 1 to 2 weeks, a Professional website 2 to 4 weeks and an Advanced website 4 to 8 weeks. The exact timeline is agreed in the proposal."],
          ["Are domain and hosting included?", "The Professional website includes domain and hosting for the first year; for other plans it is stated in the proposal. From the second year, keeping hosting and domain costs $20 per year and is managed together with a support plan."],
          ["Will my website show up on Google?", "Every site ships with technical SEO (basic on the Landing page, advanced with Google Search Console on the Professional website). Nobody can guarantee a Google ranking, but the site is ready for Google to crawl and index it."],
          ["Will it look good on phones?", "Yes. Every site is responsive: it works on phones, tablets and computers."],
          ["Can I make changes after launch?", "Yes. You can hire Essential Support ($50 per month) or Professional Support ($100 per month), or request a one-off change quoted separately."],
        ],
        whatsappMessage: "Hi, I would like a quote for a website for my business.",
      },
    },
  },

  sistemas: {
    keyword: "sistemas web empresariales en Costa Rica",
    secondaryKeywords: ["software a la medida Costa Rica", "sistema administrativo para empresas", "sistema de inventario y ventas", "digitalizar procesos de un negocio", "desarrollo de software en Costa Rica"],
    related: ["pos", "crm", "soporte"],
    content: {
      es: {
        audienceTitle: "Un sistema para negocios que ya no caben en una hoja de cálculo",
        audienceDescription: "Diseñamos un sistema web con los módulos que tu operación necesita, sin funciones de relleno.",
        audience: [
          "Negocios que llevan ventas, gastos o inventario en Excel, en papel o en varios archivos.",
          "Empresas con empleados que necesitan acceso con usuarios, roles y permisos.",
          "Instituciones y organizaciones que quieren centralizar procesos internos, como membresías, ingresos o agenda.",
          "Dueños que necesitan reportes claros para decidir con datos y no de memoria.",
        ],
        problemsTitle: "Problemas que resuelve un sistema a la medida",
        problems: [
          ["La información está repartida en hojas de cálculo.", "Todo queda en una base de datos central, organizada y disponible para quien tenga acceso."],
          ["Hay errores de cálculo y registros duplicados.", "El sistema hace los cálculos y valida los datos, lo que reduce los errores manuales."],
          ["No sabes con certeza cuánto ganas.", "Un dashboard muestra ingresos, gastos, ganancias y estadísticas por periodo."],
          ["Todos pueden ver y cambiar todo.", "Usuarios con roles y permisos: cada persona ve y edita solo lo que le corresponde."],
        ],
        processTitle: "Cómo se construye tu sistema",
        processDescription: "Empezamos por entender tus procesos; el software viene después.",
        process: [
          ["Diagnóstico", "Revisamos cómo trabajas hoy, qué procesos quieres digitalizar y qué información necesitas ver."],
          quoteStepEs,
          ["Diseño de pantallas y datos", "Definimos el dashboard, los módulos, los usuarios y la estructura de la base de datos."],
          ["Desarrollo y revisión", "Construimos el sistema y lo revisas antes de ponerlo en uso, con los ajustes acordados."],
          ["Puesta en marcha", "Lo dejamos funcionando para tu equipo y puedes continuar con soporte y mejoras."],
        ],
        faqTitle: "Preguntas frecuentes sobre sistemas web",
        faq: [
          ["¿Qué es un sistema web empresarial?", "Es un programa que se usa desde el navegador para registrar y consultar la información del negocio: ventas, gastos, clientes, inventario, reportes y usuarios. Funciona en computadora, tablet o teléfono compatibles."],
          ["¿Cuánto cuesta un sistema a la medida?", "Los precios de referencia son: Básico $349.99 y Estándar $529.99 (USD). El plan A la medida se cotiza según los requerimientos de tu negocio."],
          ["¿Cuánto tarda el desarrollo?", "Como referencia, el plan Básico tarda de 1 a 2 semanas y el Estándar de 2 a 3 semanas. Un sistema a la medida depende de su alcance y el plazo se fija en la propuesta."],
          ["¿Tengo que instalar algo?", "No hace falta instalar programas en cada equipo: es un sistema web y se usa desde el navegador."],
          ["¿Puedo pedir solo las funciones que necesito?", "Sí. Diseño, funciones, usuarios, roles, dashboard y reportes se definen según lo que tu negocio realmente usa."],
          ["¿Quién es dueño del sistema?", "Una vez pagado en su totalidad y entregado, recibes los archivos fuente, la documentación y los accesos pactados en el documento del proyecto, con los derechos de uso sobre el trabajo creado para ti."],
        ],
        whatsappMessage: "Hola, quiero cotizar un sistema web para mi negocio.",
      },
      en: {
        audienceTitle: "A system for businesses that have outgrown spreadsheets",
        audienceDescription: "We design a web system with the modules your operation needs, with no filler features.",
        audience: [
          "Businesses tracking sales, expenses or inventory in Excel, on paper or across several files.",
          "Companies with employees who need access with users, roles and permissions.",
          "Institutions and organizations that want to centralize internal processes such as memberships, income or scheduling.",
          "Owners who need clear reports to decide with data, not from memory.",
        ],
        problemsTitle: "Problems a custom system solves",
        problems: [
          ["Information is spread across spreadsheets.", "Everything lives in one central database, organized and available to whoever has access."],
          ["There are calculation errors and duplicated records.", "The system does the math and validates data, reducing manual errors."],
          ["You are not sure how much you earn.", "A dashboard shows income, expenses, profit and statistics by period."],
          ["Everyone can see and change everything.", "Users with roles and permissions: each person sees and edits only what they should."],
        ],
        processTitle: "How your system is built",
        processDescription: "We start by understanding your processes; the software comes after.",
        process: [
          ["Assessment", "We review how you work today, which processes you want to digitize and what information you need to see."],
          quoteStepEn,
          ["Screens and data design", "We define the dashboard, modules, users and database structure."],
          ["Development and review", "We build the system and you review it before using it, with the agreed adjustments."],
          ["Go-live", "We leave it running for your team and you can continue with support and improvements."],
        ],
        faqTitle: "Business system FAQ",
        faq: [
          ["What is a business web system?", "It is software you use from the browser to record and check your business information: sales, expenses, customers, inventory, reports and users. It works on compatible computers, tablets and phones."],
          ["How much does a custom system cost?", "Reference prices: Basic $349.99 and Standard $529.99 (USD). The Custom plan is quoted based on your business requirements."],
          ["How long does development take?", "As a reference, Basic takes 1 to 2 weeks and Standard 2 to 3 weeks. A custom system depends on its scope and the timeline is set in the proposal."],
          ["Do I need to install anything?", "There is no need to install software on each device: it is a web system used from the browser."],
          ["Can I ask for only the features I need?", "Yes. Design, features, users, roles, dashboard and reports are defined around what your business actually uses."],
          ["Who owns the system?", "Once fully paid and delivered, you receive the source files, documentation and access agreed in the project document, with usage rights over the work created for you."],
        ],
        whatsappMessage: "Hi, I would like a quote for a web system for my business.",
      },
    },
  },

  pos: {
    keyword: "sistema POS en Costa Rica",
    secondaryKeywords: ["sistema de punto de venta", "sistema de caja e inventario", "POS para tiendas y pulperías", "POS para cafeterías", "sistema POS con facturación electrónica"],
    related: ["sistemas", "crm", "soporte"],
    content: {
      es: {
        audienceTitle: "Un punto de venta para comercios que quieren cobrar con orden",
        audienceDescription: "Un POS adaptado a cómo vende tu negocio, desde una sola caja hasta varias máquinas.",
        audience: [
          "Tiendas, pulperías y boutiques que hoy cobran con calculadora, cuaderno o una caja registradora básica.",
          "Cafeterías y comercios que necesitan ventas rápidas y control de productos.",
          "Negocios con varias computadoras o cajas que deben compartir el mismo inventario.",
          "Comercios que necesitan facturación electrónica o integrar dispositivos y periféricos (plan A la medida).",
        ],
        problemsTitle: "Problemas que resuelve un sistema POS",
        problems: [
          ["El cierre de caja nunca cuadra.", "Cierres de caja precisos con cada venta registrada."],
          ["Te quedas sin producto sin darte cuenta.", "Control de existencias y alertas de inventario bajo (plan Crecimiento)."],
          ["No sabes qué se vende más ni cuánto ganas.", "Reportes de ventas, productos más vendidos y resultados por periodo."],
          ["Cualquier empleado puede tocar todo.", "Usuarios y permisos por rol para cajeros, administradores y propietarios."],
        ],
        processTitle: "Cómo implementamos tu POS",
        processDescription: "Pensado para que tu negocio no se detenga mientras lo ponemos en marcha.",
        process: [
          ["Conversación sobre tu negocio", "Nos cuentas qué vendes, cuántas cajas o computadoras usas y qué reportes necesitas."],
          quoteStepEs,
          ["Configuración", "Preparamos el catálogo, los usuarios y los módulos de tu plan."],
          ["Instalación y revisión", "Lo instalamos en tus computadoras o lo dejas listo en el navegador y revisas que todo funcione."],
          ["Acompañamiento", "Empiezas a vender y puedes contar con soporte para ajustes y mejoras."],
        ],
        faqTitle: "Preguntas frecuentes sobre sistemas POS",
        faq: [
          ["¿Cuánto cuesta un sistema POS?", "Los precios de referencia son: Inicio $299.99, Crecimiento $499.99 y A la medida desde $799 (USD), según requerimientos."],
          ["¿Cuánto tarda en estar listo?", "Como referencia, el plan Inicio tarda de 1 a 2 semanas y el Crecimiento de 2 a 3 semanas. A la medida depende del alcance."],
          ["¿Funciona en cualquier computadora?", "Sí. Se puede instalar en cualquier computadora y también se accede de forma segura desde el navegador. El plan Crecimiento permite instalarlo en varias máquinas."],
          ["¿Incluye facturación electrónica?", "La facturación electrónica está en el plan A la medida, junto con la integración de dispositivos y periféricos."],
          ["¿Puedo pasar mis productos y datos actuales?", "Sí. La migración de tus datos actuales está incluida en el plan A la medida."],
          ["¿Qué diferencia hay entre un POS y un sistema empresarial?", "El POS está enfocado en vender, cobrar y controlar caja e inventario. Un sistema empresarial cubre otros procesos, como gastos, clientes, reportes generales o procesos internos."],
        ],
        whatsappMessage: "Hola, quiero cotizar un sistema POS para mi negocio.",
      },
      en: {
        audienceTitle: "A point of sale for shops that want orderly checkout",
        audienceDescription: "A POS adapted to how your business sells, from a single register to several machines.",
        audience: [
          "Shops and boutiques that currently charge with a calculator, notebook or basic cash register.",
          "Cafés and stores that need fast sales and product control.",
          "Businesses with several computers or registers that share the same inventory.",
          "Stores that need electronic invoicing or device and peripheral integration (Custom plan).",
        ],
        problemsTitle: "Problems a POS system solves",
        problems: [
          ["The cash count never matches.", "Accurate cash closing with every sale recorded."],
          ["You run out of products without noticing.", "Stock control and low-stock alerts (Growth plan)."],
          ["You do not know what sells most or how much you earn.", "Sales reports, top products and results by period."],
          ["Any employee can change anything.", "Role-based users and permissions for cashiers, managers and owners."],
        ],
        processTitle: "How we set up your POS",
        processDescription: "Designed so your business keeps running while we get it going.",
        process: [
          ["Talk about your business", "Tell us what you sell, how many registers or computers you use and which reports you need."],
          quoteStepEn,
          ["Setup", "We prepare the catalog, users and modules of your plan."],
          ["Installation and review", "We install it on your computers or leave it ready in the browser, and you check everything works."],
          ["Follow-up", "You start selling and can count on support for adjustments and improvements."],
        ],
        faqTitle: "POS system FAQ",
        faq: [
          ["How much does a POS system cost?", "Reference prices: Starter $299.99, Growth $499.99 and Custom from $799 (USD), based on requirements."],
          ["How long does it take?", "As a reference, Starter takes 1 to 2 weeks and Growth 2 to 3 weeks. Custom depends on scope."],
          ["Does it work on any computer?", "Yes. It can be installed on any computer and is also accessible securely from the browser. The Growth plan allows installation on several machines."],
          ["Does it include electronic invoicing?", "Electronic invoicing is part of the Custom plan, together with device and peripheral integration."],
          ["Can I bring my current products and data?", "Yes. Migration of your current data is included in the Custom plan."],
          ["What is the difference between a POS and a business system?", "A POS focuses on selling, charging and controlling cash and inventory. A business system covers other processes such as expenses, customers, general reports or internal workflows."],
        ],
        whatsappMessage: "Hi, I would like a quote for a POS system for my business.",
      },
    },
  },

  crm: {
    keyword: "CRM en Costa Rica",
    secondaryKeywords: ["CRM a la medida", "software de gestión de clientes", "embudo de ventas", "seguimiento de clientes y cotizaciones", "CRM para pymes"],
    related: ["automatizacion-whatsapp", "sistemas", "pos"],
    content: {
      es: {
        audienceTitle: "Un CRM para equipos que venden y no quieren perder clientes",
        audienceDescription: "Lo armamos con las etapas de tu proceso de venta, no con las de un programa genérico.",
        audience: [
          "Negocios que dan seguimiento a clientes en Excel, en libretas o en chats de WhatsApp.",
          "Empresas de servicios que envían cotizaciones y pierden la pista de cuáles se cerraron.",
          "Equipos con varios vendedores que necesitan ver resultados por persona y periodo.",
          "Dueños que quieren saber en qué etapa está cada oportunidad de venta.",
        ],
        problemsTitle: "Problemas que resuelve un CRM",
        problems: [
          ["Se te olvida llamar o enviar la cotización.", "Tareas y recordatorios para cada cliente y cada oportunidad."],
          ["No sabes cuántas ventas están por cerrar.", "Un embudo de ventas por etapas muestra qué falta para cerrar cada negocio."],
          ["Los datos de un cliente están en cinco lugares.", "Una ficha por cliente con contacto, historial, notas y documentos."],
          ["No puedes medir a tu equipo de ventas.", "Reportes por vendedor, periodo o etapa del embudo (plan Crecimiento)."],
        ],
        processTitle: "Cómo creamos tu CRM",
        processDescription: "Primero entendemos cómo vendes; después lo convertimos en un sistema.",
        process: [
          ["Mapa de tu proceso de venta", "Definimos contigo las etapas, los datos de cada cliente y quién del equipo hace qué."],
          quoteStepEs,
          ["Desarrollo", "Construimos el CRM con el embudo, las fichas, las tareas y los reportes de tu plan."],
          ["Carga de clientes y revisión", "Si tu plan lo incluye, importamos tus clientes actuales; luego revisas y ajustamos."],
          ["Uso diario y mejoras", "Tu equipo empieza a usarlo y puedes sumar automatizaciones o integraciones después."],
        ],
        faqTitle: "Preguntas frecuentes sobre el CRM",
        faq: [
          ["¿Qué es un CRM?", "Un CRM (gestión de relaciones con clientes) es un sistema para registrar clientes, dar seguimiento a cada oportunidad de venta y saber en qué etapa está cada negocio, sin hojas de cálculo dispersas."],
          ["¿Cuánto cuesta un CRM a la medida?", "Los precios de referencia son: Inicio $119.99, Crecimiento $349.99 y A la medida desde $799 (USD), según requerimientos."],
          ["¿Cuánto tarda?", "Como referencia: Inicio de 1 a 2 semanas, Crecimiento de 2 a 4 semanas y A la medida de 4 a 8 semanas."],
          ["¿Cuántos usuarios puede tener?", "El plan Inicio incluye hasta 3 usuarios. Crecimiento suma usuarios y permisos por rol, y A la medida permite usuarios y roles ilimitados."],
          ["¿Puedo pasar mis clientes desde Excel?", "Sí. La importación de tus clientes actuales está incluida desde el plan Crecimiento."],
          ["¿Se puede conectar con WhatsApp?", "Sí. La integración con WhatsApp Business está en el plan A la medida, y también puedes combinarlo con nuestra automatización de WhatsApp."],
        ],
        whatsappMessage: "Hola, quiero cotizar un CRM para mi negocio.",
      },
      en: {
        audienceTitle: "A CRM for teams that sell and do not want to lose customers",
        audienceDescription: "We build it around the stages of your sales process, not those of generic software.",
        audience: [
          "Businesses tracking customers in Excel, notebooks or WhatsApp chats.",
          "Service companies that send quotes and lose track of which ones closed.",
          "Teams with several salespeople who need results by person and period.",
          "Owners who want to know the stage of every sales opportunity.",
        ],
        problemsTitle: "Problems a CRM solves",
        problems: [
          ["You forget to call or send the quote.", "Tasks and reminders for every customer and opportunity."],
          ["You do not know how many deals are about to close.", "A staged sales pipeline shows what is missing to close each deal."],
          ["A customer's data lives in five places.", "One profile per customer with contact details, history, notes and documents."],
          ["You cannot measure your sales team.", "Reports by salesperson, period or pipeline stage (Growth plan)."],
        ],
        processTitle: "How we build your CRM",
        processDescription: "First we understand how you sell; then we turn it into a system.",
        process: [
          ["Map your sales process", "We define the stages, customer data and who does what on your team."],
          quoteStepEn,
          ["Development", "We build the CRM with the pipeline, profiles, tasks and reports of your plan."],
          ["Customer import and review", "If your plan includes it, we import your current customers; then you review and we adjust."],
          ["Daily use and improvements", "Your team starts using it and you can add automations or integrations later."],
        ],
        faqTitle: "CRM FAQ",
        faq: [
          ["What is a CRM?", "A CRM (customer relationship management) is a system to record customers, follow up on every sales opportunity and know the stage of every deal, without scattered spreadsheets."],
          ["How much does a custom CRM cost?", "Reference prices: Starter $119.99, Growth $349.99 and Custom from $799 (USD), based on requirements."],
          ["How long does it take?", "As a reference: Starter 1 to 2 weeks, Growth 2 to 4 weeks and Custom 4 to 8 weeks."],
          ["How many users can it have?", "Starter includes up to 3 users. Growth adds role-based users and permissions, and Custom allows unlimited users and roles."],
          ["Can I bring my customers from Excel?", "Yes. Importing your current customers is included from the Growth plan."],
          ["Can it connect to WhatsApp?", "Yes. WhatsApp Business integration is part of the Custom plan, and you can also combine it with our WhatsApp automation."],
        ],
        whatsappMessage: "Hi, I would like a quote for a CRM for my business.",
      },
    },
  },

  "automatizacion-whatsapp": {
    keyword: "automatización de WhatsApp en Costa Rica",
    secondaryKeywords: ["API de WhatsApp Business", "respuestas automáticas en WhatsApp", "chatbot de WhatsApp para negocios", "catálogo en WhatsApp", "atención al cliente por WhatsApp"],
    related: ["crm", "paginas-web", "apps-moviles"],
    content: {
      es: {
        audienceTitle: "Para negocios que atienden a sus clientes por WhatsApp",
        audienceDescription: "Automatizamos lo repetitivo y dejamos a tu equipo lo que de verdad necesita una persona.",
        audience: [
          "Negocios que reciben todos los días las mismas preguntas: precios, horarios, ubicación o disponibilidad.",
          "Comercios que quieren mostrar su catálogo de productos o servicios dentro de WhatsApp.",
          "Negocios con citas, reservas o pedidos que necesitan confirmaciones y recordatorios.",
          "Equipos donde varias personas comparten la atención y necesitan pasar conversaciones entre sí.",
        ],
        problemsTitle: "Problemas que resuelve la automatización",
        problems: [
          ["Respondes lo mismo todo el día.", "Respuestas automáticas a las preguntas frecuentes, al instante."],
          ["Te escriben fuera de horario y nadie contesta.", "Mensajes de bienvenida y de fuera de horario para que nadie quede sin respuesta."],
          ["Los pedidos se pierden entre chats.", "Menús de atención y conexión con tu CRM, sistema o página web."],
          ["Temes que bloqueen tu número por enviar avisos.", "API oficial de WhatsApp Business, plantillas aprobadas y avisos solo a clientes que dieron su permiso."],
        ],
        processTitle: "Cómo automatizamos tu WhatsApp",
        processDescription: "Siguiendo las políticas de WhatsApp desde el primer mensaje.",
        process: [
          ["Revisión de tus conversaciones", "Vemos qué te preguntan más, en qué horario y qué avisos necesitas enviar."],
          quoteStepEs,
          ["Configuración de la API oficial", "Configuramos WhatsApp Business, las respuestas, los menús y las plantillas que deben aprobarse."],
          ["Pruebas", "Probamos los flujos contigo antes de activarlos con tus clientes."],
          ["Activación y medición", "Lo activamos y puedes ver cuántas conversaciones atiendes y qué preguntan tus clientes."],
        ],
        faqTitle: "Preguntas frecuentes sobre automatización de WhatsApp",
        faq: [
          ["¿Qué es la API oficial de WhatsApp Business?", "Es la forma oficial que ofrece WhatsApp para que las empresas automaticen mensajes con plantillas aprobadas y sus políticas. Es distinta de usar aplicaciones no autorizadas, que pueden provocar bloqueos."],
          ["¿Puedo enviar mensajes masivos a cualquier número?", "No. Los avisos se envían solo a clientes que aceptaron recibirlos y con plantillas aprobadas, siguiendo las políticas de WhatsApp."],
          ["¿Una persona puede seguir atendiendo?", "Sí. Cuando el cliente lo necesita, la conversación pasa a una persona de tu equipo."],
          ["¿Cuánto cuesta?", "Los precios de referencia son: Inicio $199.99, Crecimiento $349.99 y A la medida desde $600 (USD). Los costos de servicios de terceros, como los de la plataforma de WhatsApp, se informan en la propuesta y se facturan aparte."],
          ["¿Cuánto tarda?", "Como referencia: Inicio de 1 a 2 semanas, Crecimiento de 2 a 3 semanas y A la medida de 3 a 6 semanas."],
          ["¿Se puede conectar con mi CRM o mi sistema?", "Sí. La automatización puede integrarse con tu CRM, tu sistema o tu página web."],
        ],
        whatsappMessage: "Hola, quiero cotizar la automatización de WhatsApp para mi negocio.",
      },
      en: {
        audienceTitle: "For businesses that serve customers on WhatsApp",
        audienceDescription: "We automate the repetitive work and leave your team what really needs a person.",
        audience: [
          "Businesses that get the same questions every day: prices, hours, location or availability.",
          "Shops that want to show their product or service catalog inside WhatsApp.",
          "Businesses with appointments, bookings or orders that need confirmations and reminders.",
          "Teams where several people share customer service and need to hand off conversations.",
        ],
        problemsTitle: "Problems automation solves",
        problems: [
          ["You answer the same thing all day.", "Instant automatic replies to frequent questions."],
          ["People write after hours and nobody answers.", "Welcome and after-hours messages so nobody is left without a reply."],
          ["Orders get lost between chats.", "Service menus and connection with your CRM, system or website."],
          ["You worry your number gets blocked for sending notices.", "Official WhatsApp Business API, approved templates and notices only to customers who gave consent."],
        ],
        processTitle: "How we automate your WhatsApp",
        processDescription: "Following WhatsApp policies from the first message.",
        process: [
          ["Review your conversations", "We look at what you are asked most, at what time and which notices you need to send."],
          quoteStepEn,
          ["Official API setup", "We configure WhatsApp Business, replies, menus and the templates that need approval."],
          ["Testing", "We test the flows with you before turning them on for customers."],
          ["Launch and measurement", "We turn it on and you can see how many conversations you handle and what customers ask."],
        ],
        faqTitle: "WhatsApp automation FAQ",
        faq: [
          ["What is the official WhatsApp Business API?", "It is the official way WhatsApp offers businesses to automate messages with approved templates and its policies. It is different from unauthorized apps, which can lead to blocks."],
          ["Can I send bulk messages to any number?", "No. Notices are sent only to customers who agreed to receive them, with approved templates, following WhatsApp policies."],
          ["Can a person still reply?", "Yes. When the customer needs it, the conversation is handed to someone on your team."],
          ["How much does it cost?", "Reference prices: Starter $199.99, Growth $349.99 and Custom from $600 (USD). Third-party costs, such as those of the WhatsApp platform, are stated in the proposal and billed separately."],
          ["How long does it take?", "As a reference: Starter 1 to 2 weeks, Growth 2 to 3 weeks and Custom 3 to 6 weeks."],
          ["Can it connect to my CRM or system?", "Yes. The automation can be integrated with your CRM, system or website."],
        ],
        whatsappMessage: "Hi, I would like a quote for WhatsApp automation for my business.",
      },
    },
  },

  "apps-moviles": {
    keyword: "desarrollo de apps móviles en Costa Rica",
    secondaryKeywords: ["crear una app para mi negocio", "app de reservas y citas", "app de pedidos", "app para Android y iPhone", "publicar una app en Google Play y App Store"],
    related: ["paginas-web", "automatizacion-whatsapp", "sistemas"],
    content: {
      es: {
        audienceTitle: "Una app para negocios de servicios y para ideas nuevas",
        audienceDescription: "La diseñamos, la desarrollamos y te acompañamos para lanzarla.",
        audience: [
          "Negocios de servicios que trabajan con citas o reservas.",
          "Comercios que quieren recibir pedidos y mostrar su catálogo desde el teléfono del cliente.",
          "Emprendedores que quieren lanzar su propia idea de app.",
          "Negocios con clientes frecuentes a los que quieren enviar recordatorios y novedades.",
        ],
        problemsTitle: "Problemas que resuelve una app",
        problems: [
          ["Las reservas llegan por llamada o chat y se desordenan.", "Tus clientes agendan desde la app y recibes cada reserva organizada."],
          ["Los clientes olvidan sus citas.", "Notificaciones de confirmación y recordatorio."],
          ["No tienes dónde gestionar pedidos y contenido.", "Un panel de administración web para reservas, pedidos y contenido."],
          ["Publicar en las tiendas parece complicado.", "Acompañamiento para publicar la app en Google Play y App Store."],
        ],
        processTitle: "Cómo creamos tu app",
        processDescription: "De la idea a las tiendas, con revisiones en el camino.",
        process: [
          ["Idea y funciones", "Definimos qué debe hacer la app, para quién es y qué funciones son esenciales."],
          quoteStepEs,
          ["Diseño", "Diseñamos las pantallas con la identidad de tu marca, para Android y iPhone."],
          ["Desarrollo y pruebas", "Construimos la app y el panel, y la pruebas antes de publicarla."],
          ["Publicación", "Te acompañamos a publicarla en las tiendas y puedes seguir con mejoras y soporte."],
        ],
        faqTitle: "Preguntas frecuentes sobre apps móviles",
        faq: [
          ["¿La app funciona en Android y iPhone?", "Sí. Todos los planes contemplan Android y iPhone."],
          ["¿Cuánto cuesta desarrollar una app?", "Los precios de referencia son: Inicio $299.99, Crecimiento $599.99 y A la medida desde $999 (USD), según requerimientos."],
          ["¿Cuánto tarda?", "Como referencia: Inicio de 2 a 4 semanas, Crecimiento de 4 a 6 semanas y A la medida de 6 a 12 semanas."],
          ["¿Ustedes la publican en las tiendas?", "La publicación en Google Play y App Store está incluida desde el plan Crecimiento. Los costos de terceros que apliquen, como las cuentas de desarrollador de las tiendas, se informan antes de contratar."],
          ["¿Necesito una app o una página web?", "Una página web se abre desde cualquier navegador y es ideal para presentar tu negocio y que te encuentren en Google. Una app conviene cuando tus clientes vuelven seguido y necesitan cuentas, reservas, pedidos o notificaciones."],
          ["¿Puedo administrar la app yo mismo?", "Sí. Desde el plan Crecimiento incluye un panel de administración web para gestionar contenido, reservas y pedidos."],
        ],
        whatsappMessage: "Hola, quiero cotizar una app móvil.",
      },
      en: {
        audienceTitle: "An app for service businesses and new ideas",
        audienceDescription: "We design it, build it and help you launch it.",
        audience: [
          "Service businesses that work with appointments or bookings.",
          "Shops that want to receive orders and show their catalog on the customer's phone.",
          "Entrepreneurs who want to launch their own app idea.",
          "Businesses with frequent customers they want to send reminders and news to.",
        ],
        problemsTitle: "Problems an app solves",
        problems: [
          ["Bookings arrive by phone or chat and get messy.", "Customers book from the app and you receive every booking organized."],
          ["Customers forget their appointments.", "Confirmation and reminder notifications."],
          ["You have nowhere to manage orders and content.", "A web admin panel for bookings, orders and content."],
          ["Publishing to the stores seems complicated.", "Guidance to publish the app on Google Play and the App Store."],
        ],
        processTitle: "How we build your app",
        processDescription: "From idea to the stores, with reviews along the way.",
        process: [
          ["Idea and features", "We define what the app must do, who it is for and which features are essential."],
          quoteStepEn,
          ["Design", "We design the screens with your brand identity, for Android and iPhone."],
          ["Development and testing", "We build the app and the panel, and you test it before release."],
          ["Release", "We help you publish it on the stores and you can continue with improvements and support."],
        ],
        faqTitle: "Mobile app FAQ",
        faq: [
          ["Does the app work on Android and iPhone?", "Yes. Every plan covers Android and iPhone."],
          ["How much does an app cost?", "Reference prices: Starter $299.99, Growth $599.99 and Custom from $999 (USD), based on requirements."],
          ["How long does it take?", "As a reference: Starter 2 to 4 weeks, Growth 4 to 6 weeks and Custom 6 to 12 weeks."],
          ["Do you publish it on the stores?", "Publishing on Google Play and the App Store is included from the Growth plan. Any third-party costs, such as store developer accounts, are disclosed before hiring."],
          ["Do I need an app or a website?", "A website opens in any browser and is ideal to present your business and be found on Google. An app makes sense when customers come back often and need accounts, bookings, orders or notifications."],
          ["Can I manage the app myself?", "Yes. From the Growth plan it includes a web admin panel to manage content, bookings and orders."],
        ],
        whatsappMessage: "Hi, I would like a quote for a mobile app.",
      },
    },
  },

  soporte: {
    keyword: "soporte y mantenimiento web en Costa Rica",
    secondaryKeywords: ["mantenimiento de páginas web", "soporte técnico web", "actualizar mi página web", "hosting y dominio para mi web", "corregir errores de una página web"],
    related: ["paginas-web", "sistemas", "apps-moviles"],
    content: {
      es: {
        audienceTitle: "Para quien tiene una web y no quiere preocuparse por la parte técnica",
        audienceDescription: "Tu página no termina cuando se publica: la cuidamos, la actualizamos y la mejoramos.",
        audience: [
          "Dueños de negocios que tienen una web y no saben cómo actualizarla.",
          "Negocios que cambian seguido precios, horarios, productos o servicios.",
          "Webs con errores, formularios que dejaron de funcionar o problemas de dominio y hosting.",
          "Clientes de Possible Studio que quieren mantener su web estable después de publicarla.",
        ],
        problemsTitle: "Problemas que resuelve el soporte",
        problems: [
          ["Tu web tiene información vieja.", "Cambios de textos, imágenes, precios, horarios, productos, botones y enlaces."],
          ["Algo dejó de funcionar.", "Corrección de errores: formularios, enlaces, fallos visuales o de responsive y problemas tras actualizaciones."],
          ["La página carga lento o no aparece en Google.", "Optimización de velocidad y revisión de SEO técnico: metadata, indexación, sitemap y robots."],
          ["No sabes si tu dominio o tu SSL están al día.", "Revisión de hosting, dominio, DNS, SSL y publicación cuando corresponda a tu proyecto."],
        ],
        processTitle: "Cómo funciona el soporte",
        processDescription: "Eliges un plan mensual o pides una atención puntual.",
        process: [
          ["Elige cómo quieres trabajar", "Un plan mensual (Esencial o Profesional) o una atención puntual cuando la necesites."],
          ["Cuéntanos qué necesitas", "Escríbenos por WhatsApp o correo con el cambio, el error o la mejora."],
          ["Lo resolvemos", "Hacemos el cambio o la corrección y te avisamos cuando está listo."],
          ["Revisiones periódicas", "Con un plan, revisamos que tu página siga funcionando y la mejoramos con el tiempo."],
        ],
        faqTitle: "Preguntas frecuentes sobre soporte y mantenimiento",
        faq: [
          ["¿Cuánto cuesta el soporte mensual?", "Soporte Esencial cuesta $50 al mes y Soporte Profesional $100 al mes. También existe Soporte Integral, sin costo, para delegarnos la gestión técnica de tu web."],
          ["¿Qué diferencia hay entre Esencial y Profesional?", "Esencial cubre cambios de contenido, imágenes, textos, precios, horarios, enlaces y ajustes pequeños. Profesional suma rediseños, mejoras importantes, optimización continua y cambios más amplios."],
          ["¿Qué pasa con el hosting y el dominio?", "El primer año de hosting y dominio está incluido al publicar tu web con Possible Studio. Desde el segundo año, su mantenimiento cuesta $20 al año y se gestiona junto con un plan Esencial o Profesional."],
          ["¿Y si no tengo un plan y mi web se daña?", "La reparación o el cambio se cotiza aparte, con un monto mínimo según la gravedad o el tipo de cambio."],
          ["¿Cómo pido un cambio urgente?", "Escríbenos por WhatsApp al +506 6203 7705 o a contact.possible.cr@gmail.com con el detalle de lo que necesitas."],
        ],
        whatsappMessage: "Hola, necesito soporte para mi página web.",
      },
      en: {
        audienceTitle: "For anyone with a website who does not want to deal with the technical side",
        audienceDescription: "Your site does not end when it goes live: we look after it, update it and improve it.",
        audience: [
          "Business owners who have a website and do not know how to update it.",
          "Businesses that often change prices, hours, products or services.",
          "Websites with errors, broken forms or domain and hosting problems.",
          "Possible Studio clients who want to keep their site stable after launch.",
        ],
        problemsTitle: "Problems support solves",
        problems: [
          ["Your site has outdated information.", "Changes to copy, images, prices, hours, products, buttons and links."],
          ["Something stopped working.", "Bug fixes: forms, links, visual or responsive issues and problems after updates."],
          ["The page is slow or does not show up on Google.", "Speed optimization and technical SEO review: metadata, indexing, sitemap and robots."],
          ["You are not sure your domain or SSL are up to date.", "Review of hosting, domain, DNS, SSL and publishing when it applies to your project."],
        ],
        processTitle: "How support works",
        processDescription: "Choose a monthly plan or request one-off help.",
        process: [
          ["Choose how you want to work", "A monthly plan (Essential or Professional) or one-off help whenever you need it."],
          ["Tell us what you need", "Message us on WhatsApp or by email with the change, error or improvement."],
          ["We fix it", "We make the change or fix and let you know when it is done."],
          ["Regular checks", "With a plan, we check your site keeps working and improve it over time."],
        ],
        faqTitle: "Support and maintenance FAQ",
        faq: [
          ["How much is monthly support?", "Essential Support costs $50 per month and Professional Support $100 per month. There is also Comprehensive Support, at no cost, to hand over the technical management of your site."],
          ["What is the difference between Essential and Professional?", "Essential covers content, image, copy, price, hours and link changes plus small adjustments. Professional adds redesigns, major improvements, ongoing optimization and broader changes."],
          ["What about hosting and domain?", "The first year of hosting and domain is included when you launch your site with Possible Studio. From the second year it costs $20 per year and is managed together with an Essential or Professional plan."],
          ["What if I have no plan and my site breaks?", "The repair or change is quoted separately, with a minimum amount depending on severity or type of change."],
          ["How do I request an urgent change?", "Message us on WhatsApp at +506 6203 7705 or at contact.possible.cr@gmail.com with the details of what you need."],
        ],
        whatsappMessage: "Hi, I need support for my website.",
      },
    },
  },
};
