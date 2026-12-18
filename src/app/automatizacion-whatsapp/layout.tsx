import type { Metadata } from "next";
import { pageMetadata, servicePageSchema, jsonLdScript } from "@/lib/seo";
import { servicePageSeo } from "@/data/seo";

const { title, description } = servicePageSeo["automatizacion-whatsapp"];

export const metadata: Metadata = pageMetadata({ title, description, path: "/automatizacion-whatsapp" });

export default function ServiceLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(servicePageSchema("automatizacion-whatsapp")) }} />
    </>
  );
}
