import type { Metadata } from "next";
import { pageMetadata, servicePageSchema, jsonLdScript } from "@/lib/seo";
import { servicePageSeo } from "@/data/seo";
import { serviceDetails } from "@/data/service-details";

const { title, description } = servicePageSeo["apps-moviles"];

const { keyword, secondaryKeywords } = serviceDetails["apps-moviles"];

export const metadata: Metadata = pageMetadata({ title, description, path: "/apps-moviles", keywords: [keyword, ...secondaryKeywords] });

export default function ServiceLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(servicePageSchema("apps-moviles")) }} />
    </>
  );
}
