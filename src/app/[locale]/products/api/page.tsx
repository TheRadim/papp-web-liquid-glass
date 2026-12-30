import type { Metadata } from "next";
import type { Locale } from "@/content/types";
import { ApiProduct } from "@/components/offerings/ApiProduct";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(
    locale,
    {
      title: { en: "Papp API | Papp Mobility", da: "Papp API | Papp Mobility" },
      description: {
        en: "Need Papp data in your own system? We build custom data connections on request.",
        da: "Har I brug for Papps data i jeres eget system? Vi bygger dataforbindelser efter behov."
      }
    },
    "/products/api"
  );
}

export default async function ApiPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return <ApiProduct locale={locale} />;
}
