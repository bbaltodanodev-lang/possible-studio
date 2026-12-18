// Prueba automática de SEO. Falla (código 1) si alguna página indexable no cumple lo mínimo.
//
// Uso:
//   node scripts/seo-check.mjs                 revisa el HTML prerenderizado de .next (corre solo después de `npm run build`)
//   node scripts/seo-check.mjs --url <sitio>   revisa el sitio publicado, URL por URL del sitemap
//
// Revisa: title y meta description (presentes, longitud y sin duplicados), canonical absoluto igual a la URL,
// un solo H1, lang, Open Graph y Twitter, sin noindex accidental, imágenes con alt, JSON-LD que se pueda leer,
// preguntas del FAQPage visibles en la página, @id de las organizaciones coherentes entre las tres webs,
// enlaces internos que apunten a rutas que existen y sitemap igual a las páginas generadas.
import { readFile, readdir, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const appDir = path.join(root, ".next", "server", "app");
const publicDir = path.join(root, "public");
const urlArg = process.argv.indexOf("--url");
const liveSite = urlArg > -1 ? process.argv[urlArg + 1]?.replace(/\/$/, "") : "";
const siteText = await readFile(path.join(root, "src", "data", "site.ts"), "utf8");
const site = liveSite || process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || siteText.match(/PRODUCTION_URL = "([^"]+)"/)[1];

/** @id que deben coincidir con los de possible-cr.vercel.app y possiblevoice-app.vercel.app. */
const expectedIds = {
  studio: "https://possible-studio.vercel.app/#organization",
  parent: "https://possible-cr.vercel.app/#organization",
};

const errors = [];
const fail = (route, message) => errors.push(`${route}: ${message}`);

const decode = (text) => text
  .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;|&#160;/g, " ");
const meta = (html, attr, name) => {
  const tag = [...html.matchAll(/<meta\b[^>]*>/g)].map((m) => m[0]).find((t) => t.includes(`${attr}="${name}"`));
  return tag ? decode(tag.match(/content="([^"]*)"/)?.[1] ?? "") : "";
};
const visibleText = (html) => decode(html
  .replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ")
  .replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");

// --- Páginas a revisar -----------------------------------------------------
let sitemapXml;
const pages = new Map(); // ruta -> HTML
if (liveSite) {
  sitemapXml = await (await fetch(`${site}/sitemap.xml`)).text();
  for (const loc of [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])) {
    const route = new URL(loc).pathname.replace(/\/$/, "") || "/";
    const response = await fetch(loc, { redirect: "manual" });
    if (response.status !== 200) fail(route, `responde ${response.status}`);
    pages.set(route, await response.text());
  }
  const missing = await fetch(`${site}/esta-ruta-no-existe-${Date.now()}`);
  if (missing.status !== 404) fail("404", `una ruta inexistente responde ${missing.status}`);
} else {
  try {
    await access(appDir);
  } catch {
    console.error("No hay build en .next: corre `npm run build` antes de esta prueba.");
    process.exit(1);
  }
  sitemapXml = await readFile(path.join(appDir, "sitemap.xml.body"), "utf8");
  const walk = async (dir) => {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) await walk(full);
      else if (entry.name.endsWith(".html") && !entry.name.startsWith("_")) {
        const rel = path.relative(appDir, full).replace(/\\/g, "/").replace(/\.html$/, "");
        const route = rel === "index" ? "/" : `/${rel}`;
        pages.set(route, await readFile(full, "utf8"));
      }
    }
  };
  await walk(appDir);
  const notFound = await readFile(path.join(appDir, "_not-found.html"), "utf8");
  if (!/<meta name="robots" content="[^"]*noindex/.test(notFound)) fail("404", "la página 404 no tiene noindex");
}

// --- Sitemap igual a las páginas generadas -----------------------------------
const sitemapRoutes = new Set([...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/\/$/, "") || "/"));
for (const route of pages.keys()) if (!sitemapRoutes.has(route)) fail(route, "no está en sitemap.xml");
for (const route of sitemapRoutes) if (!pages.has(route)) fail(route, "está en sitemap.xml pero no hay página");

const publicFiles = new Set();
const walkPublic = async (dir) => {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walkPublic(full);
    else publicFiles.add(`/${path.relative(publicDir, full).replace(/\\/g, "/")}`);
  }
};
await walkPublic(publicDir);

// --- Revisión por página -----------------------------------------------------
const seenTitles = new Map();
const seenDescriptions = new Map();
for (const [route, html] of pages) {
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "").trim();
  const description = meta(html, "name", "description");
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? "";
  const expectedCanonical = route === "/" ? site : `${site}${route}`;

  if (!title) fail(route, "sin <title>");
  else if (title.length > 70) fail(route, `<title> de ${title.length} caracteres (máximo 70): ${title}`);
  if (seenTitles.has(title)) fail(route, `<title> repetido con ${seenTitles.get(title)}`);
  seenTitles.set(title, route);

  if (!description) fail(route, "sin meta description");
  else if (description.length < 110 || description.length > 165) fail(route, `meta description de ${description.length} caracteres (110-165)`);
  if (seenDescriptions.has(description)) fail(route, `meta description repetida con ${seenDescriptions.get(description)}`);
  seenDescriptions.set(description, route);

  if (canonical.replace(/\/$/, "") !== expectedCanonical.replace(/\/$/, "")) fail(route, `canonical "${canonical}" (esperado ${expectedCanonical})`);
  const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1Count !== 1) fail(route, `${h1Count} etiquetas <h1> (debe haber una)`);
  if (!/<html[^>]* lang="es"/.test(html)) fail(route, 'falta <html lang="es">');
  for (const [attr, name] of [["property", "og:title"], ["property", "og:description"], ["property", "og:url"], ["property", "og:image"], ["name", "twitter:card"], ["name", "twitter:image"]]) {
    if (!meta(html, attr, name)) fail(route, `falta ${name}`);
  }
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) fail(route, "tiene noindex y está en el sitemap");

  for (const img of html.match(/<img\b[^>]*>/g) ?? []) {
    if (!/\salt="/.test(img)) fail(route, `imagen sin alt: ${img.slice(0, 120)}`);
  }

  // JSON-LD
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (blocks.length === 0) fail(route, "sin JSON-LD");
  const nodes = [];
  for (const block of blocks) {
    try {
      const data = JSON.parse(block);
      nodes.push(...(data["@graph"] ?? [data]));
    } catch (error) {
      fail(route, `JSON-LD inválido: ${error.message}`);
    }
  }
  const org = nodes.find((n) => [].concat(n["@type"]).includes("Organization") && n["@id"] === expectedIds.studio);
  if (!org) fail(route, `falta la Organization con @id ${expectedIds.studio}`);
  else if (org.parentOrganization?.["@id"] !== expectedIds.parent) fail(route, `parentOrganization debe ser ${expectedIds.parent}`);
  if (nodes.some((n) => n["@type"] === "Review" || n.aggregateRating || n.review)) fail(route, "JSON-LD con reseñas o valoraciones");
  const text = visibleText(html);
  for (const faq of nodes.filter((n) => n["@type"] === "FAQPage")) {
    for (const question of faq.mainEntity ?? []) {
      if (!text.includes(question.name)) fail(route, `pregunta del FAQPage que no se ve en la página: ${question.name}`);
      if (!text.includes(question.acceptedAnswer?.text)) fail(route, `respuesta del FAQPage que no se ve en la página: ${question.name}`);
    }
  }
  for (const service of nodes.filter((n) => n["@type"] === "Service")) {
    if (service.provider?.["@id"] !== expectedIds.studio) fail(route, `Service ${service.name} sin provider ${expectedIds.studio}`);
  }

  // Enlaces internos
  for (const href of [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((m) => decode(m[1]))) {
    let target;
    if (href.startsWith("/")) target = href;
    else if (href.startsWith(site)) target = href.slice(site.length) || "/";
    else continue;
    const clean = target.split(/[?#]/)[0].replace(/\/$/, "") || "/";
    if (!pages.has(clean) && !publicFiles.has(clean)) fail(route, `enlace interno roto: ${href}`);
  }
}

if (errors.length > 0) {
  console.error(`Prueba de SEO: ${errors.length} problema(s)\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`Prueba de SEO correcta: ${pages.size} páginas (${liveSite ? site : "build local"}), títulos y descripciones únicos, canonical, H1, OG, JSON-LD, FAQ visibles y enlaces internos.`);
