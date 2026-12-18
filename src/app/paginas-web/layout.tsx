import type { Metadata } from "next";
import { pageMetadata, servicePageSchema, jsonLdScript } from "@/lib/seo";
import { servicePageSeo } from "@/data/seo";

const { title, description } = servicePageSeo["paginas-web"];

export const metadata: Metadata = pageMetadata({ title, description, path: "/paginas-web" });

export default function ServiceLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(servicePageSchema("paginas-web")) }} />
    </>
  );
}
