import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { ServicesLinks } from "@/components/sections/ServicesLinks";
import { sectionPageSeo } from "@/data/seo";
import { sectionPageCopy } from "@/data/section-pages";
import { contactPageSchema, jsonLdScript, pageMetadata } from "@/lib/seo";

const { title, description, keywords } = sectionPageSeo["contacto"];
const path = "/contacto";

export const metadata: Metadata = pageMetadata({ title, description, path, keywords });

export default function ContactoPage() {
  return (
    <>
      <ContactSection titleAs="h1" pageCopy={sectionPageCopy.contacto} />
      <ServicesLinks />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(contactPageSchema({ title, description, path })) }} />
    </>
  );
}
