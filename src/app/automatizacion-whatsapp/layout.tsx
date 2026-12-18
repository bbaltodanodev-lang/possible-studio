import type { Metadata } from "next";
import { pageMetadata, servicePageSchema, jsonLdScript } from "@/lib/seo";
import { servicePageSeo } from "@/data/seo";
import { serviceDetails } from "@/data/service-details";

const { title, description } = servicePageSeo["automatizacion-whatsapp"];

const { keyword, secondaryKeywords } = serviceDetails["automatizacion-whatsapp"];

export const metadata: Metadata = pageMetadata({ title, description, path: "/automatizacion-whatsapp", keywords: [keyword, ...secondaryKeywords] });

export default function ServiceLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(servicePageSchema("automatizacion-whatsapp")) }} />
    </>
  );
}
