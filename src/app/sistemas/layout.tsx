import type { Metadata } from "next";
import { pageMetadata, servicePageSchema, jsonLdScript } from "@/lib/seo";
import { servicePageSeo } from "@/data/seo";
import { serviceDetails } from "@/data/service-details";

const { title, description } = servicePageSeo["sistemas"];

const { keyword, secondaryKeywords } = serviceDetails["sistemas"];

export const metadata: Metadata = pageMetadata({ title, description, path: "/sistemas", keywords: [keyword, ...secondaryKeywords] });

export default function ServiceLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(servicePageSchema("sistemas")) }} />
    </>
  );
}
