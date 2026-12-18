import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { sectionPageSeo } from "@/data/seo";
import { jsonLdScript, legalPageSchema, pageMetadata } from "@/lib/seo";

const { title, description, schemaType } = sectionPageSeo["contacto"];
const path = "/contacto";

export const metadata: Metadata = pageMetadata({ title, description, path });

export default function ContactoPage() {
  return (
    <>
      <ContactSection titleAs="h1" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(legalPageSchema({ title, description, path, pageType: schemaType })) }} />
    </>
  );
}
