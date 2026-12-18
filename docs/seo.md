# SEO de Possible Studio

Web: https://possible-studio.vercel.app (Next.js, cada ruta se prerenderiza como HTML estático: Google recibe título, descripción, canonical, Open Graph y JSON-LD sin ejecutar JavaScript).

Última revisión: 2026-12-18.

## URLs indexables

Todas están en `/sitemap.xml` con `lastmod` 2026-12-18. Cada una tiene su propio `<title>`, meta description (140–160 caracteres), canonical absoluto, Open Graph completo (`og:image` 1200x630 con ancho, alto y alt), Twitter `summary_large_image` y JSON-LD.

| Ruta | Título | Descripción |
| --- | --- | --- |
| `/` | Possible Studio \| Páginas web, apps y sistemas en Costa Rica | Possible Studio crea páginas web, sistemas, CRM, POS, apps móviles y automatización de WhatsApp para negocios en Costa Rica. Cotiza sin compromiso. |
| `/paginas-web` | Páginas web profesionales en Costa Rica \| Possible Studio | Diseño y desarrollo de páginas web profesionales, rápidas y adaptadas a móviles para dar a conocer tu negocio y captar clientes en Costa Rica. |
| `/sistemas` | Sistemas web empresariales en Costa Rica \| Possible Studio | Sistemas web personalizados para gestionar inventarios, ventas, clientes y reportes. Digitaliza los procesos de tu negocio con Possible en Costa Rica. |
| `/pos` | Sistemas POS y punto de venta en Costa Rica \| Possible Studio | Sistemas de punto de venta para comercios en Costa Rica. Gestiona ventas, inventario, caja y reportes desde una solución adaptada a tu negocio. |
| `/crm` | CRM a la medida para negocios en Costa Rica \| Possible Studio | CRM a la medida para negocios en Costa Rica: clientes, embudo de ventas, seguimiento y reportes en un solo lugar. Ordena tus ventas con Possible. |
| `/automatizacion-whatsapp` | Automatización de WhatsApp Business en Costa Rica \| Possible Studio | Automatiza la atención por WhatsApp con la API oficial de WhatsApp Business: respuestas automáticas, catálogo y avisos con permiso. Possible, Costa Rica. |
| `/apps-moviles` | Apps móviles de servicios en Costa Rica \| Possible Studio | Diseño y desarrollo de apps móviles para negocios de servicios en Costa Rica: reservas, pedidos y notificaciones para tus clientes. Cotiza con Possible. |
| `/soporte` | Soporte y mantenimiento web en Costa Rica \| Possible Studio | Soporte técnico y mantenimiento de sitios y sistemas web en Costa Rica. Mantén tu negocio actualizado y estable con el acompañamiento de Possible. |
| `/proyectos` | Proyectos web y sistemas en Costa Rica \| Possible Studio | Proyectos reales de Possible Studio: páginas web, sistemas, POS y apps para negocios en Costa Rica. Mira ejemplos de nuestro trabajo y cotiza el tuyo. |
| `/contacto` | Contacto y cotizaciones en Costa Rica \| Possible Studio | Contacta a Possible Studio por WhatsApp o correo y cotiza tu página web, sistema, CRM, POS o app móvil en Costa Rica. Respuesta directa y sin compromiso. |
| `/privacidad` | Política de Privacidad \| Possible Studio | Cómo Possible recopila, usa, almacena y protege la información que compartes en este sitio, en los formularios de contacto y en las cotizaciones. |
| `/terminos` | Términos y Condiciones \| Possible Studio | Condiciones de uso del sitio y de los servicios de Possible: sistemas empresariales, páginas web, sistemas POS y soporte y mantenimiento web. |

- Imagen social de cada ruta: `<ruta>/opengraph-image` y `<ruta>/twitter-image` (logo del dueño escalado sobre fondo negro + título de la página).
- JSON-LD: `Organization` + `WebSite` en todas; portada con `WebPage` + un `Service` por servicio; cada servicio con `WebPage` + `Service` (con precios desde) + `BreadcrumbList`; `/proyectos` es `CollectionPage`, `/contacto` es `ContactPage`; legales `WebPage`. No hay preguntas frecuentes visibles, por eso no hay `FAQPage`.
- Migas de pan: solo en JSON-LD (`BreadcrumbList`). No se muestran en la página.
- Idioma: `<html lang="es">`. El botón ES/EN traduce en el navegador sobre la misma URL; no hay URLs en inglés aparte, así que no se publica `hreflang`.
- Rutas inexistentes devuelven 404 real con `noindex`.
- `robots.txt` permite todo menos `/api/` y declara `Sitemap: https://possible-studio.vercel.app/sitemap.xml`.
- Encabezados de seguridad en `next.config.ts`: HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options: DENY`, CSP con `frame-ancestors 'none'`.
- Verificación de Google (meta `google-site-verification`): en `src/data/seo.ts` (`googleSiteVerification`), no borrarla. También existe `public/google356e6c8ac0bc72cc.html`.

## Favicon

Un solo juego, redimensionado (Pillow, LANCZOS) de `possible.editor/assets/brand/possible-icon-square-1024.png` (fondo negro): `src/app/favicon.ico` (16, 32, 48), `public/favicon-16x16.png` … `favicon-512x512.png`, `public/apple-touch-icon.png` (180). El manifest usa 192 y 512 (`any`) y 512 (`maskable`). `theme-color` negro.

## Fondo cuadriculado de prueba

El fondo con malla tipo "tejido del espacio-tiempo" es `public/fondo-espacio-tiempo.svg` (vectorial, estático) más unas reglas al final de `src/app/globals.css`. Está en un solo commit: "Studio: fondo cuadriculado de prueba (revertir con git revert <este commit>)".

Para volver al negro liso:

```bash
git log --oneline --grep "fondo cuadriculado de prueba"   # da el hash (hoy: 54ac87d)
git revert 54ac87d
git push origin main                                      # Vercel publica solo
```

## IndexNow (Bing, Yandex y otros)

Clave pública: `public/a014402f138ed22d114459717384c5a4.txt` (mismo valor en `src/data/seo.ts`, `indexNowKey`). Después de cada despliegue:

```bash
node scripts/indexnow.mjs https://possible-studio.vercel.app
```

Envía todas las URLs del sitemap publicado a `https://api.indexnow.org/indexnow`.

## Google Search Console (a mano, Google no tiene API pública para esto)

1. Entra a https://search.google.com/search-console con la cuenta de Possible y elige la propiedad `https://possible-studio.vercel.app/` (ya verificada con la meta).
2. Menú **Sitemaps** → escribe `sitemap.xml` → **Enviar**. Debe decir "Correcto" y 12 URLs descubiertas.
3. Para cada URL nueva o cambiada (empieza por `/crm`, `/proyectos`, `/contacto` y la portada): pégala completa en la barra **Inspeccionar cualquier URL** de arriba → **Probar URL publicada** → si sale bien, **Solicitar indexación**. Google limita unas 10–12 solicitudes por día; el resto lo toma del sitemap.
4. En unos días revisa **Páginas** (indexación) y **Experiencia → Métricas web principales**.
